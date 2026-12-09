import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  Activity,
  ArrowLeftRight,
  BookOpen,
  Bug,
  CalendarDays,
  ChevronDown,
  Clapperboard,
  Download,
  Heart,
  HelpCircle,
  History,
  LayoutList,
  ListChecks,
  LogIn,
  LogOut,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
  Trophy,
  Tv,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import BugReportModal from "@/components/BugReportModal";
import { useAuthStore } from "@/stores/useAuthStore";
import { useNetworkStore } from "@/stores/useNetworkStore";
import { usePlanningStore } from "@/stores/usePlanningStore";
import { useFriendsStore } from "@/stores/useFriendsStore";
import { useFollowedReleases } from "@/hooks/useFollowedReleases";
import { countNewReleases } from "@/utils/planning";
import { Fox, HalloweenFox } from "@/components/brand/NartyaMark";
import { isHalloween } from "@/lib/season";
import { Avatar } from "@/components/ui/Avatar";
import { resolveAvatar } from "@/api/profile";
import RoleBadge from "@/components/profile/RoleBadge";
import SupporterBadge from "@/components/profile/SupporterBadge";
import NotificationBell from "@/components/announcements/NotificationBell";
import { useAnnouncementsStore } from "@/stores/useAnnouncementsStore";
import { guestBlockToast } from "@/lib/guest";
import { useSignOutModalStore } from "@/stores/useSignOutModalStore";
import { useProfilesStore } from "@/stores/useProfilesStore";
import { profileAvatarSrc } from "@/components/profiles/ProfileAvatar";
import { DISCORD_INVITE } from "@/config/instance";
import DiscordIcon from "@/components/icons/DiscordIcon";

const PINNED_KEY = "nartya_sidebar_pinned";
const TRANS = "160ms cubic-bezier(0.22, 1, 0.36, 1)";

function readPinned() {
  try {
    const raw = localStorage.getItem(PINNED_KEY);
    if (raw === null) return true; // Épinglée par défaut pour une navigation directe en 1 clic.
    return raw === "1";
  } catch {
    return true;
  }
}

function SectionHeading({ label, expanded }) {
  if (!expanded) {
    return <div className="mx-3 my-2 h-px bg-border/60" aria-hidden="true" />;
  }
  return (
    <p className="mb-1 mt-3 px-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted/70 first:mt-1">
      {label}
    </p>
  );
}

