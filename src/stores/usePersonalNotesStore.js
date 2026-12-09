import { create } from "zustand";

const STORAGE_KEY = "nartya_personal_notes";

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function persistNotes(notesBySlug) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notesBySlug));
  } catch {}
}

/**
 * Notes personnelles privées par œuvre (anime / manga / webtoon), stockées localement.
 * Chaque entrée : { text, createdAt, updatedAt, title, mediaType }.
 */
export const usePersonalNotesStore = create((set, get) => ({
  notesBySlug: loadNotes(),

  saveNote: (slug, text, meta = {}) => {
    if (!slug) return;
    const trimmed = (text || "").trim();
    const current = get().notesBySlug;
    if (!trimmed) {
      if (!(slug in current)) return;
      const next = { ...current };
      delete next[slug];
      set({ notesBySlug: next });
      persistNotes(next);
      return;
    }
    const existing = current[slug];
    const now = new Date().toISOString();
    const next = {
      ...current,
      [slug]: {
        text: trimmed,
        createdAt: existing?.createdAt || now,
        updatedAt: now,
        title: meta.title || existing?.title || slug,
        mediaType: meta.mediaType || existing?.mediaType || "anime",
      },
    };
    set({ notesBySlug: next });
    persistNotes(next);
  },

  deleteNote: (slug) => {
    if (!slug) return;
    const current = get().notesBySlug;
    if (!(slug in current)) return;
    const next = { ...current };
    delete next[slug];
    set({ notesBySlug: next });
    persistNotes(next);
  },
}));
