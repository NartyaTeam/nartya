import { useEffect, useRef, useState } from "react";
import { Download, Palette, RotateCcw, SlidersHorizontal } from "lucide-react";
import { toast } from "@/lib/toast";
import { saveImage } from "@/lib/saveImage";
import { EMBLEMS, accentRgb, resolveAvatar } from "@/api/profile";
import { ITEMS } from "@/lib/cosmetics";
import { renderShareCard } from "@/lib/renderShareCard";

const CARD_PREFS_KEY = "nartya_share_card_prefs_v1";
const CARD_ACCENTS = [
  "#FF713E",
  "#F4648C",
  "#38BDF8",
  "#34D399",
  "#A855F7",
  "#F59E0B",
  "#EF4444",
  "#E5E7EB",
];

function loadCardPrefs() {
  try {
    return JSON.parse(localStorage.getItem(CARD_PREFS_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function saveCardPrefs(prefs) {
  try {
    localStorage.setItem(CARD_PREFS_KEY, JSON.stringify(prefs));
  } catch {}
}

/** Le même canvas sert d'aperçu et d'export PNG. Personnalisation locale gratuite incluse. */
export default function ShareCard({ profile, stats, extra, kanji, posters, banner, accent, cosmetics }) {
  const canvasRef = useRef(null);
  const [rendered, setRendered] = useState(null);
  const [saving, setSaving] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [prefs, setPrefs] = useState(loadCardPrefs);

  const updatePrefs = (patch) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveCardPrefs(next);
      return next;
    });
  };

  const resetPrefs = () => {
    setPrefs({});
    saveCardPrefs({});
  };

  const effectiveKanji = prefs.kanji !== undefined ? prefs.kanji : kanji;
  const effectiveAccent = prefs.accentHex ? accentRgb(prefs.accentHex) : accent;

  const frame = ITEMS.ornament[cosmetics?.ornament];
  // Dépendance par valeur : les rendus du parent ne relancent pas les chargements.
  const scene = JSON.stringify({
    username: profile?.username || "Utilisateur",
    handle: profile?.handle || "",
    avatar: resolveAvatar(profile),
    banner,
    accent: effectiveAccent,
    kanji: effectiveKanji,
    frame: frame?.asset,
    frameScale: frame?.frameScale,
    overlay: ITEMS.banner[cosmetics?.banner]?.asset,
    posters: (posters || []).slice(0, 4),
    hours: stats ? Math.floor((stats.totalWatchSeconds || 0) / 3600) : null,
    episodes: stats?.totalEpisodes ?? null,
    animes: stats?.totalAnimes ?? null,
    rank: extra?.rank || null,
  });

  useEffect(() => {
    let cancelled = false;
    setRendered(null);
    renderShareCard(JSON.parse(scene))
      .then(({ canvas, missingImages }) => {
        if (cancelled || !canvasRef.current) return;
        canvasRef.current.getContext("2d").drawImage(canvas, 0, 0);
        setRendered({ scene, missingImages });
      })
      .catch(() => {
        if (!cancelled) setRendered({ scene, error: true });
      });
    return () => {
      cancelled = true;
    };
  }, [scene]);

  const ready = rendered?.scene === scene && !rendered.error;
  const hasCustomPrefs = prefs.kanji !== undefined || Boolean(prefs.accentHex);

  const download = async () => {
    if (!ready || saving) return;
    setSaving(true);
    try {
      const blob = await new Promise((resolve, reject) => {
        canvasRef.current.toBlob(
          (value) => (value ? resolve(value) : reject(new Error("PNG vide"))),
          "image/png"
        );
      });
      const saved = await saveImage(
        blob,
        `nartya-${(profile?.handle || "profil").replace(/[^a-z0-9_-]/gi, "-")}.png`
      );
      if (saved === "gallery") toast.success("Carte enregistrée dans Images › Nartya");
    } catch {
      toast.error("Impossible de télécharger la carte. Réessaie dans un instant.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mt-6 rounded-md bg-surface ring-2 ring-border">
      <div className="flex items-center justify-between gap-2 border-b border-border/90 px-4 py-3">
        <h3 className="section-title !text-xl">Ma carte Nartya</h3>
        <button
          type="button"
          onClick={() => setCustomizeOpen((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
            customizeOpen || hasCustomPrefs
              ? "border-primary/50 bg-primary/15 text-primary"
              : "border-border bg-bg/40 text-muted hover:text-text"
          }`}
        >
          <SlidersHorizontal size={12} />
          Personnaliser
        </button>
      </div>

      {customizeOpen && (
        <div className="space-y-3 border-b border-border/80 bg-bg/35 p-4">
          <div className="flex items-center justify-between">
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              Emblème Kanji gratuit ({EMBLEMS.length})
            </span>
            {hasCustomPrefs && (
              <button
                type="button"
                onClick={resetPrefs}
                className="inline-flex items-center gap-1 text-[0.68rem] font-medium text-muted transition-colors hover:text-primary"
              >
                <RotateCcw size={11} />
                Réinitialiser
              </button>
            )}
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            <button
              type="button"
              onClick={() => updatePrefs({ kanji: null })}
              className={`flex h-9 items-center justify-center rounded border text-[0.65rem] font-semibold transition-colors ${
                effectiveKanji === null
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border bg-surface/60 text-muted hover:text-text"
              }`}
            >
              Aucun
            </button>
            {EMBLEMS.map((glyph) => (
              <button
                key={glyph}
                type="button"
                onClick={() => updatePrefs({ kanji: glyph })}
                className={`flex h-9 items-center justify-center rounded border font-display text-base font-bold transition-colors ${
                  effectiveKanji === glyph
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border bg-surface/60 text-text/85 hover:border-white/30"
                }`}
              >
                {glyph}
              </button>
            ))}
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              <Palette size={11} className="text-primary" />
              Couleur de la carte
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CARD_ACCENTS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  title={hex}
                  onClick={() => updatePrefs({ accentHex: hex })}
                  className={`h-6 w-6 rounded-full ring-2 ring-offset-2 ring-offset-surface transition-transform hover:scale-110 ${
                    prefs.accentHex?.toLowerCase() === hex.toLowerCase()
                      ? "ring-white"
                      : "ring-transparent"
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
              <label
                title="Couleur personnalisée"
                className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/30 bg-[conic-gradient(#ff4a2d,#f7d154,#4bc48c,#4d91ff,#b568f5,#ff4a2d)]"
              >
                <input
                  type="color"
                  value={prefs.accentHex || "#FF713E"}
                  onChange={(e) => updatePrefs({ accentHex: e.target.value.toUpperCase() })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="relative overflow-hidden rounded-xl bg-bg" style={{ aspectRatio: "4 / 5" }} aria-busy={!rendered}>
          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            role="img"
            aria-label={`Carte de ${profile?.username || "profil"} : ${
              stats
                ? Math.floor((stats.totalWatchSeconds || 0) / 3600) +
                  " heures, " +
                  (stats.totalEpisodes ?? 0) +
                  " épisodes, " +
                  (stats.totalAnimes ?? 0) +
                  " animes"
                : "statistiques en cours de chargement"
            }`}
            className={`block h-auto w-full ${ready ? "opacity-100" : "opacity-0"}`}
          />
          {!ready && (
            <p role="status" className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted">
              {rendered?.error ? "La carte n’a pas pu être générée." : "Préparation de ta carte…"}
            </p>
          )}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Ton profil, tes couleurs, tes animes. PNG en 1080 × 1350, prêt à partager.
        </p>
        {ready && rendered.missingImages > 0 && (
          <p role="status" className="mt-2 text-xs text-muted">
            Certaines images sont indisponibles. L’image téléchargée sera identique à cet aperçu.
          </p>
        )}
        <button
          type="button"
          onClick={download}
          disabled={!ready || saving}
          className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3.5 text-[13px] font-bold text-bg transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-50"
        >
          <Download size={15} />
          {saving ? "Téléchargement…" : "Télécharger ma carte"}
        </button>
      </div>
    </section>
  );
}
