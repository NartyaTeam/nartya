import { useEffect, useRef } from "react";
import { usePlanningStore } from "@/stores/usePlanningStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNotifyStore } from "@/stores/useNotifyStore";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import { useListsStore } from "@/stores/useListsStore";
import { useDownloadsStore } from "@/stores/useDownloadsStore";
import { useFollowedReleases } from "@/hooks/useFollowedReleases";
import { loadAnime } from "@/api/animeLoad";
import { getSeasonEpisodes } from "@/api/animeApi";
import { downloadsAvailable, downloadId } from "@/api/downloads";
import { resolveDownloadSource } from "@/utils/episodeDownload";
import { hasPlayableSources } from "@/utils/videoSourceUtils";
import { collectFollowedReleases } from "@/utils/planning";
import { toast } from "@/lib/toast";
import { asset } from "@/lib/asset";

const TICK_MS = 60 * 1000;
const WATCH_CHECK_MS = 25 * 60 * 1000;
// Seulement la dernière heure, pour ne pas notifier en rafale au lancement.
const NOTIFY_WINDOW_MS = 60 * 60 * 1000;
const NOTIFIED_KEY = "nartya_planning_notified";
const AUTO_DL_KEY = "nartya_auto_downloaded";
const KNOWN_SEASONS_KEY = "nartya_known_seasons";
const KNOWN_EP_LANGS_KEY = "nartya_known_ep_langs_v1";
const PRUNE_MS = 8 * 24 * 60 * 60 * 1000;

function loadJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}");
  } catch {
    return {};
  }
}

function saveJson(key, map) {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {}
}

function sendAlert({ title, body, icon, tag, slug }) {
  toast.info(`${title} : ${body}`);
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  try {
    const n = new Notification(title, {
      body,
      icon: icon || asset("icon.png"),
      tag,
    });
    n.onclick = () => {
      window.focus?.();
      if (slug) window.location.hash = `#/anime/${slug}`;
    };
  } catch {
    /* Notification refusée : ignorée. */
  }
}

async function tryAutoDownloadLatestEpisode(release) {
  if (!downloadsAvailable() || !release?.slug) return;
  const autoMap = loadJson(AUTO_DL_KEY);
  const autoKey = `${release.slug}:${release.date}`;
  if (autoMap[autoKey]) return;

  try {
    const animeData = await loadAnime(release.slug, { lite: true });
    const seasons = animeData?.seasons || [];
    const latestSeason = seasons[seasons.length - 1];
    if (!latestSeason) return;

    const epData = await getSeasonEpisodes(release.slug, latestSeason.id, { lite: true });
    const episodes = (epData?.episodes || []).filter((ep) => !ep.__isUpcomingUnavailable);
    if (!episodes.length) return;

    const latestEp = episodes[episodes.length - 1];
    const num = latestEp.episode || latestEp.number;
    const settings = useSettingsStore.getState();
    const prefLang = settings.defaultLanguage || "vostfr";
    const langs = Object.keys(latestEp.lecteurs || {}).filter((l) =>
      hasPlayableSources(latestEp.lecteurs[l])
    );
    const chosenLang = langs.includes(prefLang) ? prefLang : langs[0];
    if (!chosenLang) return;

    const id = downloadId(release.slug, latestSeason.id, num, chosenLang);
    const existing = useDownloadsStore.getState().byId[id];
    if (
      existing &&
      (existing.status === "done" || existing.status === "downloading" || existing.status === "queued")
    ) {
      autoMap[autoKey] = Date.now();
      saveJson(AUTO_DL_KEY, autoMap);
      return;
    }

    const src = await resolveDownloadSource(latestEp, chosenLang, "auto");
    if (!src.success) return;

    const quality = settings.downloadQuality;
    const maxHeight = quality && quality !== "max" ? parseInt(quality, 10) : null;
    const res = await useDownloadsStore.getState().start({
      id,
      slug: release.slug,
      seasonId: latestSeason.id,
      ep: num,
      lang: chosenLang,
      handle: src.handle,
      maxHeight,
      sourcePreference: "auto",
      animeTitle: release.title || animeData?.anime?.title || release.slug,
      animeCover: release.image || animeData?.images?.poster || null,
      epThumb: latestEp.image || latestEp.thumbnail || null,
      epTitle: latestEp.title || `Épisode ${num}`,
      seasonName: latestSeason.name,
    });
    if (res?.success) {
      autoMap[autoKey] = Date.now();
      saveJson(AUTO_DL_KEY, autoMap);
      toast.info(`Téléchargement auto lancé : ${release.title} (Ép. ${num})`);
    }
  } catch {
    /* Échec silencieux pour ne pas perturber l'utilisateur. */
  }
}

