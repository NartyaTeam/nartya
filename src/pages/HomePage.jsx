import { useEffect, useMemo, useRef, useState } from "react";
import { Fox } from "@/components/brand/NartyaMark";
import { getForYou, getHomeSections } from "@/api/animeApi";
import { getContinueWatching } from "@/api/progress";
import { useCachedResource } from "@/hooks/useCachedResource";
import { useAuthStore } from "@/stores/useAuthStore";
import { useListsStore } from "@/stores/useListsStore";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import HeroCarousel from "@/components/home/HeroCarousel";
import AnimeRow, { AnimeRowSkeleton } from "@/components/home/AnimeRow";
import TopTenRow from "@/components/home/TopTenRow";
import ContinueWatching from "@/components/home/ContinueWatching";
import ForYouRow from "@/components/home/ForYouRow";
import FavoriteGenresRows from "@/components/home/FavoriteGenresRows";
import CommunityPicksRow from "@/components/home/CommunityPicksRow";
import GenresRow from "@/components/home/GenresRow";
import CommunityBanner from "@/components/home/CommunityBanner";
import { platform } from "@/platform";

/**
 * Rangées sous la première vue : sur mobile, montées à l'approche de l'écran ; sur ordinateur,
 * montées l'une après l'autre juste après le premier affichage (ou plus tôt si elles approchent),
 * car les monter toutes d'un coup retardait l'accueil de plusieurs centaines de ms. Jamais
 * démontées : un montage au fil du scroll ferait scintiller les rangées.
 */
const DESKTOP_EAGER_SECTIONS = 2;
const DESKTOP_STAGGER_MS = 90;

function DeferredHomeSection({ children, height = 320, order = 0 }) {
  const anchorRef = useRef(null);
  const [mounted, setMounted] = useState(!platform.isMobile && order < DESKTOP_EAGER_SECTIONS);

  useEffect(() => {
    if (mounted) return;
    const node = anchorRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: platform.isMobile ? "600px 0px" : "900px 0px" }
    );
    observer.observe(node);
    // Ordinateur : le reste suit sans attendre le scroll, une rangée à la fois.
    const timer = platform.isMobile
      ? null
      : setTimeout(() => setMounted(true), 200 + (order - DESKTOP_EAGER_SECTIONS) * DESKTOP_STAGGER_MS);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [mounted, order]);

  return (
    <div
      ref={anchorRef}
      style={mounted ? undefined : { height }}
      aria-hidden={mounted ? undefined : "true"}
    >
      {mounted ? children : null}
    </div>
  );
}