function NavItem({ to, icon: Icon, label, expanded, badge = 0, end = true }) {
  return (
    <NavLink
      to={to}
      end={end}
      title={!expanded ? label : undefined}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-md px-3 py-2 text-[0.83rem] font-medium transition-colors duration-150 ${
          isActive
            ? "bg-primary/15 font-semibold text-primary"
            : "text-muted hover:bg-white/[0.05] hover:text-text"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-primary"
            />
          )}
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
            <Icon size={17} strokeWidth={isActive ? 2.3 : 1.9} />
            {badge > 0 && !expanded && (
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary ring-2 ring-bg" />
            )}
          </span>
          {expanded && (
            <span className="flex-1 truncate whitespace-nowrap">{label}</span>
          )}
          {badge > 0 && expanded && (
            <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[0.65rem] font-bold tabular-nums text-primary-fg">
              {badge > 9 ? "9+" : badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const [pinned, setPinned] = useState(readPinned);
  const [hovered, setHovered] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [bugOpen, setBugOpen] = useState(false);

  const expanded = pinned || hovered;

  const session = useAuthStore((s) => s.session);
  const user = useAuthStore((s) => s.user);
  const showSignOut = useSignOutModalStore((s) => s.show);
  const activeProfile = useProfilesStore((s) => s.active);
  const switchProfile = useProfilesStore((s) => s.switchProfile);
  const refreshAvatar = useAuthStore((s) => s.refreshAvatarFromDiscord);
  const online = useNetworkStore((s) => s.online);

  const announcements = useAnnouncementsStore((s) => s.items);
  const unreadAnnouncements = announcements.reduce((n, a) => n + (a.isRead ? 0 : 1), 0);

  const isGuest = !!session?.user?.is_anonymous;
  const lastSeenAt = usePlanningStore((s) => s.lastSeenAt);
  const followedReleases = useFollowedReleases();
  const newReleases = countNewReleases(followedReleases, lastSeenAt);

  const pendingRequests = useFriendsStore((s) => s.pendingCount);
  const refreshFriendCount = useFriendsStore((s) => s.refreshCount);
  const sessionUserId = session?.user?.id ?? null;

  const togglePinned = () => {
    setPinned((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(PINNED_KEY, next ? "1" : "0");
      } catch {}
      if (!next) setHovered(false);
      return next;
    });
  };

  // Raccourci clavier Ctrl+B pour épingler/replier la barre latérale.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "b") {
        e.preventDefault();
        togglePinned();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!sessionUserId || isGuest || !online) return;
    refreshFriendCount();
    const onFocus = () => refreshFriendCount();
    window.addEventListener("focus", onFocus);
    const id = setInterval(refreshFriendCount, 5 * 60 * 1000);
    return () => {
      window.removeEventListener("focus", onFocus);
      clearInterval(id);
    };
  }, [sessionUserId, isGuest, online, refreshFriendCount]);

  return (
    <div
      className="relative z-30 hidden shrink-0 md:block"
      style={{
        width: pinned ? "232px" : "64px",
        transition: `width ${TRANS}`,
      }}
    >
      <aside
        onMouseEnter={() => !pinned && setHovered(true)}
        onMouseLeave={() => !pinned && setHovered(false)}
        className="absolute inset-y-0 left-0 flex flex-col overflow-hidden border-r border-border/70 bg-bg/95 backdrop-blur-md"
        style={{
          width: expanded ? "232px" : "64px",
          transition: `width ${TRANS}`,
          contain: "layout paint",
          boxShadow: !pinned && hovered ? "6px 0 24px rgba(0,0,0,0.35)" : "none",
        }}
      >
        <div className="app-drag flex h-[68px] shrink-0 items-center justify-between gap-2 px-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {isHalloween() ? (
              <HalloweenFox className="h-9 w-9 shrink-0 text-primary" />
            ) : (
              <Fox className="h-8 w-8 shrink-0 text-primary" />
            )}
            {expanded && (
              <div className="min-w-0 leading-none">
                <p className="whitespace-nowrap text-[0.58rem] font-bold uppercase tracking-[0.38em] text-primary">
                  Nartya
                </p>
                <p className="t-impact mt-1 whitespace-nowrap text-lg">Anime</p>
              </div>
            )}
          </div>
          {expanded && (
            <button
              type="button"
              onClick={togglePinned}
              title={pinned ? "Replier le menu (Ctrl+B)" : "Épingler le menu (Ctrl+B)"}
              aria-label={pinned ? "Replier le menu" : "Épingler le menu"}
              className="app-no-drag flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/[0.06] hover:text-text"
            >
              {pinned ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            </button>
          )}
        </div>

        <nav className="app-no-drag no-scrollbar flex flex-1 flex-col gap-0.5 overflow-y-auto px-2 pb-2">
          {online && (
            <>
              <SectionHeading label="Découvrir" expanded={expanded} />
              <NavItem to="/" icon={Clapperboard} label="Animes" expanded={expanded} />
              <NavItem to="/mangas" icon={BookOpen} label="Mangas" expanded={expanded} />
              <NavItem to="/recherche" icon={Search} label="Recherche" expanded={expanded} />
              <NavItem
                to="/planning"
                icon={CalendarDays}
                label="Calendrier"
                expanded={expanded}
                badge={session ? newReleases : 0}
              />
              <NavItem to="/prochainement" icon={Sparkles} label="Prochainement" expanded={expanded} />
            </>
          )}

          {session && (
            <>
              <SectionHeading label="Bibliothèque" expanded={expanded} />
              {online && <NavItem to="/my-lists" icon={ListChecks} label="Mes listes" expanded={expanded} />}
              {online && <NavItem to="/favorites" icon={Heart} label="Favoris" expanded={expanded} />}
              {online && <NavItem to="/history" icon={History} label="Historique" expanded={expanded} />}
              <NavItem to="/downloads" icon={Download} label="Téléchargements" expanded={expanded} />
            </>
          )}

          {online && (
            <>
              <SectionHeading label="Communauté" expanded={expanded} />
              {session && <NavItem to="/party" icon={Tv} label="Watch Party" expanded={expanded} />}
              <NavItem to="/tierlists" icon={LayoutList} label="Tier lists" expanded={expanded} />
              <NavItem to="/leaderboard" icon={Trophy} label="Classement" expanded={expanded} />
              {session && (
                <NavItem
                  to="/communaute"
                  icon={UserPlus}
                  label="Amis"
                  expanded={expanded}
                  badge={pendingRequests}
                />
              )}
            </>
          )}

          {online && session && (
            <div className="mt-2">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                title={!expanded ? "Plus" : undefined}
                aria-expanded={moreOpen}
                className="flex w-full items-center gap-3 rounded-md px-3 py-1.5 text-xs font-semibold text-muted/80 transition-colors hover:bg-white/[0.04] hover:text-text"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                  <HelpCircle size={15} />
                </span>
                {expanded && (
                  <>
                    <span className="flex-1 text-left uppercase tracking-[0.16em]">Plus</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-150 ${moreOpen ? "rotate-180" : ""}`}
                    />
                  </>
                )}
              </button>
              {moreOpen && (
                <div className="mt-0.5 flex flex-col gap-0.5">
                  <NavItem to="/profile/achievements" icon={Trophy} label="Succès" expanded={expanded} />
                  <NavItem to="/reports" icon={MessagesSquare} label="Signalements" expanded={expanded} end={false} />
                  <NavItem to="/uptime" icon={Activity} label="Uptime" expanded={expanded} />
                  <NavItem to="/equipe" icon={Users} label="Équipe" expanded={expanded} />
                  <NavItem to="/faq" icon={HelpCircle} label="Aide & FAQ" expanded={expanded} />
                </div>
              )}
            </div>
          )}
        </nav>

        <div className="app-no-drag shrink-0 border-t border-border/60 px-2 py-2">
          {session && (
            <NavItem to="/settings" icon={Settings} label="Paramètres" expanded={expanded} />
          )}
          {expanded && (
            <div className="mt-1 flex items-center gap-1 px-1">
              {session && online && (
                <button
                  type="button"
                  onClick={() => (isGuest ? guestBlockToast() : setBugOpen(true))}
                  title="Signaler un bug"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium text-muted transition-colors hover:bg-white/[0.05] hover:text-primary"
                >
                  <Bug size={14} />
                  Bug
                </button>
              )}
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noreferrer"
                title="Rejoindre le Discord"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium text-muted transition-colors hover:bg-white/[0.05] hover:text-text"
              >
                <DiscordIcon className="h-3.5 w-3.5 shrink-0 text-[#5865F2]" />
                Discord
              </a>
            </div>
          )}
        </div>

        <div className="app-no-drag shrink-0 border-t border-border/60 p-2.5">
          {isGuest ? (
            <div className="flex items-center gap-2.5 px-1 py-1">
              <NavLink
                to="/login"
                title={!expanded ? "Créer un compte" : undefined}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md transition-colors hover:opacity-90"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
                  <User size={16} />
                </span>
                {expanded && (
                  <div className="min-w-0 flex-1 leading-none">
                    <p className="truncate text-sm font-semibold">Mode visiteur</p>
                    <p className="mt-1 truncate text-[0.62rem] text-muted">Créer un compte</p>
                  </div>
                )}
              </NavLink>
              {expanded && (
                <button
                  type="button"
                  onClick={showSignOut}
                  title="Se déconnecter"
                  className="shrink-0 text-muted hover:text-primary"
                >
                  <LogOut size={17} />
                </button>
              )}
            </div>
          ) : session ? (
            <div className="flex items-center gap-2.5 px-1 py-1">
              <NavLink
                to="/profile"
                title={!expanded ? "Mon profil" : undefined}
                className="flex min-w-0 flex-1 items-center gap-2.5 rounded-md transition-colors hover:opacity-90"
              >
                <span className="relative shrink-0">
                  <Avatar
                    src={activeProfile ? profileAvatarSrc(activeProfile, user) : resolveAvatar(user)}
                    name={activeProfile?.name ?? user?.username}
                    onError={
                      !activeProfile || (activeProfile.is_main && !activeProfile.avatar_url)
                        ? refreshAvatar
                        : undefined
                    }
                    className="h-8 w-8 max-w-none shrink-0 rounded-full"
                    textClassName="text-xs"
                  />
                  {unreadAnnouncements > 0 && !expanded && (
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-bg" />
                  )}
                </span>
                {expanded && (
                  <div className="min-w-0 flex-1 leading-none">
                    <p className="truncate text-sm font-semibold">
                      {activeProfile?.name ?? (user?.username || "—")}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1">
                      <RoleBadge role={user?.role} showMember />
                      <SupporterBadge profile={user} />
                    </div>
                  </div>
                )}
              </NavLink>
              {expanded && activeProfile && (
                <button
                  type="button"
                  onClick={switchProfile}
                  title="Changer de profil"
                  className="shrink-0 text-muted transition-colors hover:text-primary"
                >
                  <ArrowLeftRight size={16} />
                </button>
              )}
              {expanded && <NotificationBell />}
            </div>
          ) : (
            <NavLink
              to="/login"
              title={!expanded ? "Se connecter" : undefined}
              className="flex items-center justify-center gap-2.5 rounded-md bg-surface px-2.5 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-2"
            >
              <LogIn size={17} className="shrink-0" />
              {expanded && <span className="whitespace-nowrap">Se connecter</span>}
            </NavLink>
          )}
        </div>
      </aside>

      {bugOpen && <BugReportModal onClose={() => setBugOpen(false)} />}
    </div>
  );
}