/** Sans UI. Gère les alertes de sorties, suites, passage en VF (bibliothèque) et téléchargement auto. */
export default function ReleaseNotifier() {
  const session = useAuthStore((s) => s.session);
  const load = usePlanningStore((s) => s.load);
  const planning = usePlanningStore((s) => s.planning);
  const enabled = useSettingsStore((s) => s.releaseNotifications);
  const sequelEnabled = useSettingsStore((s) => s.sequelNotifications);
  const vfEnabled = useSettingsStore((s) => s.vfNotifications);
  const autoDownload = useSettingsStore((s) => s.autoDownloadNewEpisodes);
  const notifySlugs = useNotifyStore((s) => s.slugs);
  const favoriteItems = useFavoritesStore((s) => s.items);
  const listStatuses = useListsStore((s) => s.statuses);
  const ensureListsLoaded = useListsStore((s) => s.ensureLoaded);
  const releases = useFollowedReleases();

  useEffect(() => {
    if (session && !session.user?.is_anonymous) ensureListsLoaded();
  }, [session, ensureListsLoaded]);

  // Bibliothèque complète : cloche + favoris + toutes les listes de l'utilisateur.
  const librarySlugSet = new Set([
    ...(notifySlugs ? Array.from(notifySlugs) : []),
    ...(Array.isArray(favoriteItems) ? favoriteItems.map((f) => f.slug).filter(Boolean) : []),
    ...(listStatuses ? Array.from(listStatuses.keys()) : []),
  ]);
  const libraryReleases = collectFollowedReleases(planning, librarySlugSet);

  const releasesRef = useRef(releases);
  releasesRef.current = releases;
  const libraryReleasesRef = useRef(libraryReleases);
  libraryReleasesRef.current = libraryReleases;
  const settingsRef = useRef({ enabled, sequelEnabled, vfEnabled, autoDownload });
  settingsRef.current = { enabled, sequelEnabled, vfEnabled, autoDownload };
  const librarySlugsRef = useRef([]);
  librarySlugsRef.current = Array.from(librarySlugSet);

  useEffect(() => {
    if (!session) return;
    load();
    const id = setInterval(() => load(), 15 * 60 * 1000);
    return () => clearInterval(id);
  }, [session, load]);

  useEffect(() => {
    if ((!enabled && !sequelEnabled && !vfEnabled) || typeof Notification === "undefined") return;
    if (Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
  }, [enabled, sequelEnabled, vfEnabled]);

  // 1. Surveillance du planning : sorties, suites, VF pour toute la bibliothèque, téléchargement auto.
  useEffect(() => {
    if (!session) return;
    const tick = () => {
      const {
        enabled: relOn,
        sequelEnabled: seqOn,
        vfEnabled: vfOn,
        autoDownload: autoDlOn,
      } = settingsRef.current;

      const now = Date.now();
      const notified = loadJson(NOTIFIED_KEY);
      let changed = false;

      // Alertes VF sur toute la bibliothèque (listes + favoris + cloche).
      if (vfOn) {
        for (const r of libraryReleasesRef.current) {
          if (r.at == null) continue;
          const age = now - r.at;
          if (age < 0 || age > NOTIFY_WINDOW_MS) continue;
          const label = `${r.title || ""} ${r.season || ""} ${r.language || ""}`;
          const isVfRelease = /\bvf\b/i.test(label) || /^vf\d*$/i.test(String(r.language || ""));
          if (!isVfRelease) continue;
          const vfKey = `vf:${r.slug}:${r.date}`;
          if (notified[vfKey]) continue;
          sendAlert({
            title: "VF disponible",
            body: `${r.title} — un épisode en VF vient de sortir sur Nartya`,
            icon: r.image,
            tag: vfKey,
            slug: r.slug,
          });
          notified[vfKey] = now;
          changed = true;
        }
      }

      for (const r of releasesRef.current) {
        if (r.at == null) continue;
        const age = now - r.at;
        if (age < 0 || age > NOTIFY_WINDOW_MS) continue;

        const key = `${r.slug}:${r.date}`;
        const label = `${r.title || ""} ${r.season || ""} ${r.language || ""}`;
        const isSequelRelease = /\b(saison|season|partie|part|cour)\s*[2-9]\b|\bs[2-9]\b/i.test(label);

        if (!notified[key]) {
          if (seqOn && isSequelRelease) {
            sendAlert({
              title: "Nouvelle saison disponible",
              body: `${r.title} — la suite vient de sortir sur Nartya`,
              icon: r.image,
              tag: `seq:${key}`,
              slug: r.slug,
            });
          } else if (relOn) {
            sendAlert({
              title: "Nouvel épisode disponible",
              body: `${r.title} — un nouvel épisode vient de sortir sur Nartya`,
              icon: r.image,
              tag: key,
              slug: r.slug,
            });
          }
          notified[key] = now;
          changed = true;
        }

        if (autoDlOn) {
          void tryAutoDownloadLatestEpisode(r);
        }
      }

      for (const [k, ts] of Object.entries(notified)) {
        if (now - ts > PRUNE_MS) {
          delete notified[k];
          changed = true;
        }
      }
      if (changed) saveJson(NOTIFIED_KEY, notified);
    };

    tick();
    const id = setInterval(tick, TICK_MS);
    return () => clearInterval(id);
  }, [session]);

  // 2. Surveillance périodique de la bibliothèque : nouvelles saisons & épisodes passés d'une autre langue à la VF.
  useEffect(() => {
    if (!session) return;
    let cancelled = false;

    const checkLibraryCatalog = async () => {
      const { sequelEnabled: seqOn, vfEnabled: vfOn } = settingsRef.current;
      if (!seqOn && !vfOn) return;
      const slugs = librarySlugsRef.current.slice(0, 20);
      if (!slugs.length) return;

      const knownSeasons = loadJson(KNOWN_SEASONS_KEY);
      const knownEpLangs = loadJson(KNOWN_EP_LANGS_KEY);
      let seasonsChanged = false;
      let langsChanged = false;

      for (const slug of slugs) {
        if (cancelled) return;
        try {
          const data = await loadAnime(slug, { lite: true });
          const seasons = data?.seasons || [];
          const title = data?.anime?.title || slug;
          const cover = data?.images?.poster || data?.anime?.image || null;

          if (seqOn && seasons.length > 0) {
            const prevCount = knownSeasons[slug];
            if (typeof prevCount === "number" && seasons.length > prevCount) {
              const latestName = seasons[seasons.length - 1]?.name || `Saison ${seasons.length}`;
              sendAlert({
                title: "Suite disponible",
                body: `${title} — ${latestName} est maintenant disponible sur Nartya`,
                icon: cover,
                tag: `sequel:${slug}:${seasons.length}`,
                slug,
              });
            }
            if (prevCount !== seasons.length) {
              knownSeasons[slug] = seasons.length;
              seasonsChanged = true;
            }
          }

          if (vfOn && seasons.length > 0) {
            const latestSeason = seasons[seasons.length - 1];
            const epData = await getSeasonEpisodes(slug, latestSeason.id, { lite: true });
            const prevSeasonMap = knownEpLangs[slug] || {};
            const nextSeasonMap = { ...prevSeasonMap };
            const newlyVfEpisodes = [];

            for (const ep of epData?.episodes || []) {
              if (ep.__isUpcomingUnavailable) continue;
              const num = String(ep.episode || ep.number || "");
              if (!num) continue;
              const playableLangs = Object.keys(ep.lecteurs || {}).filter((lang) =>
                hasPlayableSources(ep.lecteurs[lang])
              );
              const hasVf = playableLangs.some((lang) => /^vf\d*$/i.test(lang));
              const hasOther = playableLangs.some((lang) => !/^vf\d*$/i.test(lang));
              const epKey = `${latestSeason.id}:${num}`;
              const prev = prevSeasonMap[epKey];

              // Épisode précédemment disponible uniquement dans une autre langue, maintenant sorti en VF.
              if (prev && prev.other && !prev.vf && hasVf) {
                newlyVfEpisodes.push(num);
              }
              if (!prev || prev.vf !== hasVf || prev.other !== hasOther) {
                nextSeasonMap[epKey] = { vf: hasVf, other: hasOther };
                langsChanged = true;
              }
            }

            if (newlyVfEpisodes.length > 0) {
              const epLabel =
                newlyVfEpisodes.length === 1
                  ? `l'épisode ${newlyVfEpisodes[0]} est maintenant disponible en VF`
                  : `${newlyVfEpisodes.length} épisodes (${newlyVfEpisodes.slice(0, 3).join(", ")}…) sont maintenant disponibles en VF`;
              sendAlert({
                title: "VF disponible",
                body: `${title} — ${epLabel}`,
                icon: cover,
                tag: `vf-ep:${slug}:${newlyVfEpisodes.join(",")}`,
                slug,
              });
            }

            knownEpLangs[slug] = nextSeasonMap;
          }
        } catch {
          /* Ignore les erreurs ponctuelles d'API. */
        }
      }

      if (seasonsChanged) saveJson(KNOWN_SEASONS_KEY, knownSeasons);
      if (langsChanged) saveJson(KNOWN_EP_LANGS_KEY, knownEpLangs);
    };

    const initialTimer = setTimeout(() => void checkLibraryCatalog(), 12_000);
    const interval = setInterval(() => void checkLibraryCatalog(), WATCH_CHECK_MS);
    return () => {
      cancelled = true;
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [session]);

  return null;
}
