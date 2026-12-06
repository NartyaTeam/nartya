//! Fusion « playlist + segments » en `video.mp4` sans ffmpeg (Android, ou ffmpeg en échec).
//!
//! Segments MPEG-TS (H.264 + AAC) : démultiplexés, puis réécrits dans un MP4 dont les DTS et PTS
//! sont ceux du flux, image par image. MediaMuxer, qui ne reçoit que les PTS, devinait l'ordre de
//! décodage et se trompait sur les flux à images B. Segments fMP4 (`init.mp4`) : simplement recollés,
//! le résultat est déjà un MP4 fragmenté.
//!
//! Hors de portée (l'épisode reste en playlist) : HEVC, audio autre que AAC, SAMPLE-AES, plages
//! d'octets.

use std::{
    collections::HashMap,
    fs::File,
    io::{BufWriter, Seek, SeekFrom, Write},
    path::Path,
};

use aes::cipher::{block_padding::Pkcs7, BlockDecryptMut, KeyIvInit};

type Aes128CbcDec = cbc::Decryptor<aes::Aes128>;

const OUT: &str = "video.mp4";
const OUT_PART: &str = "video.mp4.part";
const TS_PACKET: usize = 188;
const VIDEO_TIMESCALE: u32 = 90_000;
const MOVIE_TIMESCALE: u32 = 1000;
const WRAP: i64 = 1 << 33;

type Result<T> = std::result::Result<T, String>;

struct Segment {
    file: String,
    sequence: u64,
    key: Option<[u8; 16]>,
    iv: Option<[u8; 16]>,
    discontinuity: bool,
}

struct Playlist {
    init: Option<String>,
    segments: Vec<Segment>,
}

fn parse_hex_iv(s: &str) -> Option<[u8; 16]> {
    let hex = s.trim_start_matches("0x").trim_start_matches("0X");
    let padded = format!("{hex:0>32}");
    let padded = &padded[padded.len() - 32..];
    let mut iv = [0u8; 16];
    for (i, byte) in iv.iter_mut().enumerate() {
        *byte = u8::from_str_radix(&padded[i * 2..i * 2 + 2], 16).ok()?;
    }
    Some(iv)
}

fn attr<'a>(line: &'a str, name: &str) -> Option<&'a str> {
    let start = line.find(&format!("{name}="))? + name.len() + 1;
    let rest = &line[start..];
    if let Some(quoted) = rest.strip_prefix('"') {
        quoted.split('"').next()
    } else {
        rest.split(',').next()
    }
}

fn parse_playlist(dir: &Path, text: &str) -> Result<Playlist> {
    let mut segments = Vec::new();
    let mut init = None;
    let mut sequence = 0u64;
    let mut key: Option<[u8; 16]> = None;
    let mut iv = None;
    let mut discontinuity = false;
    for raw in text.lines() {
        let line = raw.trim();
        if line.is_empty() {
            continue;
        }
        if let Some(v) = line.strip_prefix("#EXT-X-MEDIA-SEQUENCE:") {
            sequence = v.trim().parse().unwrap_or(0);
        } else if line.starts_with("#EXT-X-KEY") {
            match attr(line, "METHOD").map(str::to_uppercase).as_deref() {
                Some("NONE") => {
                    key = None;
                    iv = None;
                }
                Some("AES-128") => {
                    let uri = attr(line, "URI").ok_or("clé sans URI")?;
                    let bytes = std::fs::read(dir.join(uri)).map_err(|e| format!("clé : {e}"))?;
                    key = Some(bytes.try_into().map_err(|_| "clé AES de taille invalide")?);
                    iv = attr(line, "IV").and_then(parse_hex_iv);
                }
                other => return Err(format!("chiffrement non pris en charge : {other:?}")),
            }
        } else if line.starts_with("#EXT-X-MAP") {
            init = Some(attr(line, "URI").ok_or("init sans URI")?.to_string());
        } else if line.starts_with("#EXT-X-BYTERANGE") {
            return Err("plages d'octets non prises en charge".into());
        } else if line.starts_with("#EXT-X-DISCONTINUITY") && !line.contains("SEQUENCE") {
            discontinuity = true;
        } else if !line.starts_with('#') {
            segments.push(Segment {
                file: line.to_string(),
                sequence: sequence + segments.len() as u64,
                key,
                iv,
                discontinuity: std::mem::take(&mut discontinuity),
            });
        }
    }
    if segments.is_empty() {
        return Err("playlist sans segment".into());
    }
    Ok(Playlist { init, segments })
}

fn read_segment(dir: &Path, segment: &Segment) -> Result<Vec<u8>> {
    let mut data =
        std::fs::read(dir.join(&segment.file)).map_err(|e| format!("{} : {e}", segment.file))?;
    if let Some(key) = segment.key {
        let iv = segment.iv.unwrap_or_else(|| {
            let mut iv = [0u8; 16];
            iv[8..].copy_from_slice(&segment.sequence.to_be_bytes());
            iv
        });
        let len = Aes128CbcDec::new(&key.into(), &iv.into())
            .decrypt_padded_mut::<Pkcs7>(&mut data)
            .map_err(|_| format!("{} : déchiffrement impossible", segment.file))?
            .len();
        data.truncate(len);
    }
    Ok(data)
}

// --- Lecture de bits (SPS H.264) -------------------------------------------------------------

struct Bits<'a> {
    data: &'a [u8],
    pos: usize,
}

