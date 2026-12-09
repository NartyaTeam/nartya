import { useEffect, useRef, useState } from "react";
import { toast } from "@/lib/toast";
import {
  getAnimeProgressMap,
  markEpisodeWatched,
  markEpisodesWatched,
  unmarkEpisodeWatched,
  unmarkSeasonWatched,
} from "@/api/progress";
import {
  DEFAULT_MARKED_EPISODE_SECONDS,
  useMarkedWatchTimeStore,
} from "@/stores/useMarkedWatchTimeStore";
import { GUEST_FEATURE_MSG } from "@/lib/guest";

function episodeDurationSeconds(ep) {
  const raw = Number(ep?.durationSeconds || ep?.duration || 0);
  if (Number.isFinite(raw) && raw > 60) {
    // Certains champs API sont en minutes (ex. 24), d'autres en secondes (ex. 1440).
    return raw < 180 ? Math.round(raw * 60) : Math.round(raw);
  }
  return DEFAULT_MARKED_EPISODE_SECONDS;
}

function formatAddedDuration(seconds) {
  const mins = Math.round(seconds / 60);
  if (mins >= 60) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `+${h} h ${String(m).padStart(2, "0")}` : `+${h} h`;
  }
  return `+${mins} min`;
}

/** `progressMap` est indexée par `${seasonId}:${n°}`. */
export function useSeasonWatched({
  slug,
  session,
  isGuest,
  selectedSeason,
  selectedLanguage,
  animeTitle,
  animeImage,
  displayEpisodes,
  watchableEpisodes,
}) {
  const [progressMap, setProgressMap] = useState({});
  const [bulkBusy, setBulkBusy] = useState(false);
  // Ancre du Maj-clic de plage.
  const lastToggledRef = useRef(null);

  // Sur l'identifiant et pas l'objet session, que chaque renouvellement de jeton remplace.
  const userId = session?.user?.id ?? null;
  useEffect(() => {
    if (!userId || !slug) return setProgressMap({});
    let alive = true;
    getAnimeProgressMap(slug)
      .then((map) => alive && setProgressMap(map))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [userId, slug]);

  // Maj+clic applique le même état à toute la plage depuis l'ancre (en lot pour éviter les ratés).
  const toggleWatched = async (clickedIndex, shiftKey) => {
    const uid = session?.user?.id;
    if (!uid || isGuest || !selectedSeason) {
      if (!uid) toast.info("Connecte-toi pour suivre tes épisodes");
      else if (isGuest) toast.info(GUEST_FEATURE_MSG);
      return;
    }
    const seasonId = selectedSeason.id;
    const clicked = displayEpisodes[clickedIndex];
    if (!clicked || clicked.__isUpcomingUnavailable) return;
    const clickedNum = clicked.episode || clicked.number;
    const target = !progressMap[`${seasonId}:${clickedNum}`]?.completed;

    let indices = [clickedIndex];
    if (shiftKey && lastToggledRef.current != null) {
      const [a, b] = [lastToggledRef.current, clickedIndex].sort((x, y) => x - y);
      indices = Array.from({ length: b - a + 1 }, (_, i) => a + i);
    }
    lastToggledRef.current = clickedIndex;

    const prevMap = progressMap;
    const nextMap = { ...progressMap };
    const toMark = [];
    const toUnmark = [];
    const durationsByNum = {};

    for (const i of indices) {
      const ep = displayEpisodes[i];
      if (!ep || ep.__isUpcomingUnavailable) continue;
      const num = ep.episode || ep.number;
      const key = `${seasonId}:${num}`;
      const dur = episodeDurationSeconds(ep);
      durationsByNum[num] = dur;
      if (target) {
        if (!nextMap[key]?.completed) {
          nextMap[key] = { progressPercent: 100, completed: true };
          toMark.push({ episodeNumber: num, durationSeconds: dur });
        }
      } else if (nextMap[key]) {
        delete nextMap[key];
        toUnmark.push(num);
      }
    }

    setProgressMap(nextMap);

    if (target && toMark.length) {
      const ok =
        toMark.length === 1
          ? await markEpisodeWatched({
              slug,
              seasonId,
              episodeNumber: toMark[0].episodeNumber,
              durationSeconds: toMark[0].durationSeconds,
              language: selectedLanguage,
              title: animeTitle,
              cover: animeImage,
              userId: uid,
            })
          : await markEpisodesWatched({
              slug,
              seasonId,
              episodeNumbers: toMark.map((it) => it.episodeNumber),
              durationsByNum,
              language: selectedLanguage,
              title: animeTitle,
              cover: animeImage,
              userId: uid,
            });
      if (!ok) {
        setProgressMap(prevMap);
        toast.error("Impossible d'enregistrer ces épisodes comme vus.");
        return;
      }
      useMarkedWatchTimeStore.getState().addEpisodes(slug, seasonId, toMark);
    } else if (!target && toUnmark.length) {
      const results = await Promise.all(
        toUnmark.map((num) => unmarkEpisodeWatched({ slug, seasonId, episodeNumber: num }))
      );
      if (results.some((ok) => !ok)) {
        setProgressMap(prevMap);
        toast.error("Impossible de retirer certains épisodes.");
        return;
      }
      const store = useMarkedWatchTimeStore.getState();
      toUnmark.forEach((num) => store.removeEpisode(slug, seasonId, num));
    }
  };

  // Null avec un toast sans session.
  const requireWatchAuth = () => {
    const uid = session?.user?.id;
    if (!uid) toast.info("Connecte-toi pour suivre tes épisodes");
    else if (isGuest) toast.info(GUEST_FEATURE_MSG);
    else if (selectedSeason) return uid;
    return null;
  };

  // Jusqu'à `uptoNum` inclus, dédupliqué et découpé en lots sûrs.
  const markWatchedUpTo = async (uptoNum) => {
    if (bulkBusy) return;
    const uid = requireWatchAuth();
    if (!uid) return;
    const seasonId = selectedSeason.id;
    const prevMap = progressMap;
    const nextMap = { ...progressMap };
    const itemsToAdd = [];
    const durationsByNum = {};
    const seen = new Set();

    for (const ep of watchableEpisodes) {
      const num = Number(ep.episode || ep.number);
      if (!Number.isFinite(num) || num > uptoNum || seen.has(num)) continue;
      seen.add(num);
      const key = `${seasonId}:${num}`;
      if (nextMap[key]?.completed) continue;
      const dur = episodeDurationSeconds(ep);
      nextMap[key] = { progressPercent: 100, completed: true };
      itemsToAdd.push({ episodeNumber: num, durationSeconds: dur });
      durationsByNum[num] = dur;
    }

    if (!itemsToAdd.length) {
      toast.info("Ces épisodes sont déjà marqués comme vus.");
      return;
    }

    lastToggledRef.current = null;
    setBulkBusy(true);
    setProgressMap(nextMap);
    try {
      const ok = await markEpisodesWatched({
        slug,
        seasonId,
        episodeNumbers: itemsToAdd.map((it) => it.episodeNumber),
        durationsByNum,
        language: selectedLanguage,
        title: animeTitle,
        cover: animeImage,
        userId: uid,
      });
      if (!ok) {
        setProgressMap(prevMap);
        toast.error("Erreur lors du marquage en masse. Réessaie dans un instant.");
        return;
      }
      const addedSeconds = useMarkedWatchTimeStore
        .getState()
        .addEpisodes(slug, seasonId, itemsToAdd);
      const timeSuffix = addedSeconds > 0 ? ` (${formatAddedDuration(addedSeconds)} de visionnage)` : "";
      toast.success(`${itemsToAdd.length} épisode(s) marqué(s) comme vu(s)${timeSuffix}.`);
    } finally {
      setBulkBusy(false);
    }
  };

  // La progression partielle est conservée.
  const unmarkSeason = async () => {
    if (bulkBusy) return;
    const uid = requireWatchAuth();
    if (!uid) return;
    const seasonId = selectedSeason.id;
    const prevMap = progressMap;
    const nextMap = { ...progressMap };
    for (const ep of watchableEpisodes) {
      const key = `${seasonId}:${ep.episode || ep.number}`;
      if (nextMap[key]?.completed) delete nextMap[key];
    }
    lastToggledRef.current = null;
    setBulkBusy(true);
    setProgressMap(nextMap);
    try {
      const ok = await unmarkSeasonWatched({ slug, seasonId });
      if (!ok) {
        setProgressMap(prevMap);
        toast.error("Impossible de retirer les épisodes de cette saison.");
        return;
      }
      useMarkedWatchTimeStore.getState().removeSeason(slug, seasonId);
      toast.success("Épisodes retirés du suivi.");
    } finally {
      setBulkBusy(false);
    }
  };

  return { progressMap, bulkBusy, toggleWatched, markWatchedUpTo, unmarkSeason };
}
