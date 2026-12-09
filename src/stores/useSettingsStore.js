import { create } from "zustand";
import {
  applyTheme,
  applyReduceMotion,
  applyDensity,
  applyFontScale,
  applyRadius,
  applyFilmGrain,
  DEFAULT_PRESET,
  DEFAULT_CUSTOM_COLOR,
  DEFAULT_VARIANT,
} from "@/utils/theme";
import { SELECTABLE_SOURCE_KEYS } from "@/utils/videoSourceUtils";

/** Persisté par machine. Un nouveau réglage s'ajoute dans DEFAULTS, sans autre câblage. */

const STORAGE_KEY = "nartya_settings";

const DEFAULTS = {
  defaultLanguage: "vostfr",
  prioritySource: "auto", // "auto" ou clé opaque de source (s1, s2, …)
  downloadQuality: "max", // "max" | "1080" | "720" | "480", HLS uniquement
  downloadParallelism: "auto", // "auto" ou entier, borné par le forfait
  playbackQuality: "auto", // "auto" (ABR) | "1080" | "720" | "480" | "360", HLS uniquement
  themePreset: DEFAULT_PRESET, // clé de THEME_PRESETS, ou "custom"
  customColor: DEFAULT_CUSTOM_COLOR, // teinte hex quand themePreset === "custom"
  autoSkip: true,
  skipButtonEnabled: true,
  autoSkipOpEd: false,
  stillWatchingEnabled: false, // demande périodiquement « Êtes-vous toujours là ? »
  stillWatchingMinutes: 90, // délai en minutes avant de redemander
  playbackSpeed: 1, // vitesse de lecture mémorisée (0.5 à 2)
  cinemaAmbientMode: false, // mode cinéma avec halo lumineux dynamique autour du lecteur
  mobileSeekStep: 5, // avance rapide du lecteur mobile, en secondes (cf. MOBILE_SEEK_STEPS)
  discordPresence: true,
  reduceMotion: false, // coupe le grain et les animations
  resumeLimit: 10,
  volumeBoost: 1,
  anime4kMode: "off", // "off" | "a" | "b" | "c" | "aa" | "bb" | "ca"
  anime4kQuality: "max", // qualité source verrouillée sous Anime4K
  anime4kWarningAcknowledged: false, // avertissement matériel déjà confirmé
  releaseNotifications: true, // notif système à la sortie d'un épisode d'un anime suivi
  sequelNotifications: true, // notif quand la suite / nouvelle saison d'un anime suivi sort
  vfNotifications: true, // notif quand la VF devient disponible pour un anime suivi
  autoDownloadNewEpisodes: false, // télécharge automatiquement les nouveaux épisodes des animes suivis
  liteMode: false,
  advancedPlayerControls: false, // affiche le sélecteur d'hébergeur
  spoilerMode: false, // floute les vignettes des épisodes non vus
  planningLanguage: "all", // filtre du calendrier : "all" | "vf" | "vostfr"
  planningContent: "anime", // contenu du calendrier : "anime" | "scans" | "all"
  favoriteGenres: [], // thèmes préférés, mis en avant sur l'accueil (5 à 8)
  achievementsInPlayback: "compact", // succès pendant un épisode : "compact" | "after" | "full"
  titleLanguage: "default", // titres des animes et mangas : "default" (catalogue) | "romaji" | "english"
  timeAmbiance: false, // le fond suit l'heure (matin, après-midi, soirée, nuit)
  profileAmbienceEverywhere: true, // l'ambiance du profil (pluie, neige…) sur toute l'app
  themeVariant: DEFAULT_VARIANT, // "standard" | "nuit" | "crepuscule" | "foret" | "oled"
  uiDensity: "comfortable", // "comfortable" | "compact"
  fontScale: "md", // "sm" | "md" | "lg"
  uiRadius: "default", // "sharp" | "default" | "rounded"
  filmGrain: true, // grain de pellicule subtil en arrière-plan
};

/**
 * Remise sur « auto » : une valeur sous l'ancienne forme (nom d'hébergeur) ou une clé
 * d'hébergeur retiré depuis.
 */
const isKnownSourceKey = (value) => SELECTABLE_SOURCE_KEYS.includes(value);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULTS };
    const stored = { ...DEFAULTS, ...JSON.parse(raw) };
    if (stored.prioritySource !== "auto" && !isKnownSourceKey(stored.prioritySource)) {
      stored.prioritySource = DEFAULTS.prioritySource;
    }
    return stored;
  } catch {
    return { ...DEFAULTS };
  }
}

function persist(state) {
  try {
    const values = Object.fromEntries(Object.keys(DEFAULTS).map((k) => [k, state[k]]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  } catch {}
}

export const useSettingsStore = create((set, get) => ({
  ...load(),

  setSetting: (key, value) => {
    if (!(key in DEFAULTS)) return;
    set({ [key]: value });
    persist(get());
    if (key === "themePreset" || key === "customColor" || key === "themeVariant")
      applyTheme(get());
    if (key === "reduceMotion") applyReduceMotion(value);
    if (key === "uiDensity") applyDensity(value);
    if (key === "fontScale") applyFontScale(value);
    if (key === "uiRadius") applyRadius(value);
    if (key === "filmGrain") applyFilmGrain(value);
  },

  reset: () => {
    set({ ...DEFAULTS });
    persist(DEFAULTS);
    applyTheme(DEFAULTS);
    applyReduceMotion(DEFAULTS.reduceMotion);
    applyDensity(DEFAULTS.uiDensity);
    applyFontScale(DEFAULTS.fontScale);
    applyRadius(DEFAULTS.uiRadius);
    applyFilmGrain(DEFAULTS.filmGrain);
  },
}));

// Appliqué au chargement du module, avant le premier rendu.
applyTheme(useSettingsStore.getState());
applyReduceMotion(useSettingsStore.getState().reduceMotion);
applyDensity(useSettingsStore.getState().uiDensity);
applyFontScale(useSettingsStore.getState().fontScale);
applyRadius(useSettingsStore.getState().uiRadius);
applyFilmGrain(useSettingsStore.getState().filmGrain);
