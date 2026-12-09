import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowDown, Search, Loader2, X, Languages } from "lucide-react";
import { ExternalWatch } from "@/components/AnimePage/ExternalWatch";
import { getSeasonEpisodes } from "@/api/animeApi";
import {
  hasPlayableSources,
  sourceSelectOptions,
  sortSourcesForDisplay,
} from "@/utils/videoSourceUtils";
import { prewarmEpisodeSource, episodesCacheKey, EPISODES_CACHE_OPTIONS } from "@/utils/episodeVideoUtils";
import { downloadsAvailable, downloadId } from "@/api/downloads";
import { useCachedResource } from "@/hooks/useCachedResource";
import { useAuthStore } from "@/stores/useAuthStore";
import { useDownloadsStore } from "@/stores/useDownloadsStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { sortSeasonsForDisplay } from "@/utils/seasonSort";
import { Select } from "@/components/ui/Select";
import { Flag, getLanguageLabel } from "@/components/ui/Flag";
import { EpisodeCard } from "./EpisodeCard";
import { SeasonWatchedMenu } from "./SeasonWatchedMenu";
import { SeasonActionsMenu } from "./SeasonActionsMenu";
import { SeasonsMobileToolbar, SeasonDownloadButton, MobileSelectionBar } from "./SeasonsControls";
import { platform } from "@/platform";
import { useSeasonWatched } from "@/hooks/useSeasonWatched";
import { useSeasonDownloads } from "@/hooks/useSeasonDownloads";

const CONTROL_H = "h-10";
const MOBILE_EPISODE_BATCH = 30;
const DOWNLOAD_QUALITY_OPTIONS = [
  { value: "max", label: "Max" },
  { value: "1080", label: "1080p" },
  { value: "720", label: "720p" },
  { value: "480", label: "480p" },
];

