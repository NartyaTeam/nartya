import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, Play, Power } from "lucide-react";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { platform } from "@/platform";

const RESPONSE_SECONDS = 60;
const TICK_MS = 1000;

function hasPlayingVideo() {
  if (typeof document === "undefined") return false;
  const videos = document.querySelectorAll("video");
  for (const v of videos) {
    if (!v.paused && !v.ended && v.readyState >= 2) return true;
  }
  return false;
}

function pauseAllVideos() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("video").forEach((v) => {
    try {
      v.pause();
    } catch {}
  });
}

/**
 * Vérification périodique « Êtes-vous toujours là ? » pendant la lecture.
 * Sans réponse sous 60 s ou sur clic « Non », met la vidéo en pause et ferme l'application.
 */
export default function StillWatchingGuard() {
  const enabled = useSettingsStore((s) => s.stillWatchingEnabled);
  const minutes = useSettingsStore((s) => s.stillWatchingMinutes);

  const [promptOpen, setPromptOpen] = useState(false);
  const [countdown, setCountdown] = useState(RESPONSE_SECONDS);
  const elapsedMsRef = useRef(0);

  const pauseAndQuit = useCallback(() => {
    pauseAllVideos();
    setPromptOpen(false);
    elapsedMsRef.current = 0;
    if (typeof platform.quit === "function") {
      void platform.quit();
    } else if (typeof window !== "undefined") {
      window.close();
    }
  }, []);

  const confirmStillWatching = useCallback(() => {
    elapsedMsRef.current = 0;
    setPromptOpen(false);
    setCountdown(RESPONSE_SECONDS);
  }, []);

  // Réinitialise le compteur si l'option ou la durée change.
  useEffect(() => {
    elapsedMsRef.current = 0;
    if (!enabled) setPromptOpen(false);
  }, [enabled, minutes]);

  // Compteur de temps de lecture actif.
  useEffect(() => {
    if (!enabled || promptOpen) return undefined;
    const limitMs = Math.max(1, Number(minutes) || 90) * 60 * 1000;
    const id = setInterval(() => {
      if (!hasPlayingVideo()) return;
      elapsedMsRef.current += TICK_MS;
      if (elapsedMsRef.current >= limitMs) {
        // Quitte le plein écran DOM si actif pour garantir la visibilité de la boîte.
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
        setCountdown(RESPONSE_SECONDS);
        setPromptOpen(true);
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [enabled, minutes, promptOpen]);

  // Compte à rebours de réponse avant pause + fermeture.
  useEffect(() => {
    if (!promptOpen) return undefined;
    const id = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          pauseAndQuit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [promptOpen, pauseAndQuit]);

  if (!promptOpen || typeof document === "undefined") return null;

  const pct = Math.max(0, Math.min(100, (countdown / RESPONSE_SECONDS) * 100));

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="still-watching-title"
      className="fixed inset-0 z-[220] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm animate-fade-in"
    >
      <div className="w-full max-w-md overflow-hidden rounded-lg border-2 border-border bg-surface shadow-2xl">
        <div className="h-1 w-full bg-bg/70">
          <div
            className="h-full bg-primary transition-[width] duration-1000 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
              <Clock size={22} />
            </span>
            <div className="min-w-0">
              <h2 id="still-watching-title" className="font-display text-xl font-bold text-text">
                Êtes-vous toujours là ?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Sans réponse dans{" "}
                <span className="font-bold tabular-nums text-primary">{countdown} s</span>, la vidéo
                sera mise en pause et Nartya se fermera automatiquement.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={pauseAndQuit}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-bg/50 px-4 py-2.5 text-sm font-semibold text-muted transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
            >
              <Power size={16} />
              Non, fermer
            </button>
            <button
              type="button"
              onClick={confirmStillWatching}
              autoFocus
              className="btn-shu inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm"
            >
              <Play size={16} className="fill-current" />
              Oui, continuer
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
