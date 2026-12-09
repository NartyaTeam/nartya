import { useEffect, useMemo, useRef, useState } from "react";
import AnimeRow from "./AnimeRow";
import { useAuthStore } from "@/stores/useAuthStore";
import { useListsStore } from "@/stores/useListsStore";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import { getContinueWatching } from "@/api/progress";
import { getForYou } from "@/api/animeApi";

// Gardée pour un affichage instantané au retour sur la Home.
let cachedRow = null;

/** Rien sans compte ni historique/listes. Exclut les animés déjà dans la bibliothèque. */
export default function ForYouRow() {
  const session = useAuthStore((s) => s.session);
  const canRecommend = !!session && !session.user?.is_anonymous;
  const listStatuses = useListsStore((s) => s.statuses);
  const ensureListsLoaded = useListsStore((s) => s.ensureLoaded);
  const favoriteItems = useFavoritesStore((s) => s.items);
  const [row, setRow] = useState(cachedRow);
  const [watchedSlugs, setWatchedSlugs] = useState([]);
  const reqId = useRef(0);

  useEffect(() => {
    if (canRecommend) ensureListsLoaded();
  }, [canRecommend, ensureListsLoaded]);

  useEffect(() => {
    if (!canRecommend) {
      cachedRow = null;
      setRow(null);
      setWatchedSlugs([]);
      return;
    }
    const id = ++reqId.current;
    (async () => {
      const recent = await getContinueWatching(16).catch(() => []);
      if (id !== reqId.current) return;
      const recentSlugs = recent.map((r) => r.slug).filter(Boolean);
      setWatchedSlugs(recentSlugs);

      const completed = [];
      const planned = [];
      for (const [slug, status] of listStatuses.entries()) {
        if (status === "completed") completed.push(slug);
        else if (status === "planned") planned.push(slug);
      }

      const seeds = Array.from(
        new Set([...recentSlugs.slice(0, 5), ...completed.slice(0, 5), ...planned.slice(0, 4)])
      ).slice(0, 12);
      if (!seeds.length) return;

      const data = await getForYou(seeds);
      if (id !== reqId.current) return;
      cachedRow = data;
      setRow(data);
    })();
  }, [canRecommend, listStatuses]);

  const filteredItems = useMemo(() => {
    if (!row?.items?.length) return [];
    const library = new Set([
      ...listStatuses.keys(),
      ...(favoriteItems || []).map((f) => f?.slug).filter(Boolean),
      ...watchedSlugs,
    ]);
    return row.items.filter((item) => item?.slug && !library.has(item.slug));
  }, [row, listStatuses, favoriteItems, watchedSlugs]);

  if (!filteredItems.length) return null;
  return <AnimeRow title={row.title} items={filteredItems} />;
}