impl Bits<'_> {
    fn bit(&mut self) -> Option<u32> {
        let byte = *self.data.get(self.pos / 8)?;
        let bit = (byte >> (7 - self.pos % 8)) & 1;
        self.pos += 1;
        Some(bit as u32)
    }

    fn bits(&mut self, n: u32) -> Option<u32> {
        (0..n).try_fold(0, |acc, _| Some((acc << 1) | self.bit()?))
    }

    fn ue(&mut self) -> Option<u32> {
        let mut zeros = 0;
        while self.bit()? == 0 {
            zeros += 1;
            if zeros > 31 {
                return None;
            }
        }
        Some((1u32 << zeros) - 1 + self.bits(zeros)?)
    }

    fn se(&mut self) -> Option<i32> {
        let v = self.ue()?;
        Some(if v % 2 == 1 { v.div_ceil(2) as i32 } else { -((v / 2) as i32) })
    }
}

fn unescape(nal: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(nal.len());
    let mut zeros = 0;
    for &b in nal {
        if zeros >= 2 && b == 3 {
            zeros = 0;
            continue;
        }
        zeros = if b == 0 { zeros + 1 } else { 0 };
        out.push(b);
    }
    out
}

/// Dimensions d'affichage tirées du SPS (rognage compris).
fn sps_dimensions(sps: &[u8]) -> Option<(u32, u32)> {
    let rbsp = unescape(sps);
    let mut r = Bits { data: &rbsp, pos: 8 };
    let profile = r.bits(8)?;
    r.bits(16)?;
    r.ue()?;
    let mut chroma = 1;
    if matches!(profile, 100 | 110 | 122 | 244 | 44 | 83 | 86 | 118 | 128 | 138 | 139 | 134 | 135) {
        chroma = r.ue()?;
        if chroma == 3 {
            r.bit()?;
        }
        r.ue()?;
        r.ue()?;
        r.bit()?;
        if r.bit()? == 1 {
            for i in 0..if chroma == 3 { 12 } else { 8 } {
                if r.bit()? == 1 {
                    let size = if i < 6 { 16 } else { 64 };
                    let (mut last, mut next) = (8i32, 8i32);
                    for _ in 0..size {
                        if next != 0 {
                            next = (last + r.se()? + 256) % 256;
                        }
                        if next != 0 {
                            last = next;
                        }
                    }
                }
            }
        }
    }
    r.ue()?;
    match r.ue()? {
        0 => {
            r.ue()?;
        }
        1 => {
            r.bit()?;
            r.se()?;
            r.se()?;
            for _ in 0..r.ue()? {
                r.se()?;
            }
        }
        _ => {}
    }
    r.ue()?;
    r.bit()?;
    let width_mbs = r.ue()? + 1;
    let height_units = r.ue()? + 1;
    let frame_mbs_only = r.bit()?;
    if frame_mbs_only == 0 {
        r.bit()?;
    }
    r.bit()?;
    let (mut crop_x, mut crop_y) = (0, 0);
    if r.bit()? == 1 {
        let (left, right, top, bottom) = (r.ue()?, r.ue()?, r.ue()?, r.ue()?);
        let (unit_x, unit_y) = match chroma {
            0 => (1, 2 - frame_mbs_only),
            1 => (2, 2 * (2 - frame_mbs_only)),
            2 => (2, 2 - frame_mbs_only),
            _ => (1, 2 - frame_mbs_only),
        };
        crop_x = unit_x * (left + right);
        crop_y = unit_y * (top + bottom);
    }
    let width = width_mbs * 16 - crop_x;
    let height = (2 - frame_mbs_only) * height_units * 16 - crop_y;
    (width > 0 && height > 0).then_some((width, height))
}

/// Position du premier code de début (`00 00 01`, précédé ou non d'un zéro).
fn find_start_code(data: &[u8]) -> Option<usize> {
    let i = data.windows(3).position(|w| w == [0, 0, 1])?;
    Some(if i > 0 && data[i - 1] == 0 { i - 1 } else { i })
}

/// NAL d'un flux Annex-B, sans leurs codes de début.
fn split_nals(data: &[u8]) -> Vec<&[u8]> {
    let mut starts = Vec::new();
    let mut i = 0;
    while i + 3 <= data.len() {
        if data[i] == 0 && data[i + 1] == 0 && data[i + 2] == 1 {
            starts.push(i + 3);
            i += 3;
        } else {
            i += 1;
        }
    }
    let mut nals = Vec::new();
    for (n, &start) in starts.iter().enumerate() {
        let mut end = starts.get(n + 1).map_or(data.len(), |next| next - 3);
        while end > start && data[end - 1] == 0 {
            end -= 1;
        }
        if end > start {
            nals.push(&data[start..end]);
        }
    }
    nals
}

// --- Écriture du MP4 -------------------------------------------------------------------------

struct Sample {
    size: u32,
    /// Vidéo : DTS en 90 kHz. Audio : instant en échantillons.
    dts: i64,
    /// Vidéo seulement : PTS en 90 kHz.
    pts: i64,
    sync: bool,
}

#[derive(Default)]
struct Track {
    samples: Vec<Sample>,
    /// (offset dans le fichier, nombre d'échantillons contigus)
    chunks: Vec<(u64, u32)>,
}

struct Writer {
    out: BufWriter<File>,
    pos: u64,
    mdat_start: u64,
    last_track: Option<usize>,
    tracks: [Track; 2],
}

const VIDEO: usize = 0;
const AUDIO: usize = 1;

