import { useMemo } from "react";
import {
  BarChart3,
  Bookmark,
  CheckCircle2,
  Clock,
  HardDrive,
  Heart,
  PlayCircle,
  StickyNote,
  XCircle,
} from "lucide-react";
import { useListsStore } from "@/stores/useListsStore";
import { usePersonalNotesStore } from "@/stores/usePersonalNotesStore";
import { useSettingsStore } from "@/stores/useSettingsStore";

const STATUS_META = [
  { key: "watching", label: "En cours", color: "rgb(var(--primary))", Icon: PlayCircle },
  { key: "completed", label: "Terminés", color: "#34d399", Icon: CheckCircle2 },
  { key: "planned", label: "À voir", color: "#38bdf8", Icon: Bookmark },
  { key: "dropped", label: "Abandonnés", color: "#94a3b8", Icon: XCircle },
];

export default function DetailedStatsSection({ stats, favorites = [] }) {
  const listStatuses = useListsStore((s) => s.statuses);
  const notesBySlug = usePersonalNotesStore((s) => s.notesBySlug);
  const favoriteGenres = useSettingsStore((s) => s.favoriteGenres);

  const listCounts = useMemo(() => {
    const counts = { watching: 0, completed: 0, planned: 0, dropped: 0 };
    for (const status of listStatuses.values()) {
      if (status in counts) counts[status] += 1;
    }
    return counts;
  }, [listStatuses]);

  const totalListed =
    listCounts.watching + listCounts.completed + listCounts.planned + listCounts.dropped;

  const topGenres = useMemo(() => {
    const map = new Map();
    for (const fav of favorites || []) {
      const g = fav?.genre;
      if (g) map.set(g, (map.get(g) || 0) + 2);
    }
    for (const g of favoriteGenres || []) {
      if (g) map.set(g, (map.get(g) || 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([genre]) => genre);
  }, [favorites, favoriteGenres]);

  const totalHours = stats ? (stats.totalWatchSeconds || 0) / 3600 : 0;
  const totalDays = (totalHours / 24).toFixed(1);
  const avgEpsPerAnime =
    stats && stats.totalAnimes > 0 ? (stats.totalEpisodes / stats.totalAnimes).toFixed(1) : "—";
  const notesCount = Object.keys(notesBySlug || {}).length;
  const offlineCount = stats?.offlineEpisodesCount || 0;

  return (
    <section className="mt-6 rounded-md bg-surface ring-2 ring-border">
      <div className="flex items-center gap-2 border-b border-border/90 px-4 py-3">
        <BarChart3 size={16} className="text-primary" />
        <h3 className="section-title !text-xl">Statistiques détaillées</h3>
      </div>

      <div className="space-y-4 p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md bg-surface-2/55 p-3">
            <div className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
              <Clock size={12} className="text-primary" />
              Équivalent jours
            </div>
            <p className="mt-1 font-display text-lg font-bold tabular-nums text-text">
              {totalDays} j
            </p>
          </div>
          <div className="rounded-md bg-surface-2/55 p-3">
            <div className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
              <PlayCircle size={12} className="text-primary" />
              Moy. ép. / anime
            </div>
            <p className="mt-1 font-display text-lg font-bold tabular-nums text-text">
              {avgEpsPerAnime}
            </p>
          </div>
          <div className="rounded-md bg-surface-2/55 p-3">
            <div className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
              <HardDrive size={12} className="text-primary" />
              Épisodes hors ligne
            </div>
            <p className="mt-1 font-display text-lg font-bold tabular-nums text-text">
              {offlineCount}
            </p>
          </div>
          <div className="rounded-md bg-surface-2/55 p-3">
            <div className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
              <StickyNote size={12} className="text-primary" />
              Notes privées
            </div>
            <p className="mt-1 font-display text-lg font-bold tabular-nums text-text">
              {notesCount}
            </p>
          </div>
        </div>

        {totalListed > 0 && (
          <div>
            <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              Répartition des listes ({totalListed})
            </p>
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-bg/70">
              {STATUS_META.map(({ key, color }) => {
                const count = listCounts[key];
                if (!count) return null;
                return (
                  <span
                    key={key}
                    style={{ width: `${(count / totalListed) * 100}%`, backgroundColor: color }}
                    className="h-full"
                  />
                );
              })}
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs">
              {STATUS_META.map(({ key, label, color, Icon }) => (
                <div key={key} className="flex items-center justify-between rounded bg-bg/35 px-2.5 py-1.5">
                  <span className="flex items-center gap-1.5 text-muted">
                    <Icon size={12} style={{ color }} />
                    {label}
                  </span>
                  <span className="font-bold tabular-nums text-text">{listCounts[key]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {topGenres.length > 0 && (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted">
              <Heart size={11} className="text-primary" />
              Genres dominants
            </p>
            <div className="flex flex-wrap gap-1.5">
              {topGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded border border-border bg-bg/45 px-2 py-0.5 text-xs font-medium text-text/90"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
