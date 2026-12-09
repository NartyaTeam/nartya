import { create } from "zustand";

const STORAGE_KEY = "nartya_marked_watch_time";
export const DEFAULT_MARKED_EPISODE_SECONDS = 24 * 60; // 24 min par défaut si durée inconnue

function loadMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveMap(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {}
}

function entryKey(slug, seasonId, episodeNumber) {
  return `${slug}::${String(seasonId)}::${String(episodeNumber)}`;
}

/**
 * Temps de visionnage (en secondes) crédité localement pour les épisodes marqués manuellement
 * comme vus (individuellement ou en masse), ajouté au total affiché sur le profil.
 */
export const useMarkedWatchTimeStore = create((set, get) => ({
  entries: loadMap(),

  addEpisodes: (slug, seasonId, items) => {
    if (!slug || !seasonId || !items?.length) return 0;
    const next = { ...get().entries };
    let added = 0;
    for (const item of items) {
      const num = typeof item === "object" ? item.episodeNumber : item;
      const rawDur = typeof item === "object" ? Number(item.durationSeconds) : 0;
      const secs = Number.isFinite(rawDur) && rawDur > 60 ? Math.round(rawDur) : DEFAULT_MARKED_EPISODE_SECONDS;
      const key = entryKey(slug, seasonId, num);
      if (!(key in next)) {
        next[key] = secs;
        added += secs;
      }
    }
    if (added > 0) {
      set({ entries: next });
      saveMap(next);
    }
    return added;
  },

  removeEpisode: (slug, seasonId, episodeNumber) => {
    if (!slug || !seasonId) return;
    const key = entryKey(slug, seasonId, episodeNumber);
    const current = get().entries;
    if (!(key in current)) return;
    const next = { ...current };
    delete next[key];
    set({ entries: next });
    saveMap(next);
  },

  removeSeason: (slug, seasonId) => {
    if (!slug || !seasonId) return;
    const prefix = `${slug}::${String(seasonId)}::`;
    const current = get().entries;
    let changed = false;
    const next = {};
    for (const [k, v] of Object.entries(current)) {
      if (k.startsWith(prefix)) {
        changed = true;
      } else {
        next[k] = v;
      }
    }
    if (changed) {
      set({ entries: next });
      saveMap(next);
    }
  },
}));
