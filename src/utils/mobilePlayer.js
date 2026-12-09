import { platform } from "@/platform";
import { useSettingsStore } from "@/stores/useSettingsStore";

/** Durées proposées pour l'avance rapide (boutons ± et double-tap). 85 s : un générique. */
export const MOBILE_SEEK_STEPS = [5, 10, 15, 30, 85];
const SPEED_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const HOLD_SPEED = 2;

const mobileSeekStep = () => {
  const value = Number(useSettingsStore.getState().mobileSeekStep);
  return MOBILE_SEEK_STEPS.includes(value) ? value : MOBILE_SEEK_STEPS[0];
};

let wakeLock = null;
let wantsWakeLock = false;

async function requestWakeLock() {
  if (!wantsWakeLock || wakeLock || typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
  try {
    const lock = await navigator.wakeLock.request("screen");
    // `releaseWakeLock()` a pu passer pendant cet `await`.
    if (!wantsWakeLock) {
      lock.release?.().catch(() => {});
      return;
    }
    wakeLock = lock;
    wakeLock.addEventListener?.("release", () => {
      wakeLock = null;
    });
  } catch (_) {
    wakeLock = null;
  }
}

export async function acquireWakeLock() {
  wantsWakeLock = true;
  await requestWakeLock();
}

export async function releaseWakeLock() {
  wantsWakeLock = false;
  try {
    await wakeLock?.release?.();
  } catch (_) {}
  wakeLock = null;
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") requestWakeLock();
  });
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const sunIcon = (value) => {
  const rays =
    value < 0.34
      ? ""
      : value < 0.67
        ? '<path d="M12 5v1M12 18v1M6.3 6.3l.7.7M17 17l.7.7M5 12h1M18 12h1M6.3 17.7l.7-.7M17 7l.7-.7"/>'
        : '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>';
  return `<svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/>${rays}</svg>`;
};

const volumeIcon = (value) => {
  const waves =
    value === 0
      ? '<path d="M22 9l-6 6M16 9l6 6"/>'
      : value < 0.5
        ? '<path d="M15.5 8.5a5 5 0 0 1 0 7"/>'
        : '<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>';
  return `<svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/>${waves}</svg>`;
};

const PLAY_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
const LOCK_ICON =
  '<svg viewBox="0 0 24 24" width="22" height="22" style="fill:none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const UNLOCK_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" style="fill:none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.75-1.4"/></svg>';
const FAST_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 6v12l8.5-6zM12.5 6v12L21 12z"/></svg>';
const formatRate = (rate) => `${Number(rate || 1).toString().replace(".", ",")}x`;

const PAUSE_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.5" height="15" rx="1"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1"/></svg>';

const seekSideIcon = (forward, step) => {
  const d = forward
    ? "M20 12a8 8 0 1 1-2.34-5.66"
    : "M4 12a8 8 0 1 0 2.34-5.66";
  const arrow = forward ? "M20 5v4h-4" : "M4 5v4h4";
  return (
    `<svg viewBox="0 0 24 24" style="fill:none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${d}"/><path d="${arrow}"/></svg>` +
    `<span class="nartya-center-seek-label">${step}</span>`
  );
};