impl Writer {
    fn create(path: &Path) -> Result<Self> {
        let file = File::create(path).map_err(|e| e.to_string())?;
        let mut out = BufWriter::with_capacity(1 << 20, file);
        let ftyp = mp4_box(b"ftyp", &[&b"isom"[..], &512u32.to_be_bytes(), b"isom", b"iso2", b"avc1", b"mp41"].concat());
        out.write_all(&ftyp).map_err(|e| e.to_string())?;
        let mdat_start = ftyp.len() as u64;
        // Taille 64 bits renseignée à la fin.
        out.write_all(&[0, 0, 0, 1, b'm', b'd', b'a', b't', 0, 0, 0, 0, 0, 0, 0, 0])
            .map_err(|e| e.to_string())?;
        Ok(Self {
            out,
            pos: mdat_start + 16,
            mdat_start,
            last_track: None,
            tracks: Default::default(),
        })
    }

    fn push(&mut self, track: usize, data: &[&[u8]], sample: Sample) -> Result<()> {
        if self.last_track != Some(track) || self.tracks[track].chunks.is_empty() {
            self.tracks[track].chunks.push((self.pos, 0));
            self.last_track = Some(track);
        }
        for part in data {
            self.out.write_all(part).map_err(|e| e.to_string())?;
        }
        self.pos += sample.size as u64;
        self.tracks[track].chunks.last_mut().unwrap().1 += 1;
        self.tracks[track].samples.push(sample);
        Ok(())
    }
}

fn mp4_box(kind: &[u8; 4], content: &[u8]) -> Vec<u8> {
    let mut out = Vec::with_capacity(content.len() + 8);
    out.extend_from_slice(&(content.len() as u32 + 8).to_be_bytes());
    out.extend_from_slice(kind);
    out.extend_from_slice(content);
    out
}

fn full_box(kind: &[u8; 4], version: u8, flags: u32, content: &[u8]) -> Vec<u8> {
    let mut body = vec![version, (flags >> 16) as u8, (flags >> 8) as u8, flags as u8];
    body.extend_from_slice(content);
    mp4_box(kind, &body)
}

struct Be(Vec<u8>);

impl Be {
    fn new() -> Self {
        Self(Vec::new())
    }
    fn u8(&mut self, v: u8) -> &mut Self {
        self.0.push(v);
        self
    }
    fn u16(&mut self, v: u16) -> &mut Self {
        self.0.extend_from_slice(&v.to_be_bytes());
        self
    }
    fn u32(&mut self, v: u32) -> &mut Self {
        self.0.extend_from_slice(&v.to_be_bytes());
        self
    }
    fn u64(&mut self, v: u64) -> &mut Self {
        self.0.extend_from_slice(&v.to_be_bytes());
        self
    }
    fn bytes(&mut self, v: &[u8]) -> &mut Self {
        self.0.extend_from_slice(v);
        self
    }
    fn zeros(&mut self, n: usize) -> &mut Self {
        self.0.resize(self.0.len() + n, 0);
        self
    }
    fn matrix(&mut self) -> &mut Self {
        for v in [0x0001_0000u32, 0, 0, 0, 0x0001_0000, 0, 0, 0, 0x4000_0000] {
            self.u32(v);
        }
        self
    }
}

/// Comptage par plages : [(nombre, valeur)].
fn runs<T: PartialEq + Copy>(values: impl Iterator<Item = T>) -> Vec<(u32, T)> {
    let mut out: Vec<(u32, T)> = Vec::new();
    for v in values {
        match out.last_mut() {
            Some((n, last)) if *last == v => *n += 1,
            _ => out.push((1, v)),
        }
    }
    out
}

fn rescale(v: i64, from: u32, to: u32) -> i64 {
    (v as i128 * to as i128 / from as i128) as i64
}

struct TrackInfo<'a> {
    id: u32,
    timescale: u32,
    sample_entry: Vec<u8>,
    handler: &'a [u8; 4],
    media_header: Vec<u8>,
    dims: (u32, u32),
    /// Instant de présentation du premier échantillon, en 90 kHz, relatif au début du film.
    start_delay: i64,
    /// `media_time` de l'edit list (vidéo : premier PTS − premier DTS).
    media_time: i64,
}

