/**
 * Surcharge sur `:root` les variables de `src/styles/theme.css` : seul l'accent et ses dérivées
 * changent pour les présets ; les variantes globales recolorent toute l'interface.
 */

// Encre sur teinte claire, blanc sur teinte sombre.
const FG_INK = "32 28 35";
const FG_LIGHT = "250 250 250";

/** Luminance relative WCAG : on garde le texte au meilleur contraste (encre sur corail, blanc sur teinte sombre). */
function luminance(triplet) {
  const [r, g, b] = triplet.split(" ").map((v) => {
    const c = Number(v) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function foregroundFor(triplet) {
  const l = luminance(triplet);
  const contrastInk = (l + 0.05) / (luminance(FG_INK) + 0.05);
  const contrastLight = (luminance(FG_LIGHT) + 0.05) / (l + 0.05);
  return contrastInk >= contrastLight ? FG_INK : FG_LIGHT;
}

/** Triplets "R G B". */
export const THEME_PRESETS = {
  vermillon: { label: "Renard", primary: "255 113 62", accent: "232 176 72", sakura: "255 150 130" },
  sakura: { label: "Sakura", primary: "244 100 140", accent: "232 176 72", sakura: "255 175 189" },
  azur: { label: "Azur", primary: "56 189 248", accent: "125 211 252", sakura: "147 197 253" },
  emeraude: { label: "Émeraude", primary: "52 211 153", accent: "110 231 183", sakura: "167 243 208" },
  amethyste: { label: "Améthyste", primary: "168 85 247", accent: "216 180 254", sakura: "232 121 249" },
  ambre: { label: "Or impérial", primary: "245 158 11", accent: "252 211 77", sakura: "253 186 116" },
};

export const DEFAULT_PRESET = "vermillon";
export const DEFAULT_CUSTOM_COLOR = "#FF713E";

/** Variantes d'apparence globale : classe CSS sur :root → nouveau jeu de variables. */
export const THEME_VARIANTS = {
  standard: {
    label: "Standard",
    description: "Encre Kitsune",
    className: "",
    previewBg: "23 21 26",
    previewSurface: "32 30 36",
    previewPrimary: "255 113 62",
  },
  nuit: {
    label: "Nuit profonde",
    description: "Bleu nocturne",
    className: "theme-nuit",
    previewBg: "14 12 20",
    previewSurface: "24 22 32",
    previewPrimary: "112 148 255",
  },
  crepuscule: {
    label: "Crépuscule",
    description: "Orangé chaleureux",
    className: "theme-crepuscule",
    previewBg: "27 22 18",
    previewSurface: "40 32 26",
    previewPrimary: "255 138 90",
  },
  foret: {
    label: "Forêt nocturne",
    description: "Vert sapin profond",
    className: "theme-foret",
    previewBg: "13 20 18",
    previewSurface: "22 33 29",
    previewPrimary: "52 211 153",
  },
  oled: {
    label: "Obsidienne",
    description: "Noir pur OLED",
    className: "theme-oled",
    previewBg: "5 5 7",
    previewSurface: "16 16 21",
    previewPrimary: "255 113 62",
  },
};

export const DEFAULT_VARIANT = "standard";

function hexToTriplet(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

export function tripletToCss(triplet) {
  return `rgb(${(triplet || "").split(" ").join(",")})`;
}

/** Applique le preset d'accent et la variante globale sur :root. */
export function applyTheme({ themePreset, customColor, themeVariant } = {}) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;

  // Variante globale : on retire toutes les classes de variant, puis on ajoute la choisie.
  const variant = THEME_VARIANTS[themeVariant] || THEME_VARIANTS[DEFAULT_VARIANT];
  Object.values(THEME_VARIANTS).forEach((v) => {
    if (v.className) root.classList.remove(v.className);
  });
  if (variant.className) root.classList.add(variant.className);

  // Si une variante globale est active avec le preset par défaut, on laisse ses variables CSS
  // définir la palette complète (y compris --primary, --accent, --sakura). Un preset explicite
  // surcharge toujours la teinte d'accent.
  const useVariantAccent = Boolean(variant.className) && (!themePreset || themePreset === DEFAULT_PRESET);
  if (useVariantAccent) {
    root.style.removeProperty("--primary");
    root.style.removeProperty("--primary-fg");
    root.style.removeProperty("--accent");
    root.style.removeProperty("--sakura");
    return;
  }

  let palette = THEME_PRESETS[themePreset] || THEME_PRESETS[DEFAULT_PRESET];
  if (themePreset === "custom") {
    palette = {
      ...THEME_PRESETS[DEFAULT_PRESET],
      primary: hexToTriplet(customColor) || THEME_PRESETS[DEFAULT_PRESET].primary,
    };
  }

  root.style.setProperty("--primary", palette.primary);
  root.style.setProperty("--primary-fg", foregroundFor(palette.primary));
  root.style.setProperty("--accent", palette.accent);
  root.style.setProperty("--sakura", palette.sakura);
}

/** La classe `reduce-motion` coupe le grain et les animations. */
export function applyReduceMotion(on) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("reduce-motion", !!on);
}

/** La classe `density-compact` réduit les espacements de l'interface. */
export function applyDensity(density) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("density-compact", density === "compact");
}

/** Échelle de police globale : "sm" | "md" | "lg". */
export function applyFontScale(scale) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("font-scale-sm", "font-scale-lg");
  if (scale === "sm") root.classList.add("font-scale-sm");
  else if (scale === "lg") root.classList.add("font-scale-lg");
}

/** Style d'arrondi des cartes et boutons : "sharp" | "default" | "rounded". */
export function applyRadius(radius) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("radius-sharp", "radius-rounded");
  if (radius === "sharp") root.classList.add("radius-sharp");
  else if (radius === "rounded") root.classList.add("radius-rounded");
}

/** Active ou masque le grain de pellicule indépendamment du mode performance. */
export function applyFilmGrain(on) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("no-grain", on === false);
}