function injectHudStyles() {
  if (document.getElementById("nartya-player-hud-style")) return;
  const style = document.createElement("style");
  style.id = "nartya-player-hud-style";
  style.textContent =
    ".nartya-mobile-player .art-control-volume{display:none!important}" +
    // ArtPlayer ne fait que rendre sa barre transparente : ses boutons restaient cliquables.
    ".nartya-mobile-player:not(.art-control-show):not(.art-hover) .art-bottom *{pointer-events:none!important}" +
    // Fenêtre PiP d'Android : la WebView entière y est réduite, seule l'image doit rester.
    ".nartya-pip>:not(.art-video):not(.nartya-comp-guard){display:none!important}" +
    // iPhone en paysage : la plus grande de la marge d'ArtPlayer et de la zone sûre.
    ".nartya-mobile-player.nartya-ios .art-bottom{padding-left:max(var(--art-padding),var(--safe-left));padding-right:max(var(--art-padding),var(--safe-right));padding-bottom:var(--safe-bottom)}" +
    ".nartya-mobile-player.nartya-ios .art-back-btn{left:max(1.25rem,var(--safe-left));top:max(1.25rem,var(--safe-top))}" +
    // Certaines WebView ne rastérisent un élément modifié après le montage que si son entourage
    // change : le lecteur a sa propre couche de composition.
    ".nartya-mobile-player{transform:translateZ(0)}" +
    // Sur certaines ROM, une vidéo sans rien au-dessus est promue en overlay matériel et rendue
    // noire : un calque à 1 % la garde dans la composition. z-index 11 : juste au-dessus de `.art-video`.
    ".nartya-comp-guard{position:absolute;inset:0;z-index:11;pointer-events:none;background:rgba(0,0,0,.01)}" +
    // Le play/pause natif d'ArtPlayer se superposait au nôtre.
    ".nartya-mobile-player .art-mask{display:none!important}" +
    ".nartya-bright{position:absolute;left:max(5%,var(--safe-left));top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;border-radius:16px;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);color:#fff;opacity:0;transition:opacity .16s ease;pointer-events:none;z-index:65}" +
    ".nartya-bright svg{width:22px;height:22px}.nartya-bright-track{position:relative;width:5px;height:min(30vh,120px);border-radius:3px;background:rgba(255,255,255,.25)}.nartya-bright-fill{position:absolute;left:0;bottom:0;width:100%;border-radius:3px;background:#fff}" +
    ".nartya-vol{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;width:min(64vw,580px);color:#fff;opacity:0;transition:opacity .2s ease;pointer-events:none;z-index:65}.nartya-vol svg{width:18px;height:18px;flex:none;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}.nartya-vol-track{position:relative;flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.3);box-shadow:0 1px 3px rgba(0,0,0,.5)}.nartya-vol-fill{position:absolute;left:0;top:0;height:100%;border-radius:2px;background:#fff}" +
    // Suit la barre de contrôle d'ArtPlayer. z-index < 50 : sous l'overlay du sélecteur d'épisodes.
    ".nartya-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:clamp(20px,8vw,40px);z-index:45;opacity:0;pointer-events:none;transition:opacity .25s ease}" +
    ".art-video-player.art-hover .nartya-center,.art-video-player.art-control-show .nartya-center{opacity:1;pointer-events:auto}" +
    ".nartya-center button{position:relative;display:flex;align-items:center;justify-content:center;color:#fff;background:none;border:none;padding:0;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 1px 3px rgba(0,0,0,.9)) drop-shadow(0 2px 10px rgba(0,0,0,.6))}" +
    ".nartya-center button:active{transform:scale(0.92)}" +
    ".nartya-center-play{width:72px;height:72px}.nartya-center-play svg{width:46px;height:46px}" +
    ".nartya-center-seek{width:56px;height:56px}.nartya-center-seek svg{width:38px;height:38px}" +
    ".nartya-center-seek-label{position:absolute;top:50%;left:50%;transform:translate(-50%,-52%);font:700 12px/1 system-ui,sans-serif}" +
    // x2 tant que le doigt reste appuyé à droite.
    ".nartya-speedhud{position:absolute;left:50%;top:calc(var(--safe-top) + 14px);transform:translateX(-50%);display:flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:rgba(0,0,0,.6);backdrop-filter:blur(8px);color:#fff;font:700 14px/1 system-ui,sans-serif;opacity:0;transition:opacity .16s ease;pointer-events:none;z-index:65}" +
    // Écran verrouillé : seuls l'image et les sous-titres restent.
    ".nartya-locked .art-bottom,.nartya-locked .nartya-center,.nartya-locked .art-back-btn,.nartya-locked .nartya-skip,.nartya-locked .nartya-qm,.nartya-locked .art-settings{opacity:0!important;pointer-events:none!important}" +
    ".nartya-lock-layer{position:absolute;inset:0;z-index:80;-webkit-tap-highlight-color:transparent}" +
    ".nartya-unlock{position:absolute;left:50%;bottom:calc(var(--safe-bottom) + 28px);transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:10px 18px;border:none;border-radius:999px;background:rgba(0,0,0,.65);backdrop-filter:blur(8px);color:#fff;font:600 14px/1 system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s ease;-webkit-tap-highlight-color:transparent}" +
    ".nartya-unlock.is-visible{opacity:1;pointer-events:auto}" +
    // Menu vitesse et options (équivalent du clic droit).
    ".nartya-rate-label{font:700 14px/1 system-ui,sans-serif;padding:0 4px}" +
    ".nartya-qm{position:absolute;right:max(16px,var(--safe-right));bottom:calc(var(--safe-bottom) + 64px);z-index:70;width:min(340px,calc(100% - 32px));padding:14px;border-radius:14px;background:rgba(18,18,18,.94);backdrop-filter:blur(10px);color:#fff;box-shadow:0 12px 40px rgba(0,0,0,.5);display:none}" +
    ".nartya-qm.is-open{display:block}" +
    ".nartya-qm-title{font:600 12px/1 system-ui,sans-serif;color:rgba(255,255,255,.6);margin:0 0 8px}" +
    ".nartya-qm-row{display:flex;flex-wrap:wrap;gap:6px}.nartya-qm-row+.nartya-qm-title{margin-top:14px}" +
    ".nartya-qm button{min-width:44px;padding:8px 10px;border:none;border-radius:8px;background:rgba(255,255,255,.1);color:#fff;font:600 13px/1 system-ui,sans-serif;-webkit-tap-highlight-color:transparent}" +
    ".nartya-qm button.is-active{background:rgb(var(--primary));color:#fff}";
  document.head.appendChild(style);
}

