import { create } from "zustand";

const STORAGE_KEY = "nartya_local_profile_style_v1";

export const FREE_AVATAR_BORDERS = [
  {
    id: "none",
    label: "Aucune",
    className: "",
    preview: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
  },
  {
    id: "kitsune",
    label: "Corail Kitsune",
    className: "nartya-ring-kitsune",
    preview: "linear-gradient(135deg, #ff713e, #f59e0b, #f43f5e)",
  },
  {
    id: "aurora",
    label: "Aurore boréale",
    className: "nartya-ring-aurora",
    preview: "linear-gradient(135deg, #34d399, #38bdf8, #a855f7)",
  },
  {
    id: "cyber",
    label: "Néon Violet",
    className: "nartya-ring-cyber",
    preview: "linear-gradient(135deg, #8b5cf6, #38bdf8, #ec4899)",
  },
  {
    id: "emerald",
    label: "Émeraude",
    className: "nartya-ring-emerald",
    preview: "linear-gradient(135deg, #10b981, #2dd4bf, #6ee7b7)",
  },
  {
    id: "gold",
    label: "Or impérial",
    className: "nartya-ring-gold",
    preview: "linear-gradient(135deg, #f59e0b, #fde047, #d97706)",
  },
  {
    id: "frost",
    label: "Givre lunaire",
    className: "nartya-ring-frost",
    preview: "linear-gradient(135deg, #e0f2fe, #7dd3fc, #818cf8)",
  },
];

export const FREE_BANNER_AURAS = [
  {
    id: "none",
    label: "Aucune",
    desc: "Bannière sobre",
    className: "",
    preview: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08), rgba(15,14,20,0.9))",
  },
  {
    id: "aurora",
    label: "Aurore",
    desc: "Voile cyan et émeraude",
    className: "nartya-aura-aurora",
    preview: "linear-gradient(135deg, rgba(52,211,153,0.45), rgba(56,189,248,0.35), rgba(168,85,247,0.4))",
  },
  {
    id: "starlight",
    label: "Nuit étoilée",
    desc: "Éclats lumineux subtils",
    className: "nartya-aura-starlight",
    preview: "radial-gradient(circle at 30% 35%, rgba(129,140,248,0.55), rgba(14,12,24,0.95))",
  },
  {
    id: "ember",
    label: "Braises",
    desc: "Lueur chaude corail et ambre",
    className: "nartya-aura-ember",
    preview: "linear-gradient(135deg, rgba(255,113,62,0.5), rgba(245,158,11,0.35), rgba(24,16,14,0.9))",
  },
  {
    id: "grid",
    label: "Trame cyber",
    desc: "Grille lumineuse discrète",
    className: "nartya-aura-grid",
    preview: "linear-gradient(135deg, rgba(139,92,246,0.45), rgba(56,189,248,0.35), rgba(15,12,24,0.95))",
  },
  {
    id: "mist",
    label: "Brume sakura",
    desc: "Halo rosé doux",
    className: "nartya-aura-mist",
    preview: "linear-gradient(135deg, rgba(244,100,140,0.48), rgba(255,175,189,0.28), rgba(24,14,22,0.9))",
  },
];

const DEFAULTS = {
  avatarBorder: "none",
  bannerAura: "none",
  freeEmblem: null,
};

function loadStyle() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch {
    return { ...DEFAULTS };
  }
}

function saveStyle(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        avatarBorder: state.avatarBorder,
        bannerAura: state.bannerAura,
        freeEmblem: state.freeEmblem,
      })
    );
  } catch {}
}

/**
 * Personnalisation visuelle locale 100 % gratuite (bordures CSS originales, auras de bannière
 * et emblème Kanji local), entièrement distincte des cosmétiques abonnés Nartya+ / Ultimate.
 */
export const useLocalProfileStyleStore = create((set, get) => ({
  ...loadStyle(),

  setStyle: (patch) => {
    set(patch);
    saveStyle(get());
  },

  resetStyle: () => {
    set({ ...DEFAULTS });
    saveStyle(DEFAULTS);
  },
}));