export default function HomePage() {
  const session = useAuthStore((s) => s.session);
  const canPersonalize = !!session && !session.user?.is_anonymous;
  const ensureListsLoaded = useListsStore((s) => s.ensureLoaded);
  const listStatuses = useListsStore((s) => s.statuses);
  const favoriteItems = useFavoritesStore((s) => s.items);
  const favoriteGenres = useSettingsStore((s) => s.favoriteGenres);

  const [watchedSlugs, setWatchedSlugs] = useState([]);
  const [forYouItems, setForYouItems] = useState([]);

  useEffect(() => {
    if (canPersonalize) ensureListsLoaded();
  }, [canPersonalize, ensureListsLoaded]);

  // Charge l'historique de visionnage et les recommandations basées sur visionnages + terminés + à voir.
  useEffect(() => {
    if (!canPersonalize) {
      setWatchedSlugs([]);
      setForYouItems([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const recent = await getContinueWatching(30).catch(() => []);
      if (cancelled) return;
      const recentSlugs = recent.map((r) => r.slug).filter(Boolean);
      setWatchedSlugs(recentSlugs);

      const completedSlugs = [];
      const plannedSlugs = [];
      for (const [slug, status] of listStatuses.entries()) {
        if (status === "completed") completedSlugs.push(slug);
        else if (status === "planned") plannedSlugs.push(slug);
      }

      // Graines de goût : visionnages récents, terminés et à voir (mix équilibré).
      const seeds = Array.from(
        new Set([
          ...recentSlugs.slice(0, 5),
          ...completedSlugs.slice(0, 5),
          ...plannedSlugs.slice(0, 4),
        ])
      ).slice(0, 12);

      if (!seeds.length) return;
      const rec = await getForYou(seeds).catch(() => null);
      if (!cancelled && rec?.items?.length) {
        setForYouItems(rec.items);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [canPersonalize, listStatuses]);

  const { data, loading, error } = useCachedResource(
    "home:sections:v2",
    getHomeSections,
    6 * 60 * 60 * 1000,
    { persist: true, trustPersisted: true, persistentMaxAgeMs: 7 * 24 * 60 * 60 * 1000 }
  );

  // Ensemble complet de la bibliothèque (listes, favoris, visionnages) à exclure du Hero découverte.
  const librarySlugs = useMemo(() => {
    const set = new Set();
    for (const slug of listStatuses.keys()) set.add(slug);
    for (const fav of favoriteItems || []) {
      if (fav?.slug) set.add(fav.slug);
    }
    for (const slug of watchedSlugs) set.add(slug);
    return set;
  }, [listStatuses, favoriteItems, watchedSlugs]);

  // Sélectionne les animés mis en avant dans le Hero : hors bibliothèque et adaptés aux goûts.
  const personalizedHero = useMemo(() => {
    const rawHero = data?.hero || [];
    if (!rawHero.length && !forYouItems.length) return [];

    const preferredGenres = new Set(
      (favoriteGenres || []).map((g) => String(g).toLowerCase())
    );
    // Déduit aussi les genres dominants à partir des recommandations personnalisées.
    for (const item of forYouItems.slice(0, 12)) {
      for (const g of item.genres || []) {
        preferredGenres.add(String(g).toLowerCase());
      }
    }

    const forYouSlugs = new Set(forYouItems.map((it) => it.slug).filter(Boolean));
    const candidatesBySlug = new Map();

    const addCandidate = (item, priorityBoost = 0) => {
      if (!item?.slug) return;
      if (librarySlugs.has(item.slug)) return;
      const existing = candidatesBySlug.get(item.slug);
      if (existing) {
        // Garde le meilleur visuel (fanart/banner/clearLogo) si présent dans le hero d'origine.
        existing.item = {
          ...existing.item,
          fanart: existing.item.fanart || item.fanart,
          banner: existing.item.banner || item.banner,
          clearLogo: existing.item.clearLogo || item.clearLogo,
          description: existing.item.description || item.description,
        };
        existing.boost = Math.max(existing.boost, priorityBoost);
        return;
      }
      candidatesBySlug.set(item.slug, { item, boost: priorityBoost });
    };

    // 1. Recommandations personnalisées (basées sur visionnages, terminés et à voir).
    for (const item of forYouItems) {
      addCandidate({ ...item, heroLabel: "Découverte pour toi" }, 6);
    }
    // 2. Hero d'origine (hors bibliothèque).
    for (const item of rawHero) {
      addCandidate(item, forYouSlugs.has(item.slug) ? 7 : 3);
    }
    // 3. Complément depuis les rangées du catalogue si le hero filtré a peu d'éléments.
    for (const row of data?.rows || []) {
      if (row.variant === "manga" || row.variant === "episode") continue;
      for (const item of row.items || []) {
        if (item?.fanart || item?.banner || item?.cover) {
          addCandidate(item, 1);
        }
      }
    }

    const scored = [...candidatesBySlug.values()].map(({ item, boost }) => {
      let score = boost;
      for (const g of item.genres || []) {
        if (preferredGenres.has(String(g).toLowerCase())) score += 2;
      }
      if (item.fanart || item.banner) score += 2;
      if (item.clearLogo) score += 0.5;
      if (typeof item.score === "number") score += item.score / 10;
      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const picked = scored.slice(0, 8).map((entry) => entry.item);
    return picked.length ? picked : rawHero;
  }, [data, forYouItems, librarySlugs, favoriteGenres]);

  if (error && !data) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center">
        <div className="flex flex-col items-center">
          <Fox className="mb-5 h-20 w-20 text-primary opacity-90" />
          <p className="font-display text-2xl">Impossible de charger le catalogue</p>
          <p className="mt-2 text-sm text-muted">Vérifie que le service API est lancé puis réessaie.</p>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div>
        <div className="px-4 pt-[calc(var(--safe-top)+0.75rem)] md:h-[70vh] md:min-h-[500px] md:px-0 md:pt-0">
          <div className="h-[53svh] min-h-[29rem] max-h-[33rem] w-full rounded-2xl skeleton md:h-full md:min-h-0 md:max-h-none md:rounded-none" />
        </div>
        <div className="space-y-12 py-12">
          <ContinueWatching />
          <AnimeRowSkeleton />
          <AnimeRowSkeleton />
        </div>
      </div>
    );
  }

  // La variété vient des blocs intercalés.
  const isPlain = (row) =>
    !row.numbered && row.variant !== "episode" && row.variant !== "manga";

  const sections = [];
  let plainSeen = 0;
  for (const row of data.rows || []) {
    const isPlainGenre = isPlain(row);
    if (isPlainGenre) {
      plainSeen += 1;
      sections.push(
        <AnimeRow key={row.key} title={row.title} items={row.items} />
      );
      // Entre deux rangées de genre, jamais en fin de page.
      if (plainSeen === 6) sections.push(<CommunityBanner key="community" />);
    } else if (row.numbered) {
      // Tendances → Top 10.
      sections.push(
        <TopTenRow key={row.key} title={row.title} items={row.items} />
      );
    } else {
      sections.push(
        <AnimeRow
          key={row.key}
          title={row.title}
          items={row.items}
          variant={row.variant}
        />
      );
    }
  }
  // Trop peu de rangées pour intercaler : le bandeau ferme la liste.
  if (plainSeen < 6) sections.push(<CommunityBanner key="community" />);

  return (
    <div className="animate-fade-in pb-24">
      <HeroCarousel items={personalizedHero} />
      <div className="relative z-10 mt-1 space-y-8 md:mt-0 md:pt-6 md:space-y-12">
        <GenresRow />
        <ContinueWatching />
        <CommunityPicksRow />
        <DeferredHomeSection height={300} order={0}>
          <ForYouRow />
        </DeferredHomeSection>
        <FavoriteGenresRows />

        {sections.map((section, index) => {
          const height = section.key === "premium" || section.key === "community" ? 220 : 320;
          return (
            <DeferredHomeSection key={section.key} height={height} order={index + 1}>
              {section}
            </DeferredHomeSection>
          );
        })}
      </div>
    </div>
  );
}