/**
 * Play/pause et avance rapide (durée réglable) au centre, double-tap sur les côtés, luminosité à
 * gauche, volume à droite, x2 en appui long à droite, cadenas et menu vitesse dans la barre.
 */
export function setupMobilePlayerControls(art) {
  const host = art?.template?.$player;
  if (!host || typeof document === "undefined") return () => {};

  injectHudStyles();
  host.classList.add("nartya-mobile-player");
  if (platform.os === "ios") host.classList.add("nartya-ios");

  const compositingGuard = document.createElement("div");
  compositingGuard.className = "nartya-comp-guard";
  host.appendChild(compositingGuard);

  const brightnessHud = document.createElement("div");
  brightnessHud.className = "nartya-bright";
  brightnessHud.innerHTML = `<span class="nartya-bright-icon">${sunIcon(1)}</span><div class="nartya-bright-track"><div class="nartya-bright-fill"></div></div>`;
  host.appendChild(brightnessHud);
  const brightnessFill = brightnessHud.querySelector(".nartya-bright-fill");
  const brightnessIcon = brightnessHud.querySelector(".nartya-bright-icon");

  const volumeHud = document.createElement("div");
  volumeHud.className = "nartya-vol";
  volumeHud.style.top = "calc(var(--safe-top) + 2px)";
  volumeHud.innerHTML = `<span class="nartya-vol-icon">${volumeIcon(1)}</span><div class="nartya-vol-track"><div class="nartya-vol-fill"></div></div>`;
  host.appendChild(volumeHud);
  const volumeFill = volumeHud.querySelector(".nartya-vol-fill");
  const volumeIconEl = volumeHud.querySelector(".nartya-vol-icon");

  let brightness = 1;
  let volume = 1;
  let volumeMax = 0;
  let lastVolumeStep = -1;
  let brightnessTimer = null;
  let volumeTimer = null;

  const showVolume = (ratio) => {
    const value = clamp(ratio, 0, 1);
    volumeFill.style.width = `${value * 100}%`;
    volumeIconEl.innerHTML = volumeIcon(value);
    volumeHud.style.opacity = "1";
    clearTimeout(volumeTimer);
    volumeTimer = setTimeout(() => {
      volumeHud.style.opacity = "0";
    }, 1100);
  };

  platform.captureVolumeButtons(true);
  void platform.getVolume?.().then((result) => {
    if (!result?.max) return;
    volumeMax = result.max;
    lastVolumeStep = result.value;
    volume = clamp(result.value / result.max, 0, 1);
  });
  const unsubscribeVolume = platform.onVolumeChange(({ value, max }) => {
    volumeMax = max || volumeMax;
    lastVolumeStep = value;
    volume = max ? clamp(value / max, 0, 1) : 0;
    showVolume(volume);
  });

  const DRAG_THRESHOLD = 12;
  const DOUBLE_TAP_DELAY = 320;
  const HOLD_TO_SEEK_DELAY = 420;
  // Un seuil plus court créait une zone morte, ni tap ni maintien.
  const TAP_DURATION = HOLD_TO_SEEK_DELAY;
  const SEEK_DRAG_RATIO = 0.5;
  let active = false;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let startSide = 0;
  let startBrightness = 1;
  let startVolume = 1;
  let gestureMode = null;
  let lastTapTime = 0;
  let lastTapSide = 0;
  let pendingTapTimer = null;
  let holdTimer = null;
  let startSeekTime = 0;
  let seekMediaKey = null;

  const clearHoldTimer = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
  };

  const clearPendingTap = () => {
    clearTimeout(pendingTapTimer);
    pendingTapTimer = null;
  };

  const formatTime = (seconds) => {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    const hours = Math.floor(value / 3600);
    const minutes = Math.floor((value % 3600) / 60);
    const secs = value % 60;
    return hours > 0
      ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
      : `${minutes}:${String(secs).padStart(2, "0")}`;
  };

  const sideAt = (clientX) => {
    const rect = host.getBoundingClientRect();
    const position = (clientX - rect.left) / rect.width;
    if (position < 0.38) return -1;
    if (position > 0.62) return 1;
    return 0;
  };

  const seekBy = (seconds) => {
    const duration = art.duration || 0;
    const currentTime = art.currentTime || 0;
    const target = duration
      ? clamp(currentTime + seconds, 0, Math.max(0, duration - 1))
      : Math.max(0, currentTime + seconds);
    if (seconds > 0 && target <= currentTime) return;
    try {
      art.seek = target;
    } catch (_) {}
    art._seekHud?.(seconds);
  };

  const centerCluster = document.createElement("div");
  centerCluster.className = "nartya-center";
  const rewindBtn = document.createElement("button");
  rewindBtn.type = "button";
  rewindBtn.className = "nartya-center-seek";
  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.className = "nartya-center-play";
  playBtn.setAttribute("aria-label", "Lecture / pause");
  const forwardBtn = document.createElement("button");
  forwardBtn.type = "button";
  forwardBtn.className = "nartya-center-seek";
  centerCluster.append(rewindBtn, playBtn, forwardBtn);
  host.appendChild(centerCluster);

  const applySeekStep = () => {
    const step = mobileSeekStep();
    rewindBtn.innerHTML = seekSideIcon(false, step);
    forwardBtn.innerHTML = seekSideIcon(true, step);
    rewindBtn.setAttribute("aria-label", `Reculer de ${step} secondes`);
    forwardBtn.setAttribute("aria-label", `Avancer de ${step} secondes`);
  };
  applySeekStep();
  const unsubscribeSettings = useSettingsStore.subscribe((state, prev) => {
    if (state.mobileSeekStep !== prev.mobileSeekStep) applySeekStep();
  });

  // Les événements ArtPlayer arrivaient en décalage.
  const updatePlayIcon = () => {
    playBtn.innerHTML = art.video?.paused === false ? PAUSE_ICON : PLAY_ICON;
  };
  updatePlayIcon();
  art.video?.addEventListener("play", updatePlayIcon);
  art.video?.addEventListener("pause", updatePlayIcon);
  art.video?.addEventListener("playing", updatePlayIcon);

  // Sinon le clic synthétique atteint le calque vidéo d'ArtPlayer et bascule une seconde fois.
  const bindTap = (el, action) => {
    let lastRun = 0;
    const run = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastRun < 400) return; // anti double-déclenchement
      lastRun = now;
      action();
    };
    el.addEventListener("touchend", run, { passive: false });
    el.addEventListener("click", run);
  };
  bindTap(rewindBtn, () => seekBy(-mobileSeekStep()));
  bindTap(forwardBtn, () => seekBy(mobileSeekStep()));
  bindTap(playBtn, () => {
    if (art.video?.paused === false) art.pause();
    else art.play?.()?.catch?.(() => {});
  });

  // ---- x2 tant que le doigt reste appuyé à droite
  const speedHud = document.createElement("div");
  speedHud.className = "nartya-speedhud";
  speedHud.innerHTML = `${formatRate(HOLD_SPEED)}${FAST_ICON}`;
  host.appendChild(speedHud);
  let holdRateRestore = null;

  // `_holdRate` : VideoPlayer ne retient pas ce x2 comme vitesse choisie.
  const startHoldSpeed = () => {
    const video = art.video;
    if (!video) return;
    holdRateRestore = video.playbackRate || 1;
    art._holdRate = true;
    try {
      video.playbackRate = HOLD_SPEED;
    } catch (_) {}
    speedHud.style.opacity = "1";
  };

  const stopHoldSpeed = () => {
    if (holdRateRestore == null) return;
    const rate = holdRateRestore;
    holdRateRestore = null;
    art._holdRate = false;
    try {
      if (art.video) art.video.playbackRate = rate;
    } catch (_) {}
    speedHud.style.opacity = "0";
  };

  // ---- Menu vitesse et options : l'équivalent tactile du clic droit
  const quickMenu = document.createElement("div");
  quickMenu.className = "nartya-qm nartya-touch-ui";
  host.appendChild(quickMenu);
  let quickControl = null;
  let rateLabel = null;

  const renderQuickMenu = () => {
    const rate = art.video?.playbackRate || 1;
    const step = mobileSeekStep();
    const chip = (attr, value, label, active) =>
      `<button type="button" ${attr}="${value}" class="${active ? "is-active" : ""}">${label}</button>`;
    quickMenu.innerHTML =
      `<p class="nartya-qm-title">Vitesse</p><div class="nartya-qm-row">` +
      SPEED_STEPS.map((r) => chip("data-rate", r, formatRate(r), Math.abs(r - rate) < 0.001)).join("") +
      `</div><p class="nartya-qm-title">Avance rapide</p><div class="nartya-qm-row">` +
      MOBILE_SEEK_STEPS.map((s) => chip("data-step", s, `${s} s`, s === step)).join("") +
      `</div>`;
  };

  const closeQuickMenu = () => quickMenu.classList.remove("is-open");
  const toggleQuickMenu = () => {
    if (quickMenu.classList.contains("is-open")) {
      closeQuickMenu();
      return;
    }
    try {
      art.setting.show = false;
    } catch (_) {}
    renderQuickMenu();
    quickMenu.classList.add("is-open");
  };

  const onQuickPick = (event) => {
    const button = event.target.closest?.("button[data-rate], button[data-step]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    if (button.dataset.rate) {
      const rate = Number(button.dataset.rate);
      try {
        art.playbackRate = rate;
      } catch (_) {}
      try {
        if (art.video && art.video.playbackRate !== rate) art.video.playbackRate = rate;
      } catch (_) {}
    } else {
      useSettingsStore.getState().setSetting("mobileSeekStep", Number(button.dataset.step));
    }
    closeQuickMenu();
  };
  quickMenu.addEventListener("touchend", onQuickPick, { passive: false });
  quickMenu.addEventListener("click", onQuickPick);

  const updateRateLabel = () => {
    if (rateLabel) rateLabel.textContent = formatRate(art.video?.playbackRate || 1);
  };
  art.video?.addEventListener("ratechange", updateRateLabel);

  try {
    art.controls.add({
      name: "nartya-quick",
      position: "right",
      index: 6,
      html: `<span class="nartya-rate-label">${formatRate(art.video?.playbackRate || 1)}</span>`,
      click: () => toggleQuickMenu(),
      mounted: ($control) => {
        quickControl = $control;
        $control.setAttribute("aria-label", "Vitesse et options");
        rateLabel = $control.querySelector(".nartya-rate-label");
      },
    });
  } catch (_) {}

  // ---- Cadenas : bloque les contrôles et les gestes jusqu'au déverrouillage
  const lockLayer = document.createElement("div");
  lockLayer.className = "nartya-lock-layer";
  const unlockBtn = document.createElement("button");
  unlockBtn.type = "button";
  unlockBtn.className = "nartya-unlock";
  unlockBtn.innerHTML = `${UNLOCK_ICON}<span>Déverrouiller</span>`;
  lockLayer.appendChild(unlockBtn);
  let unlockHintTimer = null;

  const showUnlockHint = () => {
    unlockBtn.classList.add("is-visible");
    clearTimeout(unlockHintTimer);
    unlockHintTimer = setTimeout(() => unlockBtn.classList.remove("is-visible"), 2500);
  };

  const setLocked = (locked) => {
    host.classList.toggle("nartya-locked", locked);
    if (locked) {
      closeQuickMenu();
      try {
        art.setting.show = false;
        art.controls.show = false;
      } catch (_) {}
      host.appendChild(lockLayer);
      showUnlockHint();
      platform.haptic?.("light");
    } else {
      clearTimeout(unlockHintTimer);
      unlockBtn.classList.remove("is-visible");
      lockLayer.remove();
      try {
        art.controls.show = true;
      } catch (_) {}
    }
  };

  // Tout appui sur le calque est avalé : ni ArtPlayer ni nos gestes ne le voient.
  const swallowLocked = (event) => {
    if (unlockBtn.contains(event.target)) return;
    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
    if (event.type === "touchstart") showUnlockHint();
  };
  for (const type of ["touchstart", "touchmove", "touchend", "click", "dblclick", "contextmenu"]) {
    lockLayer.addEventListener(type, swallowLocked, { passive: false });
  }
  unlockBtn.addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
  bindTap(unlockBtn, () => setLocked(false));

  try {
    art.controls.add({
      name: "nartya-lock",
      position: "right",
      index: 5,
      html: `<i class="art-icon">${LOCK_ICON}</i>`,
      click: () => setLocked(true),
      mounted: ($control) => $control.setAttribute("aria-label", "Verrouiller l'écran"),
    });
  } catch (_) {}

  // Nos taps sont consommés au `touchend` : le `click` qui ferme les menus d'ArtPlayer ne part
  // jamais. Tout appui hors d'un menu le referme, sans rien faire d'autre.
  let tapClosedMenu = false;
  const closeMenusOnTouch = (event) => {
    const inside = (el) => !!el && el.contains(event.target);
    if (art.setting?.show && !inside(art.template?.$setting) && !inside(art.controls?.setting)) {
      art.setting.show = false;
      art.setting.render?.();
      tapClosedMenu = true;
    }
    if (art.contextmenu?.show && !inside(art.template?.$contextmenu)) {
      art.contextmenu.show = false;
      tapClosedMenu = true;
    }
    if (quickMenu.classList.contains("is-open") && !inside(quickMenu) && !inside(quickControl)) {
      closeQuickMenu();
      tapClosedMenu = true;
    }
  };

  const onTouchStart = (event) => {
    // Un second doigt pendant le x2 : le geste en cours continue.
    if (active && gestureMode === "speed") return;
    if (tapClosedMenu) {
      tapClosedMenu = false;
      active = false;
      return;
    }
    if (event.target.closest?.(".art-bottom, .art-control, .art-layers, .art-settings, .art-contextmenus, .nartya-center, .art-back-btn, .nartya-touch-ui")) {
      active = false;
      return;
    }
    if (event.touches.length !== 1) {
      active = false;
      return;
    }
    const touch = event.touches[0];
    active = true;
    gestureMode = null;
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = Date.now();
    startSide = sideAt(touch.clientX);
    startBrightness = brightness;
    startVolume = volume;
    startSeekTime = art.currentTime || 0;
    seekMediaKey = art._loadedMediaKey;
    clearHoldTimer();
    holdTimer = setTimeout(() => {
      if (!active || gestureMode !== null) return;
      if (startSide === 1 && art.video && !art.video.paused) {
        gestureMode = "speed";
        startHoldSpeed();
        platform.haptic?.("light");
        return;
      }
      if (!(art.duration > 0)) return;
      gestureMode = "seek";
      startSeekTime = art.currentTime || 0;
      seekMediaKey = art._loadedMediaKey;
      platform.haptic?.("light");
      art.notice.show = "Glissez pour avancer ou reculer";
    }, HOLD_TO_SEEK_DELAY);
  };

  const onTouchMove = (event) => {
    if (!active || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    if (gestureMode === "speed") {
      event.preventDefault();
      return;
    }
    if (gestureMode === "seek") {
      // L'épisode a changé pendant le geste : `startSeekTime` vaut pour l'ancien média.
      if (art._loadedMediaKey !== seekMediaKey) {
        active = false;
        gestureMode = null;
        return;
      }
      event.preventDefault();
      const rect = host.getBoundingClientRect();
      const duration = art.duration || 0;
      const target = clamp(
        startSeekTime + duration * (deltaX / Math.max(1, rect.width)) * SEEK_DRAG_RATIO,
        0,
        Math.max(0, duration - 1)
      );
      try {
        art.seek = target;
        art.emit("setBar", "played", duration ? target / duration : 0, event);
        art.notice.show = `${formatTime(target)} / ${formatTime(duration)}`;
      } catch (_) {}
      return;
    }
    if (gestureMode === null) {
      if (Math.abs(deltaY) > DRAG_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) && startSide === -1) {
        gestureMode = "brightness";
      } else if (Math.abs(deltaY) > DRAG_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) && startSide === 1) {
        gestureMode = "volume";
      } else if (Math.abs(deltaX) > DRAG_THRESHOLD || Math.abs(deltaY) > DRAG_THRESHOLD) {
        gestureMode = "ignore";
      }
      if (gestureMode !== null) clearHoldTimer();
    }
    if (gestureMode !== "brightness" && gestureMode !== "volume") return;
    event.preventDefault();
    const rect = host.getBoundingClientRect();
    if (gestureMode === "brightness") {
      brightness = clamp(startBrightness - deltaY / rect.height, 0.02, 1);
      platform.setBrightness(brightness);
      brightnessFill.style.height = `${brightness * 100}%`;
      brightnessIcon.innerHTML = sunIcon(brightness);
      brightnessHud.style.opacity = "1";
      clearTimeout(brightnessTimer);
      return;
    }

    volume = clamp(startVolume - deltaY / rect.height, 0, 1);
    const targetStep = volumeMax > 0 ? Math.round(volume * volumeMax) : null;
    if (targetStep === null || targetStep !== lastVolumeStep) {
      lastVolumeStep = targetStep ?? lastVolumeStep;
      platform.setVolume?.(volume);
    }
    showVolume(volume);
  };

  const onTouchEnd = (event) => {
    if (!active) return;
    active = false;
    clearHoldTimer();
    if (gestureMode === "speed") {
      stopHoldSpeed();
      gestureMode = null;
      if (event.cancelable) event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (event.type === "touchcancel") {
      gestureMode = null;
      return;
    }
    const duration = Date.now() - startTime;
    if (gestureMode === "brightness") {
      clearTimeout(brightnessTimer);
      brightnessTimer = setTimeout(() => {
        brightnessHud.style.opacity = "0";
      }, 600);
      return;
    }
    if (gestureMode === "volume") return;
    if (gestureMode === "seek") {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (gestureMode === "ignore" || duration >= TAP_DURATION) return;

    // Sinon la WebView fabrique un `click` ensuite.
    event.preventDefault();
    event.stopPropagation();
    const now = Date.now();
    if (
      startSide !== 0 &&
      now - lastTapTime < DOUBLE_TAP_DELAY &&
      lastTapSide === startSide
    ) {
      clearPendingTap();
      seekBy(startSide > 0 ? mobileSeekStep() : -mobileSeekStep());
      platform.haptic?.("light");
      lastTapTime = 0;
      lastTapSide = 0;
    } else {
      clearPendingTap();
      lastTapTime = now;
      lastTapSide = startSide;
      pendingTapTimer = setTimeout(() => {
        pendingTapTimer = null;
        lastTapTime = 0;
        lastTapSide = 0;
        art.controls?.toggle?.();
      }, DOUBLE_TAP_DELAY);
    }
  };

  // Filet contre les clics synthétiques : la capture passe avant le listener d'ArtPlayer.
  const onVideoClickCapture = (event) => {
    if (event.target !== art.video) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation?.();
  };
  const onVideoContextMenuCapture = (event) => {
    if (event.target !== art.video) return;
    event.preventDefault();
    event.stopPropagation();
  };

  // En capture : passe avant `onTouchStart`, qui ignore alors ce tap.
  host.addEventListener("touchstart", closeMenusOnTouch, { capture: true, passive: true });
  host.addEventListener("touchstart", onTouchStart, { passive: true });
  host.addEventListener("touchmove", onTouchMove, { passive: false });
  host.addEventListener("touchend", onTouchEnd, { passive: false });
  host.addEventListener("touchcancel", onTouchEnd, { passive: false });
  host.addEventListener("click", onVideoClickCapture, true);
  host.addEventListener("contextmenu", onVideoContextMenuCapture, true);

  return () => {
    host.removeEventListener("touchstart", closeMenusOnTouch, { capture: true });
    host.removeEventListener("touchstart", onTouchStart);
    host.removeEventListener("touchmove", onTouchMove);
    host.removeEventListener("touchend", onTouchEnd);
    host.removeEventListener("touchcancel", onTouchEnd);
    host.removeEventListener("click", onVideoClickCapture, true);
    host.removeEventListener("contextmenu", onVideoContextMenuCapture, true);
    host.classList.remove("nartya-mobile-player", "nartya-ios", "nartya-locked");
    stopHoldSpeed();
    unsubscribeSettings();
    clearTimeout(unlockHintTimer);
    art.video?.removeEventListener("ratechange", updateRateLabel);
    clearHoldTimer();
    clearPendingTap();
    clearTimeout(brightnessTimer);
    clearTimeout(volumeTimer);
    unsubscribeVolume?.();
    platform.captureVolumeButtons(false);
    platform.setBrightness(-1);
    art.video?.removeEventListener("play", updatePlayIcon);
    art.video?.removeEventListener("pause", updatePlayIcon);
    art.video?.removeEventListener("playing", updatePlayIcon);
    compositingGuard.remove();
    brightnessHud.remove();
    volumeHud.remove();
    centerCluster.remove();
    speedHud.remove();
    quickMenu.remove();
    lockLayer.remove();
  };
}

/**
 * Android : PiP natif en quittant l'app pendant la lecture, et bouton PiP. iOS : WebKit refuse le
 * PiP automatique depuis une lecture intégrée ; hors PiP, la sortie de l'app met en pause.
 */
export function setupPictureInPicture(art) {
  const host = art?.template?.$player;
  const video = art?.template?.$video;
  if (!host || !video || typeof document === "undefined") return () => {};
  const disposers = [];
  const listen = (target, event, handler) => {
    target.addEventListener(event, handler);
    disposers.push(() => target.removeEventListener(event, handler));
  };

  const pip = platform.nativePip;
  if (pip) {
    const sync = () =>
      pip.setAuto({
        enabled: !video.paused && !video.ended,
        width: video.videoWidth || 16,
        height: video.videoHeight || 9,
      });
    for (const event of ["playing", "pause", "ended", "loadedmetadata", "emptied"]) {
      listen(video, event, sync);
    }
    disposers.push(
      pip.onChange(({ active, dismissed }) => {
        host.classList.toggle("nartya-pip", !!active);
        // Fenêtre fermée par sa croix : la lecture s'arrête avec elle.
        if (dismissed) art.pause();
      }),
    );
    try {
      art.controls.add({
        name: "native-pip",
        position: "right",
        index: 40,
        html: art.icons.pip.cloneNode(true),
        click: () => void pip.enter(),
      });
    } catch (_) {}
    disposers.push(() => {
      pip.setAuto({ enabled: false });
      host.classList.remove("nartya-pip");
    });
  } else if (platform.os === "ios") {
    // Le mode audio d'arrière-plan, requis par le PiP, laisserait sinon le son continuer.
    listen(document, "visibilitychange", () => {
      if (!document.hidden || video.paused) return;
      if (video.webkitPresentationMode === "picture-in-picture" || document.pictureInPictureElement) return;
      art.pause();
    });
  }

  // Glissement vers le bas sur le lecteur → active le mode Picture-in-Picture (bureau et mobile).
  const canWebPip =
    typeof document.pictureInPictureEnabled === "boolean" &&
    document.pictureInPictureEnabled &&
    typeof video.requestPictureInPicture === "function";
  if (pip || canWebPip) {
    const SWIPE_THRESHOLD_PX = 85;
    const SHOW_HINT_PX = 28;
    const hint = document.createElement("div");
    hint.style.cssText =
      "position:absolute;top:16px;left:50%;transform:translate(-50%,-8px);z-index:60;" +
      "pointer-events:none;opacity:0;transition:opacity 140ms ease,transform 140ms ease;" +
      "padding:6px 12px;border-radius:999px;background:rgba(18,16,24,0.88);" +
      "border:1px solid rgba(255,255,255,0.16);color:#fff;font-size:12px;font-weight:600;" +
      "backdrop-filter:blur(8px);white-space:nowrap;";
    host.appendChild(hint);
    disposers.push(() => hint.remove());

    let drag = null;
    const hideHint = () => {
      hint.style.opacity = "0";
      hint.style.transform = "translate(-50%,-8px)";
    };
    const triggerPip = () => {
      if (pip) {
        void pip.enter();
        return;
      }
      if (document.pictureInPictureElement === video) {
        document.exitPictureInPicture?.().catch(() => {});
      } else {
        video.requestPictureInPicture?.().catch(() => {});
      }
    };

    listen(host, "pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target?.closest?.(".art-bottom, .art-setting, .art-info, .art-control, button, input, a")) {
        return;
      }
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ready: false };
    });

    listen(host, "pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (dy < 0 || Math.abs(dx) > Math.max(40, dy * 0.7)) {
        drag.ready = false;
        hideHint();
        return;
      }
      if (dy >= SHOW_HINT_PX) {
        drag.ready = dy >= SWIPE_THRESHOLD_PX;
        hint.textContent = drag.ready
          ? "Relâcher pour passer en Picture-in-Picture"
          : "Glisser vers le bas pour Picture-in-Picture";
        hint.style.opacity = "1";
        hint.style.transform = "translate(-50%,0)";
      }
    });

    const finishDrag = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const shouldEnter = drag.ready;
      drag = null;
      hideHint();
      if (shouldEnter) triggerPip();
    };
    listen(host, "pointerup", finishDrag);
    listen(host, "pointercancel", finishDrag);
  }

  return () => disposers.forEach((dispose) => dispose());
}