function formatSeasonDate(raw) {
  if (!raw) return null;
  if (typeof raw === "number") return String(raw);
  const str = String(raw).trim();
  if (!str) return null;
  if (/^\d{4}$/.test(str)) return str;
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return str;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function extractSeasonReleaseDate(epData, selectedSeason) {
  const direct =
    epData?.seasonReleaseDate ||
    epData?.releaseDate ||
    epData?.startDate ||
    epData?.aired ||
    epData?.seasonYear ||
    selectedSeason?.releaseDate ||
    selectedSeason?.startDate ||
    selectedSeason?.year;
  if (direct) return formatSeasonDate(direct);

  const eps = epData?.episodes || [];
  let earliest = null;
  for (const ep of eps) {
    const d = ep?.airDate || ep?.aired || ep?.releaseDate || ep?.date;
    if (!d) continue;
    const t = new Date(d).getTime();
    if (!Number.isNaN(t) && (earliest === null || t < earliest.t)) {
      earliest = { t, raw: d };
    }
  }
  if (earliest) return formatSeasonDate(earliest.raw);

  const nameYear = (selectedSeason?.name || "").match(/\b(19|20)\d{2}\b/)?.[0];
  return nameYear || null;
}

export function SeasonsSection({
  slug,
  animeImage,
  animeTitle,
  seasons = [],
  externalWatch = [],
  defaultLanguage = "vostfr",
  countryOfOrigin,
  liteMode = false,
  onReport,
  onSeasonMeta,
}) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const session = useAuthStore((s) => s.session);
  const isGuest = !!session?.user?.is_anonymous;
  const orderedSeasons = useMemo(() => sortSeasonsForDisplay(seasons), [seasons]);

  const canDownload = downloadsAvailable() && !isGuest;
  const cancelDownloadAction = useDownloadsStore((s) => s.cancel);
  const removeDownloadAction = useDownloadsStore((s) => s.remove);

  // ?season=, sinon la première : le retour depuis le lecteur restaure la saison consultée.
  const [selectedSeason, setSelectedSeason] = useState(() => {
    const fromUrl = searchParams.get("season");
    return (
      (fromUrl && orderedSeasons.find((s) => String(s.id) === fromUrl)) ||
      orderedSeasons[0] ||
      null
    );
  });
  const [selectedLanguage, setSelectedLanguage] = useState(() => searchParams.get("lang") || defaultLanguage);
  const [selectedSource, setSelectedSource] = useState(() => searchParams.get("src") || "auto");
  // Masqué par défaut ; la bascule automatique reste active sans lui.
  const advancedPlayerControls = useSettingsStore((s) => s.advancedPlayerControls);
  const downloadQuality = useSettingsStore((s) => s.downloadQuality);
  const spoilerMode = useSettingsStore((s) => s.spoilerMode);
  const setSetting = useSettingsStore((s) => s.setSetting);
  const toggleSpoilerMode = () => setSetting("spoilerMode", !spoilerMode);
  const [search, setSearch] = useState("");
  const [reversed, setReversed] = useState(false);
  const [visibleEpisodeCount, setVisibleEpisodeCount] = useState(MOBILE_EPISODE_BATCH);
  const loadMoreRef = useRef(null);
  const episodesBottomRef = useRef(null);
  // Mobile. `selectedNums` porte des numéros d'épisode, stables d'une langue à l'autre.
  const [selectMode, setSelectMode] = useState(false);
  const [selectedNums, setSelectedNums] = useState(() => new Set());

  useEffect(() => {
    if (!selectedSeason && orderedSeasons.length) setSelectedSeason(orderedSeasons[0]);
  }, [orderedSeasons, selectedSeason]);

  // Reflété dans l'URL (replace).
  const selectSeason = (season) => {
    if (!season) return;
    setSelectedSeason(season);
    setSearch("");
    const next = new URLSearchParams(searchParams);
    next.set("season", String(season.id));
    setSearchParams(next, { replace: true });
  };

  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
    const next = new URLSearchParams(searchParams);
    next.set("lang", lang);
    setSearchParams(next, { replace: true });
  };

  // « auto », valeur par défaut, est omise de l'URL.
  const selectSource = (src) => {
    setSelectedSource(src);
    const next = new URLSearchParams(searchParams);
    if (src && src !== "auto") next.set("src", src);
    else next.delete("src");
    setSearchParams(next, { replace: true });
  };

  const { data: epData, loading } = useCachedResource(
    // Partagée avec le lecteur, qui réutilise cette liste.
    selectedSeason ? episodesCacheKey(slug, selectedSeason.id, liteMode) : null,
    () => getSeasonEpisodes(slug, selectedSeason.id, { lite: liteMode }),
    5 * 60 * 1000,
    EPISODES_CACHE_OPTIONS
  );
  const episodes = useMemo(() => epData?.episodes || [], [epData]);
  const nextEpisode = epData?.nextEpisode || null;

  // `null` : le parent garde l'artwork et le synopsis de la fiche. Rien n'est émis pendant
  // qu'une saison charge, sinon l'affichage repasserait par la fiche de base.
  useEffect(() => {
    if (!epData && loading) return;
    onSeasonMeta?.(
      epData
        ? {
            cover: epData.seasonCover || null,
            banner: epData.seasonBanner || null,
            description: epData.seasonDescription || null,
            releaseDate: extractSeasonReleaseDate(epData, selectedSeason),
            seasonName: selectedSeason?.name || null,
          }
        : null
    );
  }, [epData, loading, onSeasonMeta, selectedSeason]);

  const availableLanguages = useMemo(() => {
    const set = new Set();
    episodes.forEach((ep) => {
      if (!ep.lecteurs) return;
      Object.keys(ep.lecteurs).forEach((lang) => {
        if (hasPlayableSources(ep.lecteurs[lang])) set.add(lang);
      });
    });
    return Array.from(set);
  }, [episodes]);

  useEffect(() => {
    if (!availableLanguages.length) return;
    if (!availableLanguages.includes(selectedLanguage)) {
      // Langue par défaut absente : variante numérotée (« vf » → « vf1 »).
      const base = (defaultLanguage || "").toLowerCase();
      const variant = availableLanguages.find((l) => l.toLowerCase().replace(/\d+$/, "") === base);
      setSelectedLanguage(
        availableLanguages.includes(defaultLanguage)
          ? defaultLanguage
          : variant || availableLanguages[0]
      );
    }
  }, [availableLanguages, selectedLanguage, defaultLanguage]);

  const filteredEpisodes = useMemo(() => {
    return episodes.filter((ep) => {
      const langSrc = ep.lecteurs?.[selectedLanguage];
      if (!langSrc) return false;
      if (!hasPlayableSources(langSrc)) return false;
      if (!search.trim()) return true;
      const term = search.trim().toLowerCase();
      const num = String(ep.episode ?? ep.number ?? "");
      return num === term || (ep.title || "").toLowerCase().includes(term);
    });
  }, [episodes, selectedLanguage, search]);

  const displayEpisodes = useMemo(() => {
    const base = [...filteredEpisodes];
    // `nextEpisode` vaut pour toute la saison : ajouté seulement s'il suit le dernier épisode
    // disponible dans la langue courante.
    const lastAvailable = base.reduce(
      (max, ep) => Math.max(max, Number(ep.episode || ep.number) || 0),
      0
    );
    const upcomingNumber = Number(nextEpisode?.episode || nextEpisode?.number) || 0;
    if (nextEpisode && !search.trim() && upcomingNumber === lastAvailable + 1) {
      base.push(nextEpisode);
    }
    return reversed ? [...base].reverse() : base;
  }, [filteredEpisodes, nextEpisode, reversed, search]);

  // ?focus= : une seule fois, puis la surbrillance s'éteint.
  const [focusEpisode, setFocusEpisode] = useState(() => Number(searchParams.get("focus")) || null);
  useEffect(() => {
    if (!focusEpisode) return undefined;
    const index = displayEpisodes.findIndex((ep) => Number(ep.episode || ep.number) === focusEpisode);
    if (index < 0) return undefined;
    // Mobile : la liste est rendue par lots, l'épisode visé doit exister dans le DOM.
    setVisibleEpisodeCount((count) => Math.max(count, index + 1));
    const timer = setTimeout(() => setFocusEpisode(null), 4000);
    return () => clearTimeout(timer);
  }, [focusEpisode, displayEpisodes]);

  const visibleEpisodes = platform.isMobile
    ? displayEpisodes.slice(0, visibleEpisodeCount)
    : displayEpisodes;

  const firstBatchReset = useRef(true);
  useEffect(() => {
    // Ne pas écraser le lot déjà élargi pour l'épisode mis en évidence.
    if (firstBatchReset.current) {
      firstBatchReset.current = false;
      return;
    }
    setVisibleEpisodeCount(MOBILE_EPISODE_BATCH);
  }, [selectedSeason?.id, selectedLanguage, search, reversed]);

  // La sélection ne survit pas à un changement de saison ou de langue.
  useEffect(() => {
    setSelectMode(false);
    setSelectedNums(new Set());
  }, [selectedSeason?.id, selectedLanguage]);

  const toggleSelectMode = () => {
    setSelectMode((v) => !v);
    setSelectedNums(new Set());
  };

  const toggleEpisodeSelected = (num) => {
    setSelectedNums((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  };

  useEffect(() => {
    if (!platform.isMobile || visibleEpisodeCount >= displayEpisodes.length) return;
    const node = loadMoreRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleEpisodeCount((count) =>
            Math.min(count + MOBILE_EPISODE_BATCH, displayEpisodes.length)
          );
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [displayEpisodes.length, visibleEpisodeCount]);

  // Hors « à venir ».
  const watchableEpisodes = useMemo(
    () =>
      episodes.filter((ep) => {
        if (ep.__isUpcomingUnavailable) return false;
        const langSrc = ep.lecteurs?.[selectedLanguage];
        return hasPlayableSources(langSrc);
      }),
    [episodes, selectedLanguage]
  );
  const episodeCount = watchableEpisodes.length;
  const { progressMap, bulkBusy, toggleWatched, markWatchedUpTo, unmarkSeason } = useSeasonWatched({
    slug,
    session,
    isGuest,
    selectedSeason,
    selectedLanguage,
    animeTitle,
    animeImage,
    displayEpisodes,
    watchableEpisodes,
  });
  const lastEpisode = useMemo(
    () => watchableEpisodes.reduce((m, ep) => Math.max(m, Number(ep.episode || ep.number) || 0), 0),
    [watchableEpisodes]
  );
  const watchedCount = useMemo(
    () =>
      watchableEpisodes.reduce(
        (n, ep) => n + (progressMap[`${selectedSeason?.id}:${ep.episode || ep.number}`]?.completed ? 1 : 0),
        0
      ),
    [watchableEpisodes, progressMap, selectedSeason]
  );

  const availableSources = useMemo(() => {
    const first = filteredEpisodes.find((ep) => ep.lecteurs?.[selectedLanguage]);
    if (!first) return [];
    return sortSourcesForDisplay(first.lecteurs[selectedLanguage]);
  }, [filteredEpisodes, selectedLanguage]);

  // Une source venue de l'URL peut manquer dans la langue courante.
  useEffect(() => {
    if (selectedSource === "auto" || !availableSources.length) return;
    if (!availableSources.some((s) => s.key === selectedSource)) selectSource("auto");
  }, [availableSources, selectedSource]); // eslint-disable-line react-hooks/exhaustive-deps

  // `descriptionLang` vient de l'API ; les titres, souvent en rōmaji, ne comptent pas. Une
  // traduction automatique compte comme du français.
  const frNotice = useMemo(() => {
    const avecTexte = displayEpisodes.filter((ep) => ep?.descriptionLang);
    if (!avecTexte.length) return null;
    const enAnglais = avecTexte.filter((ep) => ep.descriptionLang === "en").length;
    if (!enAnglais) return null;
    return enAnglais === avecTexte.length
      ? "Aucun synopsis n’est disponible en français pour cette saison — les textes s’affichent en anglais en attendant."
      : "Certains épisodes n’ont pas encore de synopsis en français — ceux-là s’affichent en anglais en attendant.";
  }, [displayEpisodes]);

  const playEpisode = (ep) => {
    const num = ep.episode || ep.number;
    const params = new URLSearchParams({
      season: selectedSeason.id,
      ep: String(num),
      lang: selectedLanguage,
      src: selectedSource,
    });
    navigate(`/watch/${slug}?${params.toString()}`);
  };

  const {
    downloadsById,
    resolving,
    seasonDl,
    handleDownload,
    downloadableEpisodes,
    allDownloadableSelected,
    seasonQueuedCount,
    downloadSeason,
    downloadSelectedEpisodes,
    cancelSeasonDownload,
  } = useSeasonDownloads({
    slug,
    selectedSeason,
    selectedLanguage,
    selectedSource,
    animeTitle,
    animeImage,
    canDownload,
    filteredEpisodes,
    selectedNums,
    clearSelection: () => {
      setSelectMode(false);
      setSelectedNums(new Set());
    },
  });

  // Pas de saison, mais un diffuseur officiel.
  if (!seasons.length && externalWatch.length) {
    return <ExternalWatch animeTitle={animeTitle} destinations={externalWatch} />;
  }

  if (!seasons.length) {
    return <p className="px-8 py-10 text-center text-muted">Aucune saison disponible pour cet anime.</p>;
  }

  return (
    <section className="px-4 pb-6 pt-0 md:px-8 md:py-8">
      {frNotice && (
        <p className="-mt-2 mb-3 flex items-start gap-2 text-xs leading-relaxed text-muted/70 md:-mt-5">
          <Languages size={13} className="mt-px shrink-0" />
          {frNotice}
        </p>
      )}

      <SeasonsMobileToolbar
        seasons={orderedSeasons}
        selectedSeason={selectedSeason}
        selectedLanguage={selectedLanguage}
        availableLanguages={availableLanguages}
        countryOfOrigin={countryOfOrigin}
        availableSources={availableSources}
        selectedSource={selectedSource}
        advancedPlayerControls={advancedPlayerControls}
        canDownload={canDownload}
        selectMode={selectMode}
        spoilerMode={spoilerMode}
        reversed={reversed}
        search={search}
        onSearchChange={setSearch}
        onToggleSelectMode={toggleSelectMode}
        onToggleSpoilerMode={toggleSpoilerMode}
        onToggleReversed={() => setReversed((value) => !value)}
        onSelectSeason={selectSeason}
        onSelectLanguage={selectLanguage}
        onSelectSource={selectSource}
      />

      {/* Pleine largeur : les filets prolongent celui des onglets. */}
      <div className={`-mx-8 mb-4 hidden md:block ${frNotice ? "" : "-mt-8"}`}>
        {/* Niveau 1 : trouver un épisode, sans cadre. */}
        <div className="flex h-14 items-center gap-3 border-b border-border px-8 transition-colors focus-within:border-primary/60">
          <Search size={17} className="shrink-0 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un épisode (numéro ou titre)…"
            className="h-full w-full min-w-0 bg-transparent text-[0.95rem] outline-none placeholder:text-muted"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              title="Effacer"
              className="shrink-0 text-muted transition-colors hover:text-text"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Niveau 2 : ce qu'on regarde à gauche, ce qu'on fait de la saison à droite. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-8 pt-4">
          {/* Saison, langue et source forment un seul sélecteur, séparé par des obliques. */}
          <div className={`flex ${CONTROL_H} max-w-full shrink-0 items-stretch overflow-hidden rounded-md bg-surface ring-2 ring-border`}>
            <Select
              title="Saison"
              joined="start"
              value={selectedSeason?.id || ""}
              onValueChange={(id) => selectSeason(orderedSeasons.find((s) => s.id === id))}
              className="min-w-[9rem]"
              options={orderedSeasons.map((s) => ({ value: s.id, label: s.name, group: s.group }))}
            />
            {(availableLanguages.length ? availableLanguages : [selectedLanguage]).length > 0 && (
              <>
                <span aria-hidden className="my-2 w-0.5 -skew-x-[14deg] bg-border" />
                {/* Le drapeau VO/VOSTFR suit le pays d'origine. */}
                <Select
                  title="Langue"
                  joined={availableSources.length > 0 && advancedPlayerControls ? "middle" : "end"}
                  value={selectedLanguage}
                  onValueChange={selectLanguage}
                  className="min-w-[8.5rem]"
                  options={(availableLanguages.length
                    ? availableLanguages
                    : [selectedLanguage]
                  ).map((lang) => ({
                    value: lang,
                    label: getLanguageLabel(lang),
                    icon: <Flag lang={lang} countryOfOrigin={countryOfOrigin} size={14} />,
                  }))}
                />
              </>
            )}
            {/* Seulement avec les contrôles avancés. */}
            {availableSources.length > 0 && advancedPlayerControls && (
              <>
                <span aria-hidden className="my-2 w-0.5 -skew-x-[14deg] bg-border" />
                <Select
                  title="Source vidéo"
                  joined="end"
                  value={selectedSource}
                  onValueChange={selectSource}
                  className="min-w-[9.5rem]"
                  options={sourceSelectOptions(availableSources)}
                />
              </>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2.5">
            {session && !isGuest && episodeCount > 0 && (
              <SeasonWatchedMenu
                episodeCount={episodeCount}
                watchedCount={watchedCount}
                lastEpisode={lastEpisode}
                busy={bulkBusy}
                onMarkUpTo={markWatchedUpTo}
                onMarkAll={() => markWatchedUpTo(lastEpisode)}
                onUnmarkAll={unmarkSeason}
                controlH={CONTROL_H}
              />
            )}

            {canDownload && (
              <>
                <Select
                  title="Résolution de téléchargement"
                  value={downloadQuality}
                  onValueChange={(v) => setSetting("downloadQuality", v)}
                  className="min-w-[5.25rem]"
                  options={DOWNLOAD_QUALITY_OPTIONS}
                />
                <SeasonDownloadButton
                  seasonDl={seasonDl}
                  selectedSeason={selectedSeason}
                  seasonQueuedCount={seasonQueuedCount}
                  downloadableEpisodes={downloadableEpisodes}
                  onDownload={() => downloadSeason()}
                  onCancel={cancelSeasonDownload}
                  controlH={CONTROL_H}
                />
              </>
            )}

            <SeasonActionsMenu
              reversed={reversed}
              onToggleReversed={() => setReversed((v) => !v)}
              spoilerMode={spoilerMode}
              onToggleSpoiler={toggleSpoilerMode}
              onReport={
                onReport
                  ? () => onReport({ kind: "episode", season: selectedSeason?.name || null, episode: null })
                  : null
              }
              controlH={CONTROL_H}
            />
          </div>
        </div>
      </div>

      {loading && !episodes.length ? (
        <div className="flex items-center justify-center gap-2 py-16 text-muted">
          <Loader2 className="animate-spin" size={18} />
          Chargement des épisodes…
        </div>
      ) : displayEpisodes.length === 0 ? (
        <p className="py-16 text-center text-muted">
          Aucun épisode disponible en {getLanguageLabel(selectedLanguage)}.
        </p>
      ) : (
        <div className="group/episodes episodes-virtual-list relative flex flex-col gap-1">
          {visibleEpisodes.length >= 6 && (
            <div className="pointer-events-none sticky top-20 z-20 flex justify-end pr-1">
              <button
                type="button"
                onClick={() => {
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  episodesBottomRef.current?.scrollIntoView({
                    behavior: reduce ? "auto" : "smooth",
                    block: "end",
                  });
                }}
                title="Aller tout en bas de la saison"
                className="pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-surface/90 px-3 py-1.5 text-xs font-semibold text-primary opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-primary hover:text-primary-fg group-hover/episodes:pointer-events-auto group-hover/episodes:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100"
              >
                <ArrowDown size={14} />
                Tout en bas
              </button>
            </div>
          )}
          {visibleEpisodes.map((ep, idx) => {
            const num = ep.episode || ep.number;
            const dlId = downloadId(slug, selectedSeason?.id, num, selectedLanguage);
            return (
              <EpisodeCard
                key={`${ep.episode}-${ep.__isUpcomingUnavailable ? "up" : "rel"}`}
                episode={ep}
                animeImage={animeImage}
                selectedLanguage={selectedLanguage}
                countryOfOrigin={countryOfOrigin}
                spoilerMode={spoilerMode}
                focused={focusEpisode != null && num === focusEpisode}
                onPlay={() => playEpisode(ep)}
                onPrewarm={() => {
                  if (downloadsById[dlId]?.status === "done") return;
                  prewarmEpisodeSource(ep, selectedLanguage, selectedSource);
                }}
                progress={progressMap[`${selectedSeason?.id}:${num}`]}
                watched={!!progressMap[`${selectedSeason?.id}:${num}`]?.completed}
                onToggleWatched={(shiftKey) => toggleWatched(idx, shiftKey)}
                canDownload={canDownload}
                download={downloadsById[dlId]}
                downloadResolving={!!resolving[dlId]}
                onDownload={() => handleDownload(ep)}
                onCancelDownload={() => cancelDownloadAction(dlId)}
                onRemoveDownload={() => removeDownloadAction(dlId)}
                selectMode={selectMode}
                selected={selectedNums.has(num)}
                onToggleSelect={() => toggleEpisodeSelected(num)}
              />
            );
          })}
          {platform.isMobile && visibleEpisodeCount < displayEpisodes.length ? (
            <button
              ref={loadMoreRef}
              type="button"
              onClick={() =>
                setVisibleEpisodeCount((count) =>
                  Math.min(count + MOBILE_EPISODE_BATCH, displayEpisodes.length)
                )
              }
              className="mx-4 mt-3 min-h-11 rounded-lg bg-surface text-sm font-semibold text-muted ring-1 ring-border active:bg-surface-2"
            >
              Charger la suite · {visibleEpisodeCount}/{displayEpisodes.length}
            </button>
          ) : null}
          <div ref={episodesBottomRef} className="h-px w-full" aria-hidden="true" />
        </div>
      )}

      {selectMode && (
        <MobileSelectionBar
          allSelected={allDownloadableSelected}
          count={selectedNums.size}
          onToggleAll={() =>
            setSelectedNums((prev) => {
              const allNums = downloadableEpisodes.map((ep) => ep.episode || ep.number);
              const allSelected = allNums.length > 0 && allNums.every((n) => prev.has(n));
              return allSelected ? new Set() : new Set(allNums);
            })
          }
          onDownload={downloadSelectedEpisodes}
        />
      )}
    </section>
  );
}