fn trak(track: &Track, info: &TrackInfo) -> (Vec<u8>, i64) {
    let samples = &track.samples;
    let durations: Vec<u32> = (0..samples.len())
        .map(|i| match samples.get(i + 1) {
            Some(next) => (next.dts - samples[i].dts).max(1) as u32,
            None if i > 0 => (samples[i].dts - samples[i - 1].dts).max(1) as u32,
            None => 1,
        })
        .collect();
    let media_duration: i64 = durations.iter().map(|d| *d as i64).sum();
    let presented = media_duration - info.media_time;
    let movie_duration = rescale(presented, info.timescale, MOVIE_TIMESCALE)
        + rescale(info.start_delay, VIDEO_TIMESCALE, MOVIE_TIMESCALE);

    let mut stbl = Vec::new();
    stbl.extend(full_box(b"stsd", 0, 0, &[&1u32.to_be_bytes()[..], &info.sample_entry].concat()));
    let mut stts = Be::new();
    let stts_runs = runs(durations.iter().copied());
    stts.u32(stts_runs.len() as u32);
    for (n, d) in stts_runs {
        stts.u32(n).u32(d);
    }
    stbl.extend(full_box(b"stts", 0, 0, &stts.0));
    if info.handler == b"vide" {
        let offsets = runs(samples.iter().map(|s| (s.pts - s.dts) as i32));
        if offsets.iter().any(|(_, o)| *o != 0) {
            let version = u8::from(offsets.iter().any(|(_, o)| *o < 0));
            let mut ctts = Be::new();
            ctts.u32(offsets.len() as u32);
            for (n, o) in offsets {
                ctts.u32(n).u32(o as u32);
            }
            stbl.extend(full_box(b"ctts", version, 0, &ctts.0));
        }
        let sync: Vec<u32> = samples
            .iter()
            .enumerate()
            .filter(|(_, s)| s.sync)
            .map(|(i, _)| i as u32 + 1)
            .collect();
        if sync.len() < samples.len() {
            let mut stss = Be::new();
            stss.u32(sync.len() as u32);
            for i in sync {
                stss.u32(i);
            }
            stbl.extend(full_box(b"stss", 0, 0, &stss.0));
        }
    }
    let mut stsc = Be::new();
    let per_chunk: Vec<(u32, u32)> = runs(track.chunks.iter().map(|c| c.1))
        .into_iter()
        .scan(1u32, |first, (n, count)| {
            let entry = (*first, count);
            *first += n;
            Some(entry)
        })
        .collect();
    stsc.u32(per_chunk.len() as u32);
    for (first, count) in per_chunk {
        stsc.u32(first).u32(count).u32(1);
    }
    stbl.extend(full_box(b"stsc", 0, 0, &stsc.0));
    let mut stsz = Be::new();
    stsz.u32(0).u32(samples.len() as u32);
    for s in samples {
        stsz.u32(s.size);
    }
    stbl.extend(full_box(b"stsz", 0, 0, &stsz.0));
    let mut co64 = Be::new();
    co64.u32(track.chunks.len() as u32);
    for (offset, _) in &track.chunks {
        co64.u64(*offset);
    }
    stbl.extend(full_box(b"co64", 0, 0, &co64.0));

    let dref = full_box(b"dref", 0, 0, &[&1u32.to_be_bytes()[..], &full_box(b"url ", 0, 1, &[])].concat());
    let minf = mp4_box(
        b"minf",
        &[info.media_header.clone(), mp4_box(b"dinf", &dref), mp4_box(b"stbl", &stbl)].concat(),
    );
    let name: &[u8] = if info.handler == b"vide" { b"VideoHandler\0" } else { b"SoundHandler\0" };
    let hdlr = full_box(b"hdlr", 0, 0, &Be::new().u32(0).bytes(info.handler).zeros(12).bytes(name).0);
    let mdhd = full_box(
        b"mdhd",
        1,
        0,
        &Be::new().u64(0).u64(0).u32(info.timescale).u64(media_duration as u64).u16(0x55c4).u16(0).0,
    );
    let mdia = mp4_box(b"mdia", &[mdhd, hdlr, minf].concat());

    // Edit list : retard éventuel (piste vide), puis le média à partir de `media_time`.
    let mut elst = Be::new();
    let delay = rescale(info.start_delay, VIDEO_TIMESCALE, MOVIE_TIMESCALE);
    elst.u32(if delay > 0 { 2 } else { 1 });
    if delay > 0 {
        elst.u64(delay as u64).u64(u64::MAX).u16(1).u16(0);
    }
    elst.u64(rescale(presented, info.timescale, MOVIE_TIMESCALE).max(0) as u64)
        .u64(info.media_time as u64)
        .u16(1)
        .u16(0);
    let edts = mp4_box(b"edts", &full_box(b"elst", 1, 0, &elst.0));

    let volume = if info.handler == b"soun" { 0x0100 } else { 0 };
    let tkhd = full_box(
        b"tkhd",
        1,
        3,
        &Be::new()
            .u64(0)
            .u64(0)
            .u32(info.id)
            .u32(0)
            .u64(movie_duration.max(0) as u64)
            .zeros(8)
            .u16(0)
            .u16(0)
            .u16(volume)
            .u16(0)
            .matrix()
            .u32(info.dims.0 << 16)
            .u32(info.dims.1 << 16)
            .0,
    );
    (mp4_box(b"trak", &[tkhd, edts, mdia].concat()), movie_duration)
}

// --- Démultiplexage MPEG-TS ------------------------------------------------------------------

struct Audio {
    sample_rate: u32,
    config: [u8; 2],
    channels: u16,
    /// Instant du prochain échantillon attendu (en échantillons).
    next: Option<i64>,
    /// Début de trame ADTS coupé entre deux PES.
    carry: Vec<u8>,
    first_pts: Option<i64>,
}

struct Video {
    sps: Option<Vec<u8>>,
    pps: Option<Vec<u8>>,
    dims: Option<(u32, u32)>,
    last_dts: Option<i64>,
    /// Image en cours de reconstitution : (PTS, DTS, Annex-B).
    pending: Option<(Option<i64>, Option<i64>, Vec<u8>)>,
}

struct Demuxer {
    writer: Writer,
    pmt_pid: Option<u16>,
    video_pid: Option<u16>,
    audio_pid: Option<u16>,
    pes: HashMap<u16, Vec<u8>>,
    video: Video,
    audio: Audio,
    /// Dernier horodatage vu (90 kHz, déroulé) : sert à déplier le compteur 33 bits.
    reference: Option<i64>,
    /// Décalage appliqué après une discontinuité.
    shift: i64,
    rebase_pending: bool,
    /// Fin du dernier échantillon écrit (90 kHz, décalage compris).
    end: i64,
}

fn unwrap_ts(raw: i64, reference: Option<i64>) -> i64 {
    match reference {
        None => raw,
        Some(r) => {
            let k = ((r - raw) as f64 / WRAP as f64).round() as i64;
            raw + k * WRAP
        }
    }
}

fn read_ts(b: &[u8]) -> i64 {
    (((b[0] as i64 >> 1) & 0x07) << 30)
        | ((b[1] as i64) << 22)
        | (((b[2] as i64) >> 1) << 15)
        | ((b[3] as i64) << 7)
        | ((b[4] as i64) >> 1)
}

impl Demuxer {
    fn new(writer: Writer) -> Self {
        Self {
            writer,
            pmt_pid: None,
            video_pid: None,
            audio_pid: None,
            pes: HashMap::new(),
            video: Video { sps: None, pps: None, dims: None, last_dts: None, pending: None },
            audio: Audio {
                sample_rate: 0,
                config: [0; 2],
                channels: 0,
                next: None,
                carry: Vec::new(),
                first_pts: None,
            },
            reference: None,
            shift: 0,
            rebase_pending: false,
            end: 0,
        }
    }

    fn feed(&mut self, data: &[u8]) -> Result<()> {
        // Certains hébergeurs préfixent le segment (fausse image) : on se cale sur le premier paquet.
        let start = (0..data.len().min(TS_PACKET * 64))
            .find(|&i| {
                data[i] == 0x47
                    && data.get(i + TS_PACKET).map_or(true, |b| *b == 0x47)
                    && data.get(i + 2 * TS_PACKET).map_or(true, |b| *b == 0x47)
            })
            .ok_or("segment qui n'est pas du MPEG-TS")?;
        for packet in data[start..].chunks_exact(TS_PACKET) {
            if packet[0] != 0x47 {
                continue;
            }
            self.packet(packet)?;
        }
        Ok(())
    }

    fn packet(&mut self, p: &[u8]) -> Result<()> {
        let pusi = p[1] & 0x40 != 0;
        let pid = (((p[1] & 0x1f) as u16) << 8) | p[2] as u16;
        let afc = (p[3] >> 4) & 0x03;
        let mut offset = 4;
        if afc & 0x02 != 0 {
            offset += 1 + p[4] as usize;
        }
        if afc & 0x01 == 0 || offset >= TS_PACKET {
            return Ok(());
        }
        let payload = &p[offset..];
        if pid == 0 {
            if pusi {
                self.pat(payload);
            }
        } else if Some(pid) == self.pmt_pid {
            if pusi {
                self.pmt(payload)?;
            }
        } else if Some(pid) == self.video_pid || Some(pid) == self.audio_pid {
            if pusi {
                if let Some(done) = self.pes.remove(&pid) {
                    self.pes_done(pid, &done)?;
                }
                self.pes.insert(pid, payload.to_vec());
            } else if let Some(buf) = self.pes.get_mut(&pid) {
                buf.extend_from_slice(payload);
            }
        }
        Ok(())
    }

    fn section<'a>(payload: &'a [u8]) -> Option<&'a [u8]> {
        let pointer = *payload.first()? as usize;
        let section = payload.get(1 + pointer..)?;
        let len = ((((*section.get(1)? & 0x0f) as usize) << 8) | *section.get(2)? as usize) + 3;
        // Sans le CRC final.
        section.get(..len.checked_sub(4)?)
    }

    fn pat(&mut self, payload: &[u8]) {
        let Some(s) = Self::section(payload) else { return };
        for entry in s.get(8..).unwrap_or(&[]).chunks_exact(4) {
            let program = ((entry[0] as u16) << 8) | entry[1] as u16;
            if program != 0 {
                self.pmt_pid = Some((((entry[2] & 0x1f) as u16) << 8) | entry[3] as u16);
                return;
            }
        }
    }

    fn pmt(&mut self, payload: &[u8]) -> Result<()> {
        let Some(s) = Self::section(payload) else { return Ok(()) };
        let Some(info_len) = s.get(10..12).map(|b| (((b[0] & 0x0f) as usize) << 8) | b[1] as usize) else {
            return Ok(());
        };
        let mut i = 12 + info_len;
        let mut other_video = None;
        let mut other_audio = None;
        while i + 5 <= s.len() {
            let kind = s[i];
            let pid = (((s[i + 1] & 0x1f) as u16) << 8) | s[i + 2] as u16;
            let es_len = (((s[i + 3] & 0x0f) as usize) << 8) | s[i + 4] as usize;
            match kind {
                0x1b if self.video_pid.is_none() => self.video_pid = Some(pid),
                0x0f if self.audio_pid.is_none() => self.audio_pid = Some(pid),
                0x24 | 0x10 | 0x02 => other_video = Some(kind),
                0x03 | 0x04 | 0x11 | 0x81 | 0x87 => other_audio = Some(kind),
                _ => {}
            }
            i += 5 + es_len;
        }
        if self.video_pid.is_none() {
            return Err(format!("vidéo non prise en charge (type {other_video:?})"));
        }
        if self.audio_pid.is_none() && other_audio.is_some() {
            return Err(format!("audio non pris en charge (type {other_audio:?})"));
        }
        Ok(())
    }

    fn timestamp(&mut self, raw: i64) -> i64 {
        let unwrapped = unwrap_ts(raw, self.reference);
        self.reference = Some(unwrapped);
        if self.rebase_pending {
            self.rebase_pending = false;
            self.shift = self.end - unwrapped;
        }
        unwrapped + self.shift
    }

    fn pes_done(&mut self, pid: u16, pes: &[u8]) -> Result<()> {
        if pes.len() < 9 || pes[0] != 0 || pes[1] != 0 || pes[2] != 1 {
            return Ok(());
        }
        let flags = pes[7] >> 6;
        let header_end = 9 + pes[8] as usize;
        if header_end > pes.len() {
            return Ok(());
        }
        let pts = (flags & 0x02 != 0 && pes.len() >= 14).then(|| read_ts(&pes[9..14]));
        let dts = (flags == 0x03 && pes.len() >= 19).then(|| read_ts(&pes[14..19]));
        let payload = &pes[header_end..];
        // DTS avant PTS : le déroulage du compteur s'appuie sur l'horodatage le plus ancien.
        let dts = dts.map(|d| self.timestamp(d));
        let pts = pts.map(|p| self.timestamp(p));
        if Some(pid) == self.video_pid {
            self.video_pes(pts, dts.or(pts), payload)
        } else {
            self.audio_pes(pts, payload)
        }
    }

    /// Une image ne commence pas forcément avec son PES (drapeau d'alignement à 0) : les octets
    /// avant le premier code de début finissent l'image précédente, et un PES sans PTS la prolonge.
    fn video_pes(&mut self, pts: Option<i64>, dts: Option<i64>, payload: &[u8]) -> Result<()> {
        let split = match pts {
            Some(_) => find_start_code(payload).unwrap_or(payload.len()),
            None => payload.len(),
        };
        if let Some((_, _, data)) = self.video.pending.as_mut() {
            data.extend_from_slice(&payload[..split]);
        }
        if pts.is_none() || split == payload.len() {
            return Ok(());
        }
        if let Some((p, d, data)) = self.video.pending.take() {
            self.emit_video(p, d, &data)?;
        }
        self.video.pending = Some((pts, dts, payload[split..].to_vec()));
        Ok(())
    }

    fn emit_video(&mut self, pts: Option<i64>, dts: Option<i64>, payload: &[u8]) -> Result<()> {
        let mut nals = Vec::new();
        let mut sync = false;
        for nal in split_nals(payload) {
            match nal[0] & 0x1f {
                9 | 12 => continue,
                7 => {
                    if self.video.sps.is_none() {
                        self.video.dims = sps_dimensions(nal);
                        self.video.sps = Some(nal.to_vec());
                    }
                }
                8 => {
                    if self.video.pps.is_none() {
                        self.video.pps = Some(nal.to_vec());
                    }
                }
                5 => sync = true,
                _ => {}
            }
            nals.push(nal);
        }
        if nals.is_empty() {
            return Ok(());
        }
        // Rien avant le premier SPS : le décodeur ne saurait pas quoi en faire.
        if self.writer.tracks[VIDEO].samples.is_empty() && (!sync || self.video.sps.is_none()) {
            return Ok(());
        }
        let last = self.video.last_dts;
        let mut dts = match (dts, last) {
            (Some(d), _) => d,
            (None, Some(l)) => l + 3003,
            (None, None) => return Ok(()),
        };
        // DTS strictement croissants, exigés par le format.
        if let Some(l) = last {
            if dts <= l {
                dts = l + 1;
            }
        }
        let pts = pts.unwrap_or(dts).max(dts);
        self.video.last_dts = Some(dts);
        self.end = self.end.max(dts);

        let lengths: Vec<[u8; 4]> = nals.iter().map(|n| (n.len() as u32).to_be_bytes()).collect();
        let mut parts: Vec<&[u8]> = Vec::with_capacity(nals.len() * 2);
        for (len, nal) in lengths.iter().zip(&nals) {
            parts.push(len);
            parts.push(nal);
        }
        let size = nals.iter().map(|n| n.len() as u32 + 4).sum();
        self.writer.push(VIDEO, &parts, Sample { size, dts, pts, sync })
    }

    fn audio_pes(&mut self, pts: Option<i64>, payload: &[u8]) -> Result<()> {
        // L'audio n'est gardé qu'une fois la vidéo commencée, pour ne pas précéder la première image.
        if self.writer.tracks[VIDEO].samples.is_empty() {
            self.audio.carry.clear();
            return Ok(());
        }
        let mut data = std::mem::take(&mut self.audio.carry);
        data.extend_from_slice(payload);
        let mut i = 0;
        let mut first_in_pes = true;
        while i + 7 <= data.len() {
            if data[i] != 0xff || data[i + 1] & 0xf0 != 0xf0 {
                i += 1;
                continue;
            }
            let header = if data[i + 1] & 0x01 != 0 { 7 } else { 9 };
            let len = (((data[i + 3] & 0x03) as usize) << 11)
                | ((data[i + 4] as usize) << 3)
                | (data[i + 5] as usize >> 5);
            if len < header {
                i += 1;
                continue;
            }
            if i + len > data.len() {
                break;
            }
            let profile = data[i + 2] >> 6;
            let rate_index = (data[i + 2] >> 2) & 0x0f;
            let channels = ((data[i + 2] & 0x01) << 2) | (data[i + 3] >> 6);
            const RATES: [u32; 13] =
                [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];
            let Some(&rate) = RATES.get(rate_index as usize) else {
                i += len;
                continue;
            };
            if self.audio.sample_rate == 0 {
                self.audio.sample_rate = rate;
                self.audio.channels = channels.max(1) as u16;
                let asc = ((profile as u16 + 1) << 11) | ((rate_index as u16) << 7) | ((channels as u16) << 3);
                self.audio.config = asc.to_be_bytes();
            }
            let sr = self.audio.sample_rate as i64;
            let expected = self.audio.next;
            let from_pes = (first_in_pes).then_some(pts).flatten().map(|p| rescale(p, VIDEO_TIMESCALE, sr as u32));
            // Les PES recalent l'horloge seulement s'ils s'écartent de plus d'une trame.
            let at = match (expected, from_pes) {
                (Some(e), Some(p)) if (p - e).abs() > 1024 => p,
                (Some(e), _) => e,
                (None, Some(p)) => p,
                (None, None) => {
                    i += len;
                    continue;
                }
            };
            first_in_pes = false;
            if self.audio.first_pts.is_none() {
                self.audio.first_pts = Some(at);
            }
            self.audio.next = Some(at + 1024);
            self.end = self.end.max(rescale(at, sr as u32, VIDEO_TIMESCALE));
            let frame = &data[i + header..i + len];
            self.writer.push(
                AUDIO,
                &[frame],
                Sample { size: frame.len() as u32, dts: at, pts: at, sync: true },
            )?;
            i += len;
        }
        self.audio.carry = data[i..].to_vec();
        Ok(())
    }

    fn finish(mut self) -> Result<()> {
        let pending: Vec<(u16, Vec<u8>)> = self.pes.drain().collect();
        for (pid, pes) in pending {
            self.pes_done(pid, &pes)?;
        }
        if let Some((p, d, data)) = self.video.pending.take() {
            self.emit_video(p, d, &data)?;
        }
        let Self { mut writer, video, audio, .. } = self;
        let (Some(sps), Some(pps)) = (video.sps, video.pps) else {
            return Err("aucune image H.264 exploitable".into());
        };
        let video_track = &writer.tracks[VIDEO];
        if video_track.samples.is_empty() {
            return Err("aucune image H.264 exploitable".into());
        }
        let first_dts = video_track.samples[0].dts;
        let min_pts = video_track.samples.iter().map(|s| s.pts).min().unwrap_or(first_dts);
        let audio_start = audio
            .first_pts
            .filter(|_| !writer.tracks[AUDIO].samples.is_empty())
            .map(|p| rescale(p, audio.sample_rate, VIDEO_TIMESCALE));
        let start = audio_start.map_or(min_pts, |a| a.min(min_pts));

        let dims = video.dims.unwrap_or((0, 0));
        let avcc = mp4_box(
            b"avcC",
            &Be::new()
                .u8(1)
                .u8(sps[1])
                .u8(sps[2])
                .u8(sps[3])
                .u8(0xff)
                .u8(0xe1)
                .u16(sps.len() as u16)
                .bytes(&sps)
                .u8(1)
                .u16(pps.len() as u16)
                .bytes(&pps)
                .0,
        );
        let avc1 = mp4_box(
            b"avc1",
            &Be::new()
                .zeros(6)
                .u16(1)
                .zeros(16)
                .u16(dims.0 as u16)
                .u16(dims.1 as u16)
                .u32(0x0048_0000)
                .u32(0x0048_0000)
                .u32(0)
                .u16(1)
                .zeros(32)
                .u16(0x0018)
                .u16(0xffff)
                .bytes(&avcc)
                .0,
        );
        let vmhd = full_box(b"vmhd", 0, 1, &[0; 8]);
        // Les DTS commencent à zéro dans la piste.
        let base = first_dts;
        for s in writer.tracks[VIDEO].samples.iter_mut() {
            s.dts -= base;
            s.pts -= base;
        }
        let (video_trak, video_duration) = trak(
            &writer.tracks[VIDEO],
            &TrackInfo {
                id: 1,
                timescale: VIDEO_TIMESCALE,
                sample_entry: avc1,
                handler: b"vide",
                media_header: vmhd,
                dims,
                start_delay: min_pts - start,
                media_time: min_pts - first_dts,
            },
        );

        let mut traks = video_trak;
        let mut duration = video_duration;
        let mut next_track = 2;
        if let (Some(a0), false) = (audio_start, writer.tracks[AUDIO].samples.is_empty()) {
            let first = writer.tracks[AUDIO].samples[0].dts;
            for s in writer.tracks[AUDIO].samples.iter_mut() {
                s.dts -= first;
                s.pts -= first;
            }
            let es = |tag: u8, body: &[u8]| [&[tag, body.len() as u8][..], body].concat();
            let decoder_specific = es(0x05, &audio.config);
            let decoder_config = es(
                0x04,
                &[&Be::new().u8(0x40).u8(0x15).zeros(3).u32(0).u32(0).0[..], &decoder_specific].concat(),
            );
            let es_descriptor = es(
                0x03,
                &[&Be::new().u16(2).u8(0).0[..], &decoder_config, &es(0x06, &[0x02])].concat(),
            );
            let esds = full_box(b"esds", 0, 0, &es_descriptor);
            let mp4a = mp4_box(
                b"mp4a",
                &Be::new()
                    .zeros(6)
                    .u16(1)
                    .zeros(8)
                    .u16(audio.channels)
                    .u16(16)
                    .u16(0)
                    .u16(0)
                    .u32(audio.sample_rate.min(65535) << 16)
                    .bytes(&esds)
                    .0,
            );
            let (audio_trak, audio_duration) = trak(
                &writer.tracks[AUDIO],
                &TrackInfo {
                    id: 2,
                    timescale: audio.sample_rate,
                    sample_entry: mp4a,
                    handler: b"soun",
                    media_header: full_box(b"smhd", 0, 0, &[0; 4]),
                    dims: (0, 0),
                    start_delay: a0 - start,
                    media_time: 0,
                },
            );
            traks.extend(audio_trak);
            duration = duration.max(audio_duration);
            next_track = 3;
        }

        let mvhd = full_box(
            b"mvhd",
            1,
            0,
            &Be::new()
                .u64(0)
                .u64(0)
                .u32(MOVIE_TIMESCALE)
                .u64(duration.max(0) as u64)
                .u32(0x0001_0000)
                .u16(0x0100)
                .zeros(10)
                .matrix()
                .zeros(24)
                .u32(next_track)
                .0,
        );
        let moov = mp4_box(b"moov", &[mvhd, traks].concat());
        let mdat_end = writer.pos;
        writer.out.write_all(&moov).map_err(|e| e.to_string())?;
        let mut file = writer.out.into_inner().map_err(|e| e.to_string())?;
        file.seek(SeekFrom::Start(writer.mdat_start + 8)).map_err(|e| e.to_string())?;
        file.write_all(&(mdat_end - writer.mdat_start).to_be_bytes()).map_err(|e| e.to_string())?;
        file.sync_all().map_err(|e| e.to_string())?;
        Ok(())
    }
}

fn remux_ts(dir: &Path, playlist: &Playlist, dest: &Path) -> Result<()> {
    let mut demuxer = Demuxer::new(Writer::create(dest)?);
    for segment in &playlist.segments {
        if segment.discontinuity && demuxer.reference.is_some() {
            demuxer.rebase_pending = true;
            demuxer.reference = None;
        }
        demuxer.feed(&read_segment(dir, segment)?)?;
    }
    demuxer.finish()
}

fn concat_fmp4(dir: &Path, playlist: &Playlist, init: &str, dest: &Path) -> Result<()> {
    let mut out = BufWriter::new(File::create(dest).map_err(|e| e.to_string())?);
    let init = std::fs::read(dir.join(init)).map_err(|e| format!("init : {e}"))?;
    out.write_all(&init).map_err(|e| e.to_string())?;
    for segment in &playlist.segments {
        out.write_all(&read_segment(dir, segment)?).map_err(|e| e.to_string())?;
    }
    out.into_inner().map_err(|e| e.to_string())?.sync_all().map_err(|e| e.to_string())
}

/// `video.mp4` écrit à côté de la playlist ; renvoie sa taille. Les segments ne sont pas touchés.
pub fn remux_dir(dir: &Path) -> Result<u64> {
    let text = std::fs::read_to_string(dir.join("playlist.m3u8")).map_err(|e| format!("playlist : {e}"))?;
    let playlist = parse_playlist(dir, &text)?;
    let part = dir.join(OUT_PART);
    let result = match &playlist.init {
        Some(init) => concat_fmp4(dir, &playlist, init, &part),
        None => remux_ts(dir, &playlist, &part),
    };
    if let Err(e) = result {
        let _ = std::fs::remove_file(&part);
        return Err(e);
    }
    let out = dir.join(OUT);
    std::fs::rename(&part, &out).map_err(|e| e.to_string())?;
    Ok(std::fs::metadata(&out).map_err(|e| e.to_string())?.len())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn iv_hexa_complete_a_gauche() {
        assert_eq!(parse_hex_iv("0x01").unwrap()[15], 1);
        assert_eq!(parse_hex_iv("0x0102").unwrap()[14..], [1, 2]);
    }

    #[test]
    fn attributs_de_playlist() {
        let line = r#"#EXT-X-KEY:METHOD=AES-128,URI="key.bin",IV=0x00ff"#;
        assert_eq!(attr(line, "METHOD"), Some("AES-128"));
        assert_eq!(attr(line, "URI"), Some("key.bin"));
        assert_eq!(attr(line, "IV"), Some("0x00ff"));
    }

    #[test]
    fn deroule_le_compteur_33_bits() {
        let near_end = WRAP - 9000;
        assert_eq!(unwrap_ts(1000, Some(near_end)), WRAP + 1000);
        assert_eq!(unwrap_ts(near_end, Some(WRAP + 1000)), near_end);
        assert_eq!(unwrap_ts(5000, Some(4000)), 5000);
    }

    #[test]
    fn decoupe_les_nal_annexe_b() {
        let data = [0, 0, 0, 1, 9, 0xf0, 0, 0, 1, 0x67, 1, 2, 0, 0, 0, 1, 0x65, 7];
        let nals = split_nals(&data);
        assert_eq!(nals, vec![&[9, 0xf0][..], &[0x67, 1, 2][..], &[0x65, 7][..]]);
    }

    #[test]
    fn dimensions_d_un_sps_1080p() {
        // SPS High 1920x1080 (rognage de 8 lignes), produit par x264.
        let sps = [
            0x67, 0x64, 0x00, 0x28, 0xac, 0xd9, 0x40, 0x78, 0x02, 0x27, 0xe5, 0x84, 0x00, 0x00, 0x03,
            0x00, 0x04, 0x00, 0x00, 0x03, 0x00, 0xf0, 0x3c, 0x60, 0xc6, 0x58,
        ];
        assert_eq!(sps_dimensions(&sps), Some((1920, 1080)));
    }
}
