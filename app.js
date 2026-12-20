(() => {
  const cfg = window.WEDDING_CONFIG;
  const DEFAULT_DURATIONS = [16.4, 7.8, 8.0, 20.8, 7.04];
  const STATIC_SCENE1_DURATION = 5.8;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cinemaFrame = document.querySelector(".cinema-frame");

  function syncViewportLayout() {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--app-height", `${window.innerHeight}px`);

    const vw = Math.max(1, (cinemaFrame && cinemaFrame.clientWidth) || window.innerWidth);
    const vh = Math.max(1, (cinemaFrame && cinemaFrame.clientHeight) || window.innerHeight);
    const clampNum = (lo, v, hi) => Math.max(lo, Math.min(hi, v));

    // Unified 9:16 cover stage (360 x 640 design space)
    const coverScale = Math.max(vw / 360, vh / 640);
    const worldW = 360 * coverScale;
    const worldH = 640 * coverScale;
    const u = coverScale;
    const overflowX = Math.max(0, worldW - vw);
    const overflowY = Math.max(0, worldH - vh);
    const cropX = overflowX * 0.5;
    const cropY = overflowY * 0.5;
    const s1CropY = overflowY * 0.25;

    // Scene 2 left-safe world lock & chalkboard typography lock
    const s2Left = -Math.min(overflowX * 0.18, worldW * 0.035);
    const s2Top = -cropY;
    const s2VisibleLeft = Math.abs(s2Left) + 0.035 * worldW;
    const s2BoardLeft = s2VisibleLeft + 10 * u;
    const s2BoardRight = 0.452 * worldW;
    const s2BoardW = Math.max(76, s2BoardRight - s2BoardLeft);
    const chalkU = Math.min(u, s2BoardW / 146);

    // Scene 1 world-locked viewport-clamped labels
    const s1NameSize = clampNum(31, 36.5 * Math.min(u, vw / 350), 44);
    const s1GroomEstW = s1NameSize * 2.95 + 16;
    const s1BrideEstW = s1NameSize * 2.15 + 16;
    const s1GroomLeft = clampNum(
      vw * 0.56,
      0.595 * worldW - cropX,
      Math.max(vw * 0.56, vw - s1GroomEstW - 14)
    );
    const s1GroomTop = clampNum(52, 0.388 * worldH - s1CropY, Math.max(52, vh - 128));
    const s1BrideRightEdge = clampNum(s1BrideEstW + 14, 0.372 * worldW - cropX, vw * 0.43);
    const s1BrideRight = Math.max(vw * 0.56, vw - s1BrideRightEdge);
    const s1BrideTop = clampNum(52, 0.415 * worldH - s1CropY, Math.max(52, vh - 128));
    const s1IntroTop = clampNum(46, 0.145 * worldH - s1CropY, 136);
    const s1OutroTop = clampNum(48, 0.175 * worldH - s1CropY, 152);

    // Scene 3 & Scene 4 landmark-locked overlays
    const s3Top = clampNum(46, 0.135 * worldH - cropY, 128);
    const s4TitleTop = clampNum(46, 0.165 * worldH - cropY, 152);
    const s4MinTop = vh < 580 ? 34 : vh < 660 ? 44 : 48;
    const s4GroomSkyBottom = 0.296 * worldH - cropY;
    const s4BrideSkyBottom = 0.296 * worldH - cropY;
    const isCompactSky = s4BrideSkyBottom - s4MinTop < 152;
    const isShortCover = vh < 600;
    const estCardH = vh < 560 ? 92 : isCompactSky ? 104 : 140;
    const slackRatio = vh < 580 ? 0.56 : 0.62;
    const s4GroomTop = clampNum(
      s4MinTop,
      s4MinTop + Math.max(0, s4GroomSkyBottom - s4MinTop - estCardH) * slackRatio,
      Math.max(s4MinTop, s4GroomSkyBottom - estCardH)
    );
    const s4BrideTop = clampNum(
      s4MinTop,
      s4MinTop + Math.max(0, s4BrideSkyBottom - s4MinTop - estCardH) * slackRatio,
      Math.max(s4MinTop, s4BrideSkyBottom - estCardH)
    );
    const coverGateArchY = 0.33 * worldH - s1CropY;
    const coverPadTop = clampNum(24, coverGateArchY * (isShortCover ? 0.22 : 0.34), 116);

    rootStyle.setProperty("--world-w", `${worldW.toFixed(2)}px`);
    rootStyle.setProperty("--world-h", `${worldH.toFixed(2)}px`);
    rootStyle.setProperty("--crop-x", `${cropX.toFixed(2)}px`);
    rootStyle.setProperty("--crop-y", `${cropY.toFixed(2)}px`);
    rootStyle.setProperty("--s1-crop-y", `${s1CropY.toFixed(2)}px`);
    rootStyle.setProperty("--s2-left", `${s2Left.toFixed(2)}px`);
    rootStyle.setProperty("--s2-top", `${s2Top.toFixed(2)}px`);
    rootStyle.setProperty("--s2-board-left", `${s2BoardLeft.toFixed(2)}px`);
    rootStyle.setProperty("--s2-board-w", `${s2BoardW.toFixed(2)}px`);
    rootStyle.setProperty("--chalk-kicker-size", `${(21.2 * chalkU).toFixed(2)}px`);
    rootStyle.setProperty("--chalk-copy-size", `${(17.2 * chalkU).toFixed(2)}px`);
    rootStyle.setProperty("--s2-board-pad-y", `${(3 * chalkU).toFixed(2)}px`);
    rootStyle.setProperty("--s2-board-pad-x", `${(4 * chalkU).toFixed(2)}px`);
    rootStyle.setProperty("--s1-name-size", `${s1NameSize.toFixed(2)}px`);
    rootStyle.setProperty("--s1-groom-left", `${s1GroomLeft.toFixed(2)}px`);
    rootStyle.setProperty("--s1-groom-top", `${s1GroomTop.toFixed(2)}px`);
    rootStyle.setProperty("--s1-bride-right", `${s1BrideRight.toFixed(2)}px`);
    rootStyle.setProperty("--s1-bride-top", `${s1BrideTop.toFixed(2)}px`);
    rootStyle.setProperty("--s1-intro-top", `${s1IntroTop.toFixed(2)}px`);
    rootStyle.setProperty("--s1-outro-top", `${s1OutroTop.toFixed(2)}px`);
    rootStyle.setProperty("--s3-top", `${s3Top.toFixed(2)}px`);
    rootStyle.setProperty("--s4-title-top", `${s4TitleTop.toFixed(2)}px`);
    rootStyle.setProperty("--s4-groom-top", `${s4GroomTop.toFixed(2)}px`);
    rootStyle.setProperty("--s4-bride-top", `${s4BrideTop.toFixed(2)}px`);
    rootStyle.setProperty("--cover-pad-top", `${coverPadTop.toFixed(2)}px`);

    if (cinemaFrame) {
      cinemaFrame.classList.toggle("is-compact-sky", isCompactSky);
      cinemaFrame.classList.toggle("is-short-cover", isShortCover);
    }
  }
  syncViewportLayout();
  window.requestAnimationFrame(syncViewportLayout);
  window.addEventListener("resize", syncViewportLayout, { passive: true });
  window.addEventListener("orientationchange", syncViewportLayout, { passive: true });
  window.addEventListener("load", syncViewportLayout, { passive: true });
  if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", syncViewportLayout, { passive: true });
  }

  // DOM References
  const coverGate = document.getElementById("coverGate");
  const guestNameEl = document.getElementById("guestName");
  const coverLoader = document.getElementById("coverLoader");
  const loaderFill = document.getElementById("loaderFill");
  const loaderPercent = document.getElementById("loaderPercent");
  const openStoryBtn = document.getElementById("openStoryBtn");
  const openLightModeBtn = document.getElementById("openLightModeBtn");

  const storyStage = document.getElementById("storyStage");
  const gsapStage = document.getElementById("gsapStage");
  const storyVideo = document.getElementById("storyVideo");
  const particleCanvas = document.getElementById("particleCanvas");
  const bgmAudio = document.getElementById("bgmAudio");

  const storyProgress = document.querySelector(".story-progress");
  const stageControls = document.querySelector(".stage-controls");

  const allScenes = Array.from(document.querySelectorAll(".scene"));
  const allProgressSegs = Array.from(document.querySelectorAll(".progress-seg"));

  const activeEntries = [];
  allScenes.forEach((sceneEl, origIdx) => {
    const mediaCfg = (cfg.sceneMedia && cfg.sceneMedia[origIdx]) || {};
    const segEl = allProgressSegs[origIdx] || null;
    if (mediaCfg.enabled === false) {
      sceneEl.classList.add("is-hidden");
      if (segEl) segEl.classList.add("is-hidden");
      return;
    }
    const duration =
      Number(mediaCfg.duration) > 0
        ? Number(mediaCfg.duration)
        : DEFAULT_DURATIONS[origIdx] || 8;
    activeEntries.push({
      origIdx,
      sceneEl,
      segEl,
      fillEl: segEl ? segEl.querySelector(".progress-fill") : null,
      mediaCfg,
      duration,
    });
  });

  const scenes = activeEntries.map((e) => e.sceneEl);
  const progressSegs = activeEntries.map((e) => e.segEl).filter(Boolean);
  const progressFills = activeEntries.map((e) => e.fillEl).filter(Boolean);
  const SCENE_COUNT = activeEntries.length;
  const CROSSFADE_DUR = 1.15;
  let SCENE_DURATIONS = activeEntries.map((e) => e.duration);
  let SCENE_STARTS = [];
  let TOTAL_DURATION = 0;
  let DEFAULT_SCENE_FADE_STARTS = [];
  let sceneVideoOrigin = [];

  function recomputeTimelineMetrics() {
    SCENE_DURATIONS = activeEntries.map((e, idx) => {
      const has25dStage = Boolean(e.sceneEl && e.sceneEl.querySelector(".s1-stage"));
      return e.origIdx === 0 && !sceneHasVideo[idx] && !has25dStage ? STATIC_SCENE1_DURATION : e.duration;
    });
    SCENE_STARTS = SCENE_DURATIONS.reduce((acc, dur, idx) => {
      acc.push(idx === 0 ? 0 : acc[idx - 1] + SCENE_DURATIONS[idx - 1]);
      return acc;
    }, []);
    TOTAL_DURATION = SCENE_DURATIONS.reduce((sum, d) => sum + d, 0);
    DEFAULT_SCENE_FADE_STARTS = SCENE_STARTS.map((s, idx) =>
      idx > 0 ? Math.max(0, s - CROSSFADE_DUR) : 0
    );
    sceneVideoOrigin = [...DEFAULT_SCENE_FADE_STARTS];
  }

  function resetSceneVideoOrigins(directIdx = -1) {
    for (let i = 0; i < SCENE_COUNT; i += 1) {
      sceneVideoOrigin[i] = i === directIdx ? SCENE_STARTS[i] : DEFAULT_SCENE_FADE_STARTS[i];
    }
  }

  const tapPrevBtn = document.getElementById("tapPrevBtn");
  const tapNextBtn = document.getElementById("tapNextBtn");

  const togglePlayBtn = document.getElementById("togglePlayBtn");
  const iconPause = togglePlayBtn.querySelector(".icon-pause");
  const iconPlay = togglePlayBtn.querySelector(".icon-play");
  const audioBtn = document.getElementById("audioBtn");
  const endingAudioBtn = document.getElementById("endingAudioBtn");
  const audioButtons = [audioBtn, endingAudioBtn].filter(Boolean);
  const openDetailsBtn = document.getElementById("openDetailsBtn");

  const detailsSheet = document.getElementById("detailsSheet");
  const endingBg = detailsSheet.querySelector(".ending-bg");
  const endingBackdrop = detailsSheet.querySelector(".ending-backdrop");
  const endingContent = detailsSheet.querySelector(".slot-ending-paper");
  const endingCardInner = detailsSheet.querySelector(".ending-card-inner");
  const endingActions = detailsSheet.querySelector(".ending-actions");
  const backToStoryBtn = document.getElementById("backToStoryBtn");
  const mapsLink = document.getElementById("mapsLink");

  const AUDIO_START_SEC =
    cfg.audioStartSec !== undefined && cfg.audioStartSec !== null && Number(cfg.audioStartSec) >= 0
      ? Number(cfg.audioStartSec)
      : 0;
  const AUDIO_FADE_IN_SEC = Number(cfg.audioFadeInSec) > 0 ? Number(cfg.audioFadeInSec) : 3.0;
  const AUDIO_TARGET_VOL =
    Number(cfg.audioVolume) > 0 && Number(cfg.audioVolume) <= 1 ? Number(cfg.audioVolume) : 0.85;

  function getNetworkProfile() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return "fast";
    if (conn.saveData) return "very-slow";
    const eff = conn.effectiveType || "";
    const dl = typeof conn.downlink === "number" && conn.downlink > 0 ? conn.downlink : null;

    if (eff === "slow-2g" || eff === "2g" || (dl !== null && dl < 0.35)) {
      return "very-slow";
    }
    if (eff === "3g" || (dl !== null && dl < 1.2)) {
      return "moderate";
    }
    return "fast";
  }

  const networkProfile = getNetworkProfile();
  const slowNetworkMode = networkProfile === "very-slow";

  let masterTl = null;
  let detailsTransitionTl = null;
  let lastVideoSyncTs = 0;
  let lastSyncedSceneIdx = -1;
  let lastScene1PostDelay = false;
  let particlesActive = false;
  let particleRaf = null;
  let isPaused = false;
  let isHoldingPause = false;
  let audioPlaying = false;
  let audioStartedOnce = false;
  let audioStarting = false;
  let userMutedAudio = false;
  let wasPausedByHidden = false;
  let audioCtx = null;
  let audioGainNode = null;
  let audioVolTween = null;
  let audioFadeTimeout = null;
  let assetsReady = false;
  let preloadStarted = false;
  let lightModeActive = false;
  let activePreloadAbort = null;
  let lightModeOfferTimer = null;
  let readyPromise = Promise.resolve();
  const createdBlobUrls = [];
  const lastProgressVals = new Array(SCENE_COUNT).fill(-1);
  const sceneVideos = new Array(SCENE_COUNT).fill(null);
  let scene1IntroVideo = null;
  let scene1IntroRate = 1;
  let scene0UnlockPending = false;
  const sceneVideoRates = new Array(SCENE_COUNT).fill(1);
  const sceneVideoDelays = new Array(SCENE_COUNT).fill(0);
  const sceneHasVideo = new Array(SCENE_COUNT).fill(false);
  const sceneHideOverlay = new Array(SCENE_COUNT).fill(false);
  const sceneFallbackInFlight = new Array(SCENE_COUNT).fill(false);

  recomputeTimelineMetrics();

  function focusQuietly(el) {
    if (!el || typeof el.focus !== "function") return;
    try {
      el.focus({ preventScroll: true });
    } catch (_) {
      try {
        el.focus();
      } catch (__) {}
    }
  }

  /* -------------------------------------------------------
     1. Helper Ikon Play/Pause & Audio Ease-In Engine
     ------------------------------------------------------- */
  function setPlayButtonState(paused) {
    isPaused = paused;
    iconPause.classList.toggle("is-hidden", paused);
    iconPlay.classList.toggle("is-hidden", !paused);
    togglePlayBtn.setAttribute("aria-label", paused ? "Lanjutkan cerita" : "Jeda cerita");
    togglePlayBtn.setAttribute("title", paused ? "Lanjut" : "Jeda");
  }

  function setAudioButtonState(playing) {
    audioPlaying = playing;
    audioButtons.forEach((btn) => {
      const onIcon = btn.querySelector(".icon-sound-on");
      const offIcon = btn.querySelector(".icon-sound-off");
      if (onIcon) onIcon.classList.toggle("is-hidden", !playing);
      if (offIcon) offIcon.classList.toggle("is-hidden", playing);
      btn.setAttribute("aria-label", playing ? "Matikan musik latar" : "Nyalakan musik latar");
      btn.setAttribute("title", playing ? "Musik: On" : "Musik: Off");
    });
  }

  function ensureAudioGraph() {
    if (audioGainNode) return;
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (!isHttp) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;

    try {
      audioCtx = new Ctx();
      const source = audioCtx.createMediaElementSource(bgmAudio);
      audioGainNode = audioCtx.createGain();
      audioGainNode.gain.setValueAtTime(0, audioCtx.currentTime);
      source.connect(audioGainNode);
      audioGainNode.connect(audioCtx.destination);
    } catch (_) {
      audioCtx = null;
      audioGainNode = null;
    }
  }

  function setAudioGainImmediate(val) {
    if (audioCtx && audioGainNode) {
      const now = audioCtx.currentTime;
      audioGainNode.gain.cancelScheduledValues(now);
      audioGainNode.gain.setValueAtTime(val, now);
    } else {
      bgmAudio.volume = val;
    }
  }

  function rampAudioVolume(fromVal, toVal, durationSec, onDone) {
    if (audioFadeTimeout) {
      window.clearTimeout(audioFadeTimeout);
      audioFadeTimeout = null;
    }
    if (audioVolTween) {
      audioVolTween.kill();
      audioVolTween = null;
    }

    if (audioCtx && audioGainNode) {
      audioCtx.resume().catch(() => {});
      const steps = 64;
      const curve = new Float32Array(steps);
      const rampingUp = toVal >= fromVal;
      for (let i = 0; i < steps; i += 1) {
        const t = i / (steps - 1);
        const eased = rampingUp ? t * t : 1 - (1 - t) * (1 - t);
        curve[i] = fromVal + (toVal - fromVal) * eased;
      }
      const now = audioCtx.currentTime;
      const dur = Math.max(0.05, durationSec);
      audioGainNode.gain.cancelScheduledValues(now);
      audioGainNode.gain.setValueAtTime(fromVal, now);
      audioGainNode.gain.setValueCurveAtTime(curve, now, dur);
      if (typeof onDone === "function") {
        audioFadeTimeout = window.setTimeout(() => {
          audioFadeTimeout = null;
          onDone();
        }, dur * 1000 + 30);
      }
      return;
    }

    bgmAudio.volume = fromVal;
    if (typeof window.gsap !== "undefined") {
      audioVolTween = window.gsap.to(bgmAudio, {
        volume: toVal,
        duration: Math.max(0.05, durationSec),
        ease: toVal >= fromVal ? "power2.in" : "power2.out",
        onComplete: () => {
          audioVolTween = null;
          if (typeof onDone === "function") onDone();
        },
      });
    } else {
      bgmAudio.volume = toVal;
      if (typeof onDone === "function") onDone();
    }
  }

  function startBackgroundAudio(fromInitialOffset = true) {
    if (!cfg.audioSrc || audioStarting) return;
    if (!bgmAudio.getAttribute("src")) {
      bgmAudio.src = cfg.audioSrc;
      bgmAudio.load();
    }
    bgmAudio.loop = true;
    ensureAudioGraph();
    setAudioGainImmediate(0);

    const isInitialStart = fromInitialOffset && !audioStartedOnce;
    const targetStart =
      bgmAudio.duration && Number.isFinite(bgmAudio.duration)
        ? Math.min(AUDIO_START_SEC, Math.max(0, bgmAudio.duration - 1))
        : AUDIO_START_SEC;

    if (isInitialStart && bgmAudio.readyState >= 1 && (targetStart > 0 || bgmAudio.currentTime > 0.1)) {
      bgmAudio.currentTime = targetStart;
    }

    audioStarting = true;
    const playPromise = bgmAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          audioStarting = false;
          if (isInitialStart) {
            if (bgmAudio.readyState >= 1 && Math.abs(bgmAudio.currentTime - targetStart) > 1.5) {
              bgmAudio.currentTime = targetStart;
            }
            audioStartedOnce = true;
            rampAudioVolume(0, AUDIO_TARGET_VOL, AUDIO_FADE_IN_SEC);
          } else {
            rampAudioVolume(0, AUDIO_TARGET_VOL, 0.6);
          }
          setAudioButtonState(true);
        })
        .catch(() => {
          audioStarting = false;
          setAudioButtonState(false);
        });
    } else {
      audioStarting = false;
    }
  }

  function toggleBackgroundAudio() {
    if (!bgmAudio.src) return;
    if (audioPlaying) {
      userMutedAudio = true;
      setAudioButtonState(false);
      rampAudioVolume(AUDIO_TARGET_VOL, 0, 0.35, () => {
        bgmAudio.pause();
      });
    } else {
      userMutedAudio = false;
      startBackgroundAudio(!audioStartedOnce);
    }
  }

  /* -------------------------------------------------------
     2. Bind data konfigurasi, meta tab browser & nama tamu
     ------------------------------------------------------- */
  function resolveActiveEventKey() {
    const params = new URLSearchParams(window.location.search);
    const acara = (params.get("acara") || "").trim().toLowerCase();
    if (acara === "nm" || acara === "ngunduh-mantu" || acara === "ngunduhmantu") {
      return "ngunduhMantu";
    }
    if (acara === "resepsi") {
      return "resepsi";
    }
    const metaEl = document.querySelector('meta[name="invitation-event"]');
    const metaVal = metaEl ? (metaEl.getAttribute("content") || "").trim() : "";
    if (metaVal === "ngunduhMantu") {
      return "ngunduhMantu";
    }
    const pathname = window.location.pathname || "/";
    if (/^\/nm(?:\/|$)/i.test(pathname)) {
      return "ngunduhMantu";
    }
    return "resepsi";
  }

  function hydrateConfig() {
    const activeKey = resolveActiveEventKey();
    const isNgunduhMantu = activeKey === "ngunduhMantu";
    const fallbackTitle = isNgunduhMantu ? "Ngunduh Mantu" : "Resepsi";
    const activeEvent = (isNgunduhMantu ? cfg.event.ngunduhMantu : cfg.event.resepsi) || {
      title: fallbackTitle,
      dateLabel: cfg.event.dateLabel,
      timeLabel: cfg.event.timeLabel,
      locationLabel: cfg.event.locationLabel,
      mapsUrl: cfg.event.mapsUrl,
    };
    const eventTitle = activeEvent.title || fallbackTitle;
    const eventDate = activeEvent.dateLabel || cfg.event.dateLabel;
    const eventTime = activeEvent.timeLabel || cfg.event.timeLabel;
    const eventLocation = activeEvent.locationLabel || cfg.event.locationLabel;
    const eventMapsUrl = activeEvent.mapsUrl || cfg.event.mapsUrl;

    const map = {
      dateLabel: eventDate,
      timeLabel: eventTime,
      locationLabel: eventLocation,
      eventTitle,
      eventDate,
      eventTime,
      eventLocation,
      groomFull: cfg.groom.fullName,
      groomRelation: cfg.groom.relation,
      groomFather: cfg.groom.father,
      groomMother: cfg.groom.mother,
      brideFull: cfg.bride.fullName,
      brideRelation: cfg.bride.relation,
      brideFather: cfg.bride.father,
      brideMother: cfg.bride.mother,
    };

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (map[key]) {
        el.textContent = map[key];
      }
    });

    const coupleLabel = `${cfg.groom.nick} & ${cfg.bride.nick}`;
    const eventSummary = [eventDate, eventTime, eventLocation].filter(Boolean).join(" · ");
    const pageTitle = isNgunduhMantu
      ? `Ngunduh Mantu ${coupleLabel}`
      : `The Wedding of ${coupleLabel}`;
    const pageDescription = isNgunduhMantu
      ? `Undangan Ngunduh Mantu ${coupleLabel} — ${eventSummary}.`
      : `Undangan pernikahan ${coupleLabel} — ${eventSummary}.`;
    document.title = `${pageTitle} — ${eventDate}`;

    const setMetaContent = (selector, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    };
    setMetaContent('meta[name="description"]', pageDescription);
    setMetaContent('meta[property="og:title"]', pageTitle);
    setMetaContent('meta[property="og:description"]', eventSummary);
    setMetaContent('meta[name="twitter:title"]', pageTitle);
    setMetaContent('meta[name="twitter:description"]', eventSummary);

    if (mapsLink) {
      mapsLink.href = eventMapsUrl;
      mapsLink.setAttribute("aria-label", `Buka lokasi ${eventTitle} di Google Maps`);
    }

    const params = new URLSearchParams(window.location.search);
    const to = (params.get("to") || "").trim();
    if (to) {
      guestNameEl.textContent = to.slice(0, 60);
    }

    if (cfg.audioSrc) {
      bgmAudio.loop = true;
      audioButtons.forEach((btn) => btn.classList.remove("is-hidden"));
      setAudioButtonState(false);
    }
  }

  /* -------------------------------------------------------
     3. Partikel ringan debu cahaya siang & daun hijau tipis
     ------------------------------------------------------- */
  function initParticles() {
    if (prefersReducedMotion || !particleCanvas) return;
    const ctx = particleCanvas.getContext("2d");
    const items = [];
    const count = 18;

    function resize() {
      particleCanvas.width = particleCanvas.clientWidth || 390;
      particleCanvas.height = particleCanvas.clientHeight || 844;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i += 1) {
      const isLeaf = i < 4;
      const isPetalSlot = i < 7;
      items.push({
        isLeaf,
        isPetalSlot,
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        size: isPetalSlot ? 3.5 + Math.random() * 2.5 : 1.0 + Math.random() * 1.6,
        vx: isPetalSlot ? 0.22 + Math.random() * 0.3 : (Math.random() - 0.5) * 0.16,
        vy: isPetalSlot ? 0.38 + Math.random() * 0.42 : -0.12 - Math.random() * 0.18,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        alpha: isPetalSlot ? 0.28 + Math.random() * 0.22 : 0.26 + Math.random() * 0.34,
      });
    }

    let lastTick = 0;

    function tick(now) {
      if (!particlesActive || document.hidden) {
        particleRaf = null;
        return;
      }
      if (isPaused || isHoldingPause) {
        particleRaf = window.requestAnimationFrame(tick);
        return;
      }
      if (typeof now === "number" && now - lastTick < 32) {
        particleRaf = window.requestAnimationFrame(tick);
        return;
      }
      lastTick = now || performance.now();
      const w = particleCanvas.width;
      const h = particleCanvas.height;
      ctx.clearRect(0, 0, w, h);

      const activeIdx = getCurrentSceneIndex();
      const isWeddingScene = Boolean(activeEntries[activeIdx] && activeEntries[activeIdx].origIdx === 3);

      for (const p of items) {
        const useDriftDown = isWeddingScene ? p.isPetalSlot : p.isLeaf;
        p.x += p.vx;
        p.y += useDriftDown ? Math.abs(p.vy) : p.vy;
        p.angle += p.spin;

        if (useDriftDown && p.y > h + 16) {
          p.y = -12;
          p.x = Math.random() * w;
        } else if (!useDriftDown && p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x > w + 16) p.x = -12;
        if (p.x < -16) p.x = w + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        if (isWeddingScene && p.isPetalSlot) {
          ctx.globalAlpha = Math.min(0.72, p.alpha * 1.35);
          ctx.rotate(p.angle);
          ctx.fillStyle = "#FFFDF7";
          ctx.strokeStyle = "#E8DEC9";
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (p.isLeaf) {
          ctx.globalAlpha = p.alpha;
          ctx.rotate(p.angle);
          ctx.fillStyle = "#5F9C72";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      particleRaf = window.requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && particlesActive && !particleRaf) {
        tick();
      }
    });

    particleCanvas._start = () => {
      particlesActive = true;
      if (!particleRaf) tick();
    };
    particleCanvas._stop = () => {
      particlesActive = false;
      if (particleRaf) {
        window.cancelAnimationFrame(particleRaf);
        particleRaf = null;
      }
    };
  }

  function startParticles() {
    if (particleCanvas && particleCanvas._start) particleCanvas._start();
  }

  function stopParticles() {
    if (particleCanvas && particleCanvas._stop) particleCanvas._stop();
  }

  /* -------------------------------------------------------
     4. Progress bar helper (5 segmen sesuai durasi adegan V2)
     ------------------------------------------------------- */
  function updateProgressBars(currentTime) {
    progressFills.forEach((fill, idx) => {
      const start = SCENE_STARTS[idx];
      const dur = SCENE_DURATIONS[idx];
      const local = Math.max(0, Math.min(1, (currentTime - start) / dur));
      const rounded = Math.round(local * 1000) / 1000;
      if (lastProgressVals[idx] !== rounded) {
        lastProgressVals[idx] = rounded;
        fill.style.transform = `scaleX(${rounded})`;
      }
    });
  }

  function getCurrentSceneIndex() {
    let t = 0;
    if (cfg.storyMode === "video" && storyVideo.duration) {
      t = (storyVideo.currentTime / storyVideo.duration) * TOTAL_DURATION;
    } else if (masterTl) {
      t = masterTl.time();
    }
    for (let i = SCENE_COUNT - 1; i >= 0; i -= 1) {
      if (t >= SCENE_STARTS[i] - 0.05) {
        return i;
      }
    }
    return 0;
  }

  /* -------------------------------------------------------
     5. Hybrid Scene Setup & Video Sinkronisasi Timeline
     ------------------------------------------------------- */
  function setupHybridScenes() {
    if (cfg.storyMode === "video") return;

    scenes.forEach((scene, idx) => {
      const mediaCfg = activeEntries[idx].mediaCfg;
      const img = scene.querySelector(".scene-img");
      const delay = Number(mediaCfg.videoDelay) > 0 ? Number(mediaCfg.videoDelay) : 0;
      sceneVideoDelays[idx] = delay;
      sceneHideOverlay[idx] = Boolean(mediaCfg.hideOverlay);

      if (mediaCfg.video && !slowNetworkMode) {
        const rate = Number(mediaCfg.playbackRate) > 0 ? Number(mediaCfg.playbackRate) : 1;
        const video = document.createElement("video");
        video.className = "scene-video";
        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;
        video.defaultPlaybackRate = rate;
        video.playbackRate = rate;
        video.playsInline = true;
        video.preload = "auto";
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.dataset.videoSrc = mediaCfg.video;
        video.addEventListener("playing", () => {
          if (
            idx === 0 &&
            scene1IntroVideo &&
            sceneVideoDelays[0] > 0 &&
            (!masterTl || masterTl.time() < 1.0)
          ) {
            return;
          }
          video.classList.add("is-video-ready");
        });
        video.addEventListener("error", () => {
          const curSrc = video.getAttribute("src") || "";
          if (!curSrc || curSrc.indexOf("blob:") === 0) return;
          fallbackSceneToImage(idx);
        });

        // Base photo ALWAYS stays visible underneath the video so weak signals never show blank navy
        if (img && img.parentNode) {
          img.classList.remove("is-hidden");
          img.parentNode.insertBefore(video, img.nextSibling);
        } else {
          scene.prepend(video);
        }

        // Opsi 1A hook: jika Scene 1 memiliki introVideo (clip_01a.mp4), pasang di atas clip_01b.mp4
        if (idx === 0 && mediaCfg.introVideo && delay > 0) {
          const introRate = Number(mediaCfg.introPlaybackRate) > 0 ? Number(mediaCfg.introPlaybackRate) : 1;
          const introV = document.createElement("video");
          introV.className = "scene-video scene1-still";
          introV.muted = true;
          introV.defaultMuted = true;
          introV.volume = 0;
          introV.defaultPlaybackRate = introRate;
          introV.playbackRate = introRate;
          introV.playsInline = true;
          introV.preload = "auto";
          introV.setAttribute("muted", "");
          introV.setAttribute("playsinline", "");
          introV.setAttribute("webkit-playsinline", "");
          introV.dataset.videoSrc = mediaCfg.introVideo;
          const revealIntro = () => introV.classList.add("is-video-ready");
          introV.addEventListener("loadeddata", revealIntro);
          introV.addEventListener("playing", revealIntro);
          introV.addEventListener("error", () => {
            const curSrc = introV.getAttribute("src") || "";
            if (!curSrc || curSrc.indexOf("blob:") === 0) return;
            fallbackSceneToImage(idx);
          });
          if (img && img.parentNode) {
            img.classList.remove("is-hidden");
            img.parentNode.insertBefore(introV, img.nextSibling);
          } else {
            scene.prepend(introV);
          }
          scene1IntroVideo = introV;
          scene1IntroRate = introRate;
        }

        sceneVideos[idx] = video;
        sceneVideoRates[idx] = rate;
        sceneHasVideo[idx] = true;

        if (sceneHideOverlay[idx]) {
          scene
            .querySelectorAll(".scene-overlay, .wash-top")
            .forEach((el) => el.classList.add("is-hidden"));
        }
      } else {
        sceneHasVideo[idx] = false;
        sceneHideOverlay[idx] = false;
        sceneVideoRates[idx] = 1;
        sceneVideoDelays[idx] = 0;
        if (img) {
          img.classList.remove("is-hidden");
        }
      }
    });

    recomputeTimelineMetrics();
  }

  function pauseAllSceneVideos() {
    if (scene1IntroVideo) {
      scene1IntroVideo.muted = true;
      scene1IntroVideo.volume = 0;
      if (!scene1IntroVideo.paused) scene1IntroVideo.pause();
    }
    sceneVideos.forEach((v) => {
      if (!v) return;
      v.muted = true;
      v.volume = 0;
      if (!v.paused) {
        v.pause();
      }
    });
  }

  function syncSceneVideos(timelineTime, forcePlay = false) {
    if (forcePlay) {
      lastVideoSyncTs = typeof performance !== "undefined" ? performance.now() : Date.now();
      lastSyncedSceneIdx = -1;
    }
    // Proactively attach base photos (including photo-only Scene 4) 4s before arrival
    for (let i = 0; i < SCENE_COUNT; i += 1) {
      const fStart = DEFAULT_SCENE_FADE_STARTS[i];
      const sEnd = i < SCENE_COUNT - 1 ? SCENE_STARTS[i + 1] : TOTAL_DURATION;
      if (timelineTime >= fStart - 4.0 && timelineTime < sEnd) {
        ensureSceneMediaAttached(i);
      }
    }
    if (scene1IntroVideo) {
      scene1IntroVideo.muted = true;
      scene1IntroVideo.volume = 0;
      const introEnd = SCENE_STARTS[0] + (sceneVideoDelays[0] || 0);
      if (timelineTime >= SCENE_STARTS[0] && timelineTime < introEnd + 0.85) {
        ensureSceneMediaAttached(0);
        if (scene1IntroVideo.playbackRate !== scene1IntroRate) {
          scene1IntroVideo.playbackRate = scene1IntroRate;
        }
        const hasIntroDur = scene1IntroVideo.duration && Number.isFinite(scene1IntroVideo.duration) && scene1IntroVideo.duration > 0;
        const maxIntroT = hasIntroDur ? Math.max(0, scene1IntroVideo.duration - 0.04) : ((sceneVideoDelays[0] || 3.9) + 0.45) * scene1IntroRate;
        const localT = Math.min(maxIntroT, Math.max(0, (timelineTime - SCENE_STARTS[0]) * scene1IntroRate));
        const reachedIntroEnd =
          (!forcePlay && !scene1IntroVideo.seeking && (scene1IntroVideo.ended || (hasIntroDur && scene1IntroVideo.currentTime >= maxIntroT))) ||
          (hasIntroDur && (timelineTime - SCENE_STARTS[0]) * scene1IntroRate >= maxIntroT);
        if (isPaused || isHoldingPause) {
          if (!scene1IntroVideo.paused) scene1IntroVideo.pause();
          if (scene1IntroVideo.readyState >= 1 && Math.abs(scene1IntroVideo.currentTime - localT) > 0.15) {
            scene1IntroVideo.currentTime = localT;
          }
        } else if (reachedIntroEnd) {
          if (!scene1IntroVideo.paused) scene1IntroVideo.pause();
        } else {
          if (scene1IntroVideo.readyState >= 1 && forcePlay && Math.abs(scene1IntroVideo.currentTime - localT) > 0.12) {
            scene1IntroVideo.currentTime = localT;
          }
          if (scene1IntroVideo.paused) {
            scene1IntroVideo.play().catch((err) => {
              if (err && err.name === "NotAllowedError") {
                fallbackSceneToImage(0);
              }
            });
          }
        }
      } else {
        if (!scene1IntroVideo.paused) scene1IntroVideo.pause();
        if (timelineTime >= introEnd + 0.6 && scene1IntroVideo.readyState >= 1 && scene1IntroVideo.currentTime > 0.05) {
          scene1IntroVideo.currentTime = 0;
        }
      }
    }
    sceneVideos.forEach((v, i) => {
      if (!v) return;
      if (!v.muted) v.muted = true;
      if (v.volume !== 0) v.volume = 0;

      const fadeStart = DEFAULT_SCENE_FADE_STARTS[i];
      const sceneEnd = i < SCENE_COUNT - 1 ? SCENE_STARTS[i + 1] : TOTAL_DURATION;
      if (timelineTime >= fadeStart - 2.5 && timelineTime < sceneEnd) {
        ensureSceneMediaAttached(i);
      }
      const isVisible = timelineTime >= fadeStart && timelineTime < sceneEnd;

      if (isVisible) {
        const videoOrigin = sceneVideoOrigin[i] + (sceneVideoDelays[i] || 0);
        if (timelineTime < videoOrigin) {
          if (!(i === 0 && scene0UnlockPending)) {
            if (!v.paused) v.pause();
            if (v.readyState >= 1 && v.currentTime > 0.05) {
              v.currentTime = 0;
            }
          }
          if (i === 0 && scene1IntroVideo && timelineTime >= 1.0 && v.readyState >= 2) {
            v.classList.add("is-video-ready");
          }
          return;
        }

        const rate = sceneVideoRates[i] || 1;
        if (v.playbackRate !== rate) v.playbackRate = rate;
        const localTime = Math.max(0, (timelineTime - videoOrigin) * rate);
        const hasDur = v.duration && Number.isFinite(v.duration) && v.duration > 0;
        const maxTime = hasDur ? Math.max(0, v.duration - 0.04) : Math.max(1, SCENE_DURATIONS[i] - (sceneVideoDelays[i] || 0));
        const clamped = Math.min(localTime, maxTime);
        const reachedEnd =
          (!forcePlay && !v.seeking && (v.ended || (hasDur && v.currentTime >= maxTime))) ||
          (hasDur && localTime >= maxTime - 0.04);

        if (isPaused || isHoldingPause) {
          if (!v.paused) v.pause();
          if (v.readyState >= 1 && Math.abs(v.currentTime - clamped) > 0.15) {
            v.currentTime = clamped;
          }
        } else if (reachedEnd) {
          if (!v.paused) v.pause();
        } else {
          const needSeek =
            v.readyState >= 1 &&
            (forcePlay
              ? Math.abs(v.currentTime - clamped) > 0.12
              : v.ended || Math.abs(v.currentTime - clamped) > 3.0);
          if (needSeek) {
            v.currentTime = clamped;
          }
          if (v.paused) {
            v.play().catch((err) => {
              if (err && err.name === "NotAllowedError") {
                fallbackSceneToImage(i);
              }
            });
          }
          if (!v.paused && v.readyState >= 2) {
            v.classList.add("is-video-ready");
          }
        }
      } else {
        if (!v.paused) {
          v.pause();
        }
        const safelyOutside = timelineTime >= sceneEnd + 0.05 || timelineTime < fadeStart - 0.05;
        if ((forcePlay || safelyOutside) && v.readyState >= 1 && v.currentTime > 0.05) {
          v.currentTime = 0;
        }
      }
    });
  }

  async function fallbackSceneToImage(idx, deferDecode = false) {
    if (sceneFallbackInFlight[idx]) return;
    if (!sceneHasVideo[idx] && !(idx === 0 && scene1IntroVideo)) return;
    sceneFallbackInFlight[idx] = true;
    try {
      if (idx === 0 && scene1IntroVideo) {
        if (scene1IntroVideo.parentNode) {
          scene1IntroVideo.pause();
          scene1IntroVideo.parentNode.removeChild(scene1IntroVideo);
        }
        scene1IntroVideo = null;
      }
      const video = sceneVideos[idx];
      if (video && video.parentNode) {
        video.pause();
        video.parentNode.removeChild(video);
      }
      sceneVideos[idx] = null;
      sceneHasVideo[idx] = false;
      sceneVideoDelays[idx] = 0;
      sceneHideOverlay[idx] = false;

      const scene = scenes[idx];
      if (!scene) return;

      scene
        .querySelectorAll(".scene-overlay, .scene-veil, .wash-top")
        .forEach((el) => el.classList.remove("is-hidden"));

      const imgs = Array.from(scene.querySelectorAll(".scene-img"));
      for (let i = 0; i < imgs.length; i += 1) {
        const img = imgs[i];
        img.classList.remove("is-hidden");
        if (!deferDecode) {
          if (!img.getAttribute("src") && img.dataset.src) {
            img.src = img.dataset.src;
          }
          await decodeImageElement(img);
        }
      }

      const prevTime = masterTl ? masterTl.time() : 0;
      const wasPaused = isPaused || !masterTl || masterTl.paused();
      recomputeTimelineMetrics();
      buildGsapStory();
      if (masterTl) {
        const clampedTime = Math.min(prevTime, Math.max(0, TOTAL_DURATION - 0.1));
        if (wasPaused) {
          masterTl.pause(clampedTime);
        } else {
          masterTl.play(clampedTime);
        }
        updateProgressBars(clampedTime);
      }
    } finally {
      sceneFallbackInFlight[idx] = false;
    }
  }

  /* -------------------------------------------------------
     6. GSAP 5-Scene Timeline (Hybrid + Super-Sharp Solo Zoom)
     ------------------------------------------------------- */
  function buildGsapStory() {
    if (typeof window.gsap === "undefined") {
      showDetails(true);
      return;
    }
    const gsap = window.gsap;
    gsap.ticker.lagSmoothing(500, 33);

    if (masterTl) {
      masterTl.kill();
    }

    gsap.set(scenes, { autoAlpha: 0 });
    gsap.set(scenes[0], { autoAlpha: 1 });
    scenes.forEach((s, idx) => {
      s.style.zIndex = String(idx + 1);
    });
    gsap.set(".scene-overlay", { opacity: 0, y: 10 });
    gsap.set(".scene1-still", { opacity: 1, scale: 1, xPercent: 0, yPercent: 0 });

    const cameraMotion = [
      { from: { scale: 1.0, xPercent: 0, yPercent: 0, force3D: true }, to: { scale: 1.055, xPercent: 0, yPercent: -0.6, force3D: true } },
      { from: { scale: 1.0, xPercent: 0, yPercent: 0, force3D: true }, to: { scale: 1.015, xPercent: 0, yPercent: -0.2, force3D: true } },
      { from: { scale: 1.01, xPercent: -0.8, yPercent: 0.4, force3D: true }, to: { scale: 1.04, xPercent: 0.8, yPercent: -0.4, force3D: true } },
      { from: { scale: 1.0, xPercent: 0, yPercent: 0, force3D: true }, to: { scale: 1.04, xPercent: 0, yPercent: -0.4, force3D: true } },
      { from: { scale: 1.0, xPercent: 0, yPercent: 0, force3D: true }, to: { scale: 1.04, xPercent: 0, yPercent: 0, force3D: true } },
    ];

    masterTl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        const t = masterTl.time();
        updateProgressBars(t);
        const curIdx = getCurrentSceneIndex();
        const scene1PostDelay = curIdx === 0 && sceneVideoDelays[0] > 0 && t >= SCENE_STARTS[0] + sceneVideoDelays[0];
        const now = typeof performance !== "undefined" ? performance.now() : Date.now();
        if (curIdx !== lastSyncedSceneIdx || scene1PostDelay !== lastScene1PostDelay || now - lastVideoSyncTs >= 120) {
          lastSyncedSceneIdx = curIdx;
          lastScene1PostDelay = scene1PostDelay;
          lastVideoSyncTs = now;
          syncSceneVideos(t, false);
        }
      },
      onComplete: () => {
        pauseAllSceneVideos();
        setPlayButtonState(true);
        window.setTimeout(() => {
          if (!storyStage.classList.contains("is-hidden")) {
            showDetails(false);
          }
        }, 120);
      },
    });

    scenes.forEach((scene, index) => {
      const origIdx = activeEntries[index].origIdx;
      const start = SCENE_STARTS[index];
      const duration = SCENE_DURATIONS[index];
      const fadeDur = CROSSFADE_DUR;
      const fadeStart = index > 0 ? Math.max(0, start - fadeDur) : start;
      const motionDuration = index > 0 ? duration + (start - fadeStart) : duration;
      const img = scene.querySelector(".scene-img");
      const motion = cameraMotion[origIdx] || cameraMotion[0];

      if (index > 0) {
        masterTl.fromTo(
          scene,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: Math.max(0.1, fadeDur - 0.02),
            ease: "power2.inOut",
            immediateRender: false,
          },
          fadeStart
        );
        masterTl.set(scenes[index - 1], { autoAlpha: 0 }, start - 0.01);
      }

      if (!prefersReducedMotion && img && !sceneHasVideo[index] && origIdx !== 0 && origIdx !== 1 && origIdx !== 3) {
        masterTl.fromTo(
          img,
          motion.from,
          { ...motion.to, duration: motionDuration, ease: "none" },
          fadeStart
        );
      }

      if (origIdx === 0) {
        const s1Stage = scene.querySelector(".s1-stage");
        const introOverlay = scene.querySelector(".scene1-intro");
        const outroOverlay = scene.querySelector(".scene1-outro");
        const groomName = scene.querySelector(".scene1-name--groom");
        const brideName = scene.querySelector(".scene1-name--bride");

        if (s1Stage && !sceneHasVideo[index]) {
          // Scene 1 (Full 2.5D Multi-Layer 60fps): 3-plane parallax (bg gapura 1080x1920 + char sprites HD + fg leaves)
          const k = duration / 16.4;
          const s1Bg = s1Stage.querySelector(".s1-bg");
          const s1Chars = s1Stage.querySelector(".s1-chars");
          const s1Naufal = s1Stage.querySelector(".s1-char--naufal");
          const s1Izah = s1Stage.querySelector(".s1-char--izah");
          const s1NaufalSprite = s1Naufal ? s1Naufal.querySelector(".s1-sprite") : null;
          const s1IzahSprite = s1Izah ? s1Izah.querySelector(".s1-sprite") : null;
          const s1Fg = s1Stage.querySelector(".s1-fg");

          if (s1Bg) {
            gsap.set(s1Bg, { opacity: 1, scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true });
            masterTl.set(s1Bg, { opacity: 1, scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true }, start);
          }
          if (s1Chars) {
            gsap.set(s1Chars, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true });
            masterTl.set(s1Chars, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true }, start);
          }
          if (s1Fg) {
            gsap.set(s1Fg, { opacity: 0, scale: 1.06, xPercent: 0, yPercent: 0, rotation: 0, force3D: true });
            masterTl.set(s1Fg, { opacity: 0, scale: 1.06, xPercent: 0, yPercent: 0, rotation: 0, force3D: true }, start);
          }

          if (prefersReducedMotion) {
            if (s1Naufal) gsap.set(s1Naufal, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true });
            if (s1Izah) gsap.set(s1Izah, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true });
            if (s1Fg) gsap.set(s1Fg, { opacity: 0.75, scale: 1.0, force3D: true });
          } else {
            if (s1Naufal) {
              gsap.set(s1Naufal, { opacity: 0, xPercent: -14, yPercent: 10, force3D: true });
              masterTl.set(s1Naufal, { opacity: 0, xPercent: -14, yPercent: 10, force3D: true }, start);
            }
            if (s1Izah) {
              gsap.set(s1Izah, { opacity: 0, xPercent: 14, yPercent: 10, force3D: true });
              masterTl.set(s1Izah, { opacity: 0, xPercent: 14, yPercent: 10, force3D: true }, start);
            }
            if (s1NaufalSprite) {
              gsap.set(s1NaufalSprite, { y: 0, rotation: 0, force3D: true });
              masterTl.set(s1NaufalSprite, { y: 0, rotation: 0, force3D: true }, start);
            }
            if (s1IzahSprite) {
              gsap.set(s1IzahSprite, { y: 0, rotation: 0, force3D: true });
              masterTl.set(s1IzahSprite, { y: 0, rotation: 0, force3D: true }, start);
            }

            // Beat 1A (0.00-1.65s): Satset deep zoom-in ke "SMPN 2 LAMONGAN" + foreground 2.5D depth zoom
            // Beat 1A-Hold (1.65-2.15s): 0.50s peak micro-creep hold
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.72, xPercent: 2, yPercent: 10, duration: 1.65 * k, ease: "power3.inOut", force3D: true }, start);
              masterTl.to(s1Bg, { scale: 1.78, xPercent: 2.3, yPercent: 10.5, duration: 0.50 * k, ease: "none", force3D: true }, start + 1.65 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 2.08, xPercent: 0, yPercent: 28, duration: 1.65 * k, ease: "power3.inOut", force3D: true }, start);
              masterTl.to(s1Chars, { scale: 2.16, xPercent: 0, yPercent: 30, duration: 0.50 * k, ease: "none", force3D: true }, start + 1.65 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { opacity: 0.94, duration: 0.50 * k, ease: "power2.out" }, start + 0.05 * k);
              masterTl.to(s1Fg, { scale: 2.28, xPercent: 18, yPercent: -14, rotation: 1.0, duration: 1.65 * k, ease: "power3.inOut", force3D: true }, start);
              masterTl.to(s1Fg, { scale: 2.38, xPercent: 20, yPercent: -15, rotation: 1.3, duration: 0.50 * k, ease: "none", force3D: true }, start + 1.65 * k);
            }

            // Beat 1B (2.15-3.85s): True 2.5D camera pull-back reveal + 2-step micro-stride
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 1.70 * k, ease: "power3.inOut", force3D: true }, start + 2.15 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 1.70 * k, ease: "power3.inOut", force3D: true }, start + 2.15 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { scale: 1.04, xPercent: 0, yPercent: 0, rotation: -0.4, duration: 1.70 * k, ease: "power3.inOut", force3D: true }, start + 2.15 * k);
            }
            if (s1Naufal) {
              masterTl.to(s1Naufal, { opacity: 1, duration: 0.45 * k, ease: "power2.out" }, start + 2.25 * k);
              masterTl.to(s1Naufal, { xPercent: 0, yPercent: 0, duration: 1.45 * k, ease: "power2.out", force3D: true }, start + 2.25 * k);
            }
            if (s1Izah) {
              masterTl.to(s1Izah, { opacity: 1, duration: 0.45 * k, ease: "power2.out" }, start + 2.33 * k);
              masterTl.to(s1Izah, { xPercent: 0, yPercent: 0, duration: 1.45 * k, ease: "power2.out", force3D: true }, start + 2.33 * k);
            }

            // 2-step subtle walking bob while shadows stay anchored to paving stones
            if (s1NaufalSprite) {
              masterTl.to(s1NaufalSprite, { y: -3.5, rotation: -0.6, duration: 0.36 * k, ease: "sine.inOut", force3D: true }, start + 2.40 * k);
              masterTl.to(s1NaufalSprite, { y: 0, rotation: 0.2, duration: 0.36 * k, ease: "sine.inOut", force3D: true }, start + 2.76 * k);
              masterTl.to(s1NaufalSprite, { y: -2.5, rotation: 0.5, duration: 0.36 * k, ease: "sine.inOut", force3D: true }, start + 3.12 * k);
              masterTl.to(s1NaufalSprite, { y: 0, rotation: 0, duration: 0.37 * k, ease: "sine.inOut", force3D: true }, start + 3.48 * k);
            }
            if (s1IzahSprite) {
              masterTl.to(s1IzahSprite, { y: -3, rotation: 0.5, duration: 0.35 * k, ease: "sine.inOut", force3D: true }, start + 2.48 * k);
              masterTl.to(s1IzahSprite, { y: 0, rotation: -0.2, duration: 0.35 * k, ease: "sine.inOut", force3D: true }, start + 2.83 * k);
              masterTl.to(s1IzahSprite, { y: -2, rotation: -0.4, duration: 0.34 * k, ease: "sine.inOut", force3D: true }, start + 3.18 * k);
              masterTl.to(s1IzahSprite, { y: 0, rotation: 0, duration: 0.33 * k, ease: "sine.inOut", force3D: true }, start + 3.52 * k);
            }

            // Beat 1B-Hold (3.85-4.35s): Gentle 0.50s two-shot breath before solo Naufal zoom
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.015, xPercent: 0, yPercent: 0, duration: 0.50 * k, ease: "none", force3D: true }, start + 3.85 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 1.02, xPercent: 0, yPercent: 0, duration: 0.50 * k, ease: "none", force3D: true }, start + 3.85 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { scale: 1.06, xPercent: 0, yPercent: 0, rotation: -0.2, duration: 0.50 * k, ease: "none", force3D: true }, start + 3.85 * k);
            }

            // Subtle breathing micro-motion across 4.0-16.0s so characters feel gently alive
            if (s1NaufalSprite) {
              masterTl.to(s1NaufalSprite, { y: -3, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 4.0 * k);
              masterTl.to(s1NaufalSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 7.0 * k);
              masterTl.to(s1NaufalSprite, { y: -2.5, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 10.0 * k);
              masterTl.to(s1NaufalSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 13.0 * k);
            }
            if (s1IzahSprite) {
              masterTl.to(s1IzahSprite, { y: -2.5, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 4.2 * k);
              masterTl.to(s1IzahSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 7.2 * k);
              masterTl.to(s1IzahSprite, { y: -3, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 10.2 * k);
              masterTl.to(s1IzahSprite, { y: 0, duration: 2.8 * k, ease: "sine.inOut", force3D: true }, start + 13.2 * k);
            }

            // Beat 2 (4.35-8.15s): Smooth 3-plane parallax zoom-in ke Solo Naufal (Rule-of-Thirds agak kiri)
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.66, xPercent: 14, yPercent: 5, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 4.35 * k);
              masterTl.to(s1Bg, { scale: 1.72, xPercent: 16, yPercent: 5.5, duration: 2.15 * k, ease: "none", force3D: true }, start + 6.00 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 2.02, xPercent: 27.5, yPercent: 8, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 4.35 * k);
              masterTl.to(s1Chars, { scale: 2.10, xPercent: 29.0, yPercent: 9, duration: 2.15 * k, ease: "none", force3D: true }, start + 6.00 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { scale: 2.30, xPercent: 48, yPercent: -12, rotation: 1.2, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 4.35 * k);
              masterTl.to(s1Fg, { scale: 2.40, xPercent: 52, yPercent: -13, rotation: 1.8, duration: 2.15 * k, ease: "none", force3D: true }, start + 6.00 * k);
            }

            // Beat 3 (8.15-12.30s): Smooth fluid-head 3-plane horizontal parallax pan ke Solo Izah (Rule-of-Thirds agak kanan)
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.70, xPercent: -14, yPercent: 6, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 8.15 * k);
              masterTl.to(s1Bg, { scale: 1.76, xPercent: -16, yPercent: 6.5, duration: 2.40 * k, ease: "none", force3D: true }, start + 9.90 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 2.12, xPercent: -35.5, yPercent: 2, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 8.15 * k);
              masterTl.to(s1Chars, { scale: 2.20, xPercent: -37.0, yPercent: 3, duration: 2.40 * k, ease: "none", force3D: true }, start + 9.90 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { scale: 2.30, xPercent: -44, yPercent: -8, rotation: -1.2, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 8.15 * k);
              masterTl.to(s1Fg, { scale: 2.40, xPercent: -48, yPercent: -9, rotation: -1.8, duration: 2.40 * k, ease: "none", force3D: true }, start + 9.90 * k);
            }

            // Beat 4A (12.30-13.95s): Smooth pull-out ke wide two-shot
            // Beat 4B (13.95-16.40s): Closing breath + gentle crossfade ke Scene 2
            if (s1Bg) {
              masterTl.to(s1Bg, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 12.30 * k);
              masterTl.to(s1Bg, { scale: 1.045, xPercent: 0, yPercent: -0.5, duration: 2.45 * k, ease: "none", force3D: true }, start + 13.95 * k);
            }
            if (s1Chars) {
              masterTl.to(s1Chars, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 12.30 * k);
              masterTl.to(s1Chars, { scale: 1.055, xPercent: 0, yPercent: -0.4, duration: 2.45 * k, ease: "none", force3D: true }, start + 13.95 * k);
            }
            if (s1Fg) {
              masterTl.to(s1Fg, { scale: 1.02, xPercent: 0, yPercent: 0, rotation: 0, duration: 1.65 * k, ease: "power2.inOut", force3D: true }, start + 12.30 * k);
              masterTl.to(s1Fg, { scale: 1.14, xPercent: 0, yPercent: 0, rotation: 0.4, duration: 2.45 * k, ease: "none", force3D: true }, start + 13.95 * k);
            }
          }

          if (!sceneHideOverlay[index]) {
            if (introOverlay) {
              masterTl.set(introOverlay, { opacity: 0, y: 12, force3D: true }, start);
              masterTl.fromTo(
                introOverlay,
                { opacity: 0, y: 12, force3D: true },
                { opacity: 1, y: 0, duration: 0.60 * k, ease: "power2.out", force3D: true },
                start + 0.35 * k
              );
              masterTl.to(
                introOverlay,
                { opacity: 0, y: -6, duration: 0.50 * k, ease: "power1.inOut", force3D: true },
                start + 2.55 * k
              );
            }
            if (groomName) {
              masterTl.set(groomName, { opacity: 0, x: -10, y: 0, force3D: true }, start);
              masterTl.fromTo(
                groomName,
                { opacity: 0, x: -10, y: 0, force3D: true },
                { opacity: 1, x: 0, y: 0, duration: 0.60 * k, ease: "power2.out", force3D: true, immediateRender: false },
                start + 5.45 * k
              );
              masterTl.to(
                groomName,
                { opacity: 0, x: -6, y: 0, duration: 0.45 * k, ease: "power1.inOut", force3D: true },
                start + 7.55 * k
              );
            }
            if (brideName) {
              masterTl.set(brideName, { opacity: 0, x: 10, y: 0, force3D: true }, start);
              masterTl.fromTo(
                brideName,
                { opacity: 0, x: 10, y: 0, force3D: true },
                { opacity: 1, x: 0, y: 0, duration: 0.60 * k, ease: "power2.out", force3D: true, immediateRender: false },
                start + 9.35 * k
              );
              masterTl.to(
                brideName,
                { opacity: 0, x: 6, y: 0, duration: 0.45 * k, ease: "power1.inOut", force3D: true },
                start + 11.65 * k
              );
            }
            if (outroOverlay) {
              masterTl.set(outroOverlay, { opacity: 0, y: 10, force3D: true }, start);
              masterTl.fromTo(
                outroOverlay,
                { opacity: 0, y: 10, force3D: true },
                { opacity: 1, y: 0, duration: 0.60 * k, ease: "power2.out", force3D: true, immediateRender: false },
                start + 13.35 * k
              );
              masterTl.to(
                outroOverlay,
                { opacity: 0, y: -6, duration: 0.50 * k, ease: "power1.inOut", force3D: true },
                start + 15.35 * k
              );
            }
          }
        } else {
        // Scene 1 (Hybrid fallback): introVideo (Opsi 1A) atau gentle non-cropping pull-back -> clip_01b.mp4
        const stillEl = scene1IntroVideo || scene.querySelector(".scene1-still");
        const vDelay = sceneHasVideo[index] ? (sceneVideoDelays[index] || 2.6) : 0;

        if (stillEl) {
          if (scene1IntroVideo) {
            gsap.set(stillEl, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, force3D: true });
            masterTl.set(stillEl, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, force3D: true }, start);
            if (vDelay > 0) {
              masterTl.to(
                stillEl,
                { opacity: 0, duration: 0.85, ease: "power2.inOut" },
                start + Math.max(0.2, vDelay - 0.25)
              );
            }
          } else if (!prefersReducedMotion && vDelay > 0) {
            const zoomStartPose = { opacity: 1, scale: 1.48, xPercent: 1, yPercent: 14, rotation: 0.01, force3D: true };
            const wideGatePose = { scale: 1, xPercent: 0, yPercent: 0, rotation: 0, force3D: true };
            gsap.set(stillEl, zoomStartPose);
            masterTl.set(stillEl, zoomStartPose, start);
            masterTl.to(
              stillEl,
              { ...wideGatePose, duration: Math.max(1.8, vDelay - 0.15), ease: "sine.inOut" },
              start
            );
            masterTl.to(
              stillEl,
              { opacity: 0, duration: 0.45, ease: "power1.inOut" },
              start + Math.max(0.2, vDelay - 0.15)
            );
          } else {
            gsap.set(stillEl, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, force3D: true });
            masterTl.set(stillEl, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, force3D: true }, start);
            if (!prefersReducedMotion) {
              masterTl.fromTo(stillEl, motion.from, { ...motion.to, duration: motionDuration, ease: "none" }, start);
            }
            if (sceneHasVideo[index] && vDelay > 0) {
              masterTl.to(
                stillEl,
                { opacity: 0, duration: 0.22, ease: "none" },
                start + vDelay
              );
            }
          }
        }

        if (!sceneHideOverlay[index]) {
          if (introOverlay) {
            const introEnd = sceneHasVideo[index]
              ? Math.max(2.0, vDelay - 0.9)
              : Math.max(2.8, duration - 1.5);
            masterTl.set(introOverlay, { opacity: 0, y: 12, force3D: true }, start);
            masterTl.fromTo(
              introOverlay,
              { opacity: 0, y: 12, force3D: true },
              { opacity: 1, y: 0, duration: 0.65, ease: "power2.out", force3D: true },
              start + 0.30
            );
            masterTl.to(
              introOverlay,
              { opacity: 0, y: -6, duration: 0.55, ease: "power1.inOut", force3D: true },
              start + introEnd
            );
          }
          const rate = sceneVideoRates[index] || 1;
          if (groomName && sceneHasVideo[index]) {
            masterTl.set(groomName, { opacity: 0, y: 10, force3D: true }, start);
            masterTl.fromTo(
              groomName,
              { opacity: 0, y: 10, force3D: true },
              { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", force3D: true, immediateRender: false },
              start + vDelay + 1.95 / rate
            );
            masterTl.to(
              groomName,
              { opacity: 0, y: -6, duration: 0.45, ease: "power1.inOut", force3D: true },
              start + vDelay + 4.45 / rate
            );
          }
          if (brideName && sceneHasVideo[index]) {
            masterTl.set(brideName, { opacity: 0, y: 10, force3D: true }, start);
            masterTl.fromTo(
              brideName,
              { opacity: 0, y: 10, force3D: true },
              { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", force3D: true, immediateRender: false },
              start + vDelay + 5.25 / rate
            );
            masterTl.to(
              brideName,
              { opacity: 0, y: -6, duration: 0.45, ease: "power1.inOut", force3D: true },
              start + vDelay + 7.75 / rate
            );
          }
        }
        }
      } else if (origIdx === 1) {
        // Scene 2: Ruang Kelas Sepi Hidup (drift kamera halus + sunbeam shimmer + teks kapur masuk & keluar rapi)
        const cam = scene.querySelector(".scene2-camera");
        const sunbeam = scene.querySelector(".classroom-sunbeam");
        const boardOverlay = scene.querySelector(".slot-chalkboard");
        const chalkKicker = scene.querySelector(".chalk-kicker");
        const chalkCopy = scene.querySelector(".chalk-copy");

        if (cam && !prefersReducedMotion && !sceneHasVideo[index]) {
          gsap.set(cam, { scale: 1.025, xPercent: 0.5, yPercent: 0.3, rotation: 0.01, force3D: true });
          masterTl.fromTo(
            cam,
            { scale: 1.025, xPercent: 0.5, yPercent: 0.3, rotation: 0.01, force3D: true },
            { scale: 1.06, xPercent: -0.5, yPercent: -0.3, rotation: 0.01, duration: motionDuration, ease: "sine.inOut", force3D: true },
            fadeStart
          );
        }
        if (sunbeam && !prefersReducedMotion && !sceneHasVideo[index]) {
          masterTl.set(sunbeam, { opacity: 0.16 }, fadeStart);
          masterTl.to(sunbeam, { opacity: 0.42, duration: motionDuration * 0.5, ease: "sine.inOut" }, fadeStart);
          masterTl.to(sunbeam, { opacity: 0.20, duration: motionDuration * 0.5, ease: "sine.inOut" }, fadeStart + motionDuration * 0.5);
        }
        if (boardOverlay && !sceneHideOverlay[index]) {
          const exitAt = start + Math.max(2.5, duration - fadeDur - 0.15);
          masterTl.set(boardOverlay, { opacity: 1, y: 0 }, fadeStart);
          if (chalkKicker) {
            masterTl.set(chalkKicker, { opacity: 0, y: 5, force3D: true }, fadeStart);
            masterTl.fromTo(
              chalkKicker,
              { opacity: 0, y: 5, force3D: true },
              { opacity: 1, y: 0, duration: 0.75, ease: "power2.out", force3D: true, immediateRender: false },
              start + 0.35
            );
            masterTl.to(
              chalkKicker,
              { opacity: 0, y: -4, duration: 0.55, ease: "power1.inOut", force3D: true },
              exitAt
            );
          }
          if (chalkCopy) {
            masterTl.set(chalkCopy, { opacity: 0, y: 5, force3D: true }, fadeStart);
            masterTl.fromTo(
              chalkCopy,
              { opacity: 0, y: 5, force3D: true },
              { opacity: 1, y: 0, duration: 0.85, ease: "power2.out", force3D: true, immediateRender: false },
              start + 0.95
            );
            masterTl.to(
              chalkCopy,
              { opacity: 0, y: -4, duration: 0.55, ease: "power1.inOut", force3D: true },
              exitAt
            );
          }
        }
      } else if (origIdx === 2) {
        // Scene 3: Kafe Kopi Hangat & Red Velvet (2022)
        const overlay = scene.querySelector(".scene-overlay");
        if (overlay && !sceneHideOverlay[index]) {
          const exitAt = start + Math.max(3.0, duration - fadeDur - 0.15);
          masterTl.set(overlay, { opacity: 0, y: 10, force3D: true }, fadeStart);
          masterTl.fromTo(
            overlay,
            { opacity: 0, y: 10, force3D: true },
            { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", force3D: true, immediateRender: false },
            start + 0.45
          );
          masterTl.to(
            overlay,
            { opacity: 0, y: -6, duration: 0.55, ease: "power1.inOut", force3D: true },
            exitAt
          );
        }
      } else if (origIdx === 3) {
        // Scene 4: Opsi 2 Hybrid — Unbroken 3-Plane 2.5D Steadicam Shot -> In-Motion Pull-Out Hand-Holding Reveal
        const k = duration / 20.8;
        const s4Stage = scene.querySelector(".s4-stage");
        const s4CoupleFinal = scene.querySelector(".s4-couple-final");
        const storyOverlay = scene.querySelector(".clip4-story");
        const groomCard = scene.querySelector(".clip4-portrait--groom");
        const brideCard = scene.querySelector(".clip4-portrait--bride");

        const animatePortraitCard = (cardEl, enterT, exitT) => {
          if (!cardEl) return;
          const kicker = cardEl.querySelector(".portrait-kicker");
          const rule = cardEl.querySelector(".portrait-rule");
          const fullname = cardEl.querySelector(".portrait-fullname");
          const relation = cardEl.querySelector(".portrait-relation");
          const parents = cardEl.querySelector(".portrait-parents");

          if (prefersReducedMotion) {
            masterTl.set(cardEl, { opacity: 0, y: 0, force3D: true }, fadeStart);
            if (kicker) masterTl.set(kicker, { opacity: 1, y: 0 }, fadeStart);
            if (rule) masterTl.set(rule, { opacity: 1, scaleX: 1 }, fadeStart);
            if (fullname) masterTl.set(fullname, { opacity: 1, y: 0 }, fadeStart);
            if (relation) masterTl.set(relation, { opacity: 1, y: 0 }, fadeStart);
            if (parents) masterTl.set(parents, { opacity: 1, y: 0 }, fadeStart);
            masterTl.fromTo(
              cardEl,
              { opacity: 0, y: 0 },
              { opacity: 1, y: 0, duration: 0.45 * k, ease: "power1.out", immediateRender: false },
              enterT
            );
            masterTl.to(cardEl, { opacity: 0, duration: 0.4 * k, ease: "power1.inOut" }, exitT);
            return;
          }

          masterTl.set(cardEl, { opacity: 0, y: 0, force3D: true }, fadeStart);
          if (kicker) masterTl.set(kicker, { opacity: 0, y: 8, force3D: true }, fadeStart);
          if (rule) masterTl.set(rule, { opacity: 0, scaleX: 0, force3D: true }, fadeStart);
          if (fullname) masterTl.set(fullname, { opacity: 0, y: 8, force3D: true }, fadeStart);
          if (relation) masterTl.set(relation, { opacity: 0, y: 6, force3D: true }, fadeStart);
          if (parents) masterTl.set(parents, { opacity: 0, y: 6, force3D: true }, fadeStart);

          masterTl.set(cardEl, { opacity: 1, y: 0, force3D: true }, enterT);
          if (kicker) {
            masterTl.fromTo(
              kicker,
              { opacity: 0, y: 8, force3D: true },
              { opacity: 1, y: 0, duration: 0.45 * k, ease: "power2.out", force3D: true, immediateRender: false },
              enterT
            );
          }
          if (rule) {
            masterTl.fromTo(
              rule,
              { opacity: 0, scaleX: 0, force3D: true },
              { opacity: 1, scaleX: 1, duration: 0.48 * k, ease: "power2.out", force3D: true, immediateRender: false },
              enterT + 0.18 * k
            );
          }
          if (fullname) {
            masterTl.fromTo(
              fullname,
              { opacity: 0, y: 8, force3D: true },
              { opacity: 1, y: 0, duration: 0.48 * k, ease: "power2.out", force3D: true, immediateRender: false },
              enterT + 0.30 * k
            );
          }
          if (relation) {
            masterTl.fromTo(
              relation,
              { opacity: 0, y: 6, force3D: true },
              { opacity: 1, y: 0, duration: 0.48 * k, ease: "power2.out", force3D: true, immediateRender: false },
              enterT + 0.50 * k
            );
          }
          if (parents) {
            masterTl.fromTo(
              parents,
              { opacity: 0, y: 6, force3D: true },
              { opacity: 1, y: 0, duration: 0.48 * k, ease: "power2.out", force3D: true, immediateRender: false },
              enterT + 0.50 * k
            );
          }
          masterTl.to(
            cardEl,
            { opacity: 0, y: -6, duration: 0.42 * k, ease: "power1.inOut", force3D: true },
            exitT
          );
        };

        if (s4Stage && !sceneHasVideo[index]) {
          const s4Bg = s4Stage.querySelector(".s4-bg");
          const s4Sunbeam = s4Stage.querySelector(".s4-sunbeam");
          const s4Chars = s4Stage.querySelector(".s4-chars");
          const s4Groom = s4Stage.querySelector(".s4-char--groom");
          const s4Bride = s4Stage.querySelector(".s4-char--bride");
          const s4GroomSprite = s4Stage.querySelector(".s4-sprite--groom");
          const s4BrideSprite = s4Stage.querySelector(".s4-sprite--bride");
          const s4Fg = s4Stage.querySelector(".s4-fg");
          const s4RevealGlow = scene.querySelector(".s4-reveal-glow");

          if (prefersReducedMotion) {
            if (s4CoupleFinal) gsap.set(s4CoupleFinal, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, force3D: true });
            if (s4Chars) gsap.set(s4Chars, { opacity: 0 });
            if (s4Fg) gsap.set(s4Fg, { opacity: 0 });
            if (s4RevealGlow) gsap.set(s4RevealGlow, { opacity: 0 });
          } else {
            // Initial pose at fadeStart (unified 3-plane world aligned to 04_pengantin.jpg)
            if (s4Bg) {
              gsap.set(s4Bg, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true });
              masterTl.set(s4Bg, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true }, fadeStart);
            }
            if (s4Chars) {
              gsap.set(s4Chars, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true });
              masterTl.set(s4Chars, { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true }, fadeStart);
            }
            if (s4Groom) {
              gsap.set(s4Groom, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true });
              masterTl.set(s4Groom, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true }, fadeStart);
            }
            if (s4Bride) {
              gsap.set(s4Bride, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true });
              masterTl.set(s4Bride, { opacity: 1, xPercent: 0, yPercent: 0, force3D: true }, fadeStart);
            }
            if (s4GroomSprite) {
              gsap.set(s4GroomSprite, { y: 0, rotation: 0, force3D: true });
              masterTl.set(s4GroomSprite, { y: 0, rotation: 0, force3D: true }, fadeStart);
            }
            if (s4BrideSprite) {
              gsap.set(s4BrideSprite, { y: 0, rotation: 0, force3D: true });
              masterTl.set(s4BrideSprite, { y: 0, rotation: 0, force3D: true }, fadeStart);
            }
            if (s4Sunbeam) {
              gsap.set(s4Sunbeam, { opacity: 0.14, xPercent: -6, force3D: true });
              masterTl.set(s4Sunbeam, { opacity: 0.14, xPercent: -6, force3D: true }, fadeStart);
            }
            if (s4Fg) {
              gsap.set(s4Fg, { opacity: 0.62, scale: 1.02, xPercent: 0, yPercent: -4, rotation: 0, force3D: true });
              masterTl.set(s4Fg, { opacity: 0.62, scale: 1.02, xPercent: 0, yPercent: -4, rotation: 0, force3D: true }, fadeStart);
            }
            if (s4CoupleFinal) {
              gsap.set(s4CoupleFinal, { opacity: 0, scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true });
              masterTl.set(s4CoupleFinal, { opacity: 0, scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true }, fadeStart);
            }
            if (s4RevealGlow) {
              gsap.set(s4RevealGlow, { opacity: 0 });
              masterTl.set(s4RevealGlow, { opacity: 0 }, fadeStart);
            }

            // Continuous gentle breathing across 0..17.5*k
            if (s4GroomSprite) {
              masterTl.to(s4GroomSprite, { y: -2.2, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 0.5 * k);
              masterTl.to(s4GroomSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 3.5 * k);
              masterTl.to(s4GroomSprite, { y: -2.2, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 6.5 * k);
              masterTl.to(s4GroomSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 9.5 * k);
              masterTl.to(s4GroomSprite, { y: -2.0, duration: 2.5 * k, ease: "sine.inOut", force3D: true }, start + 12.5 * k);
              masterTl.to(s4GroomSprite, { y: 0, duration: 2.5 * k, ease: "sine.inOut", force3D: true }, start + 15.0 * k);
            }
            if (s4BrideSprite) {
              masterTl.to(s4BrideSprite, { y: -2.0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 0.8 * k);
              masterTl.to(s4BrideSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 3.8 * k);
              masterTl.to(s4BrideSprite, { y: -2.2, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 6.8 * k);
              masterTl.to(s4BrideSprite, { y: 0, duration: 3.0 * k, ease: "sine.inOut", force3D: true }, start + 9.8 * k);
              masterTl.to(s4BrideSprite, { y: -2.0, duration: 2.35 * k, ease: "sine.inOut", force3D: true }, start + 12.8 * k);
              masterTl.to(s4BrideSprite, { y: 0, duration: 2.35 * k, ease: "sine.inOut", force3D: true }, start + 15.15 * k);
            }

            // Beat 1: Wide Garden Arrival (fadeStart -> start + 2.55*k)
            const beat1Dur = Math.max(0.5, start + 2.55 * k - fadeStart);
            if (s4Bg) {
              masterTl.to(s4Bg, { scale: 1.06, xPercent: 0, yPercent: 1.0, duration: beat1Dur, ease: "none", force3D: true }, fadeStart);
            }
            if (s4Chars) {
              masterTl.to(s4Chars, { scale: 1.08, xPercent: 0, yPercent: 1.2, duration: beat1Dur, ease: "none", force3D: true }, fadeStart);
            }
            if (s4Fg) {
              masterTl.to(s4Fg, { scale: 1.12, xPercent: 0, yPercent: -7, opacity: 0.72, duration: beat1Dur, ease: "none", force3D: true }, fadeStart);
            }
            if (s4Sunbeam) {
              masterTl.to(s4Sunbeam, { opacity: 0.28, xPercent: -2, duration: beat1Dur, ease: "sine.inOut", force3D: true }, fadeStart);
            }

            // Beat 2: Silky 1.75s 3-Plane Dolly-In to 100% SOLO Groom (2.55*k -> 9.05*k)
            if (s4Bg) {
              masterTl.to(s4Bg, { scale: 1.44, xPercent: 13.5, yPercent: 10.8, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 2.55 * k);
              masterTl.to(s4Bg, { scale: 1.50, xPercent: 15.0, yPercent: 11.4, duration: 4.75 * k, ease: "none", force3D: true }, start + 4.30 * k);
            }
            if (s4Chars) {
              masterTl.to(s4Chars, { scale: 1.62, xPercent: 24.5, yPercent: 18.0, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 2.55 * k);
              masterTl.to(s4Chars, { scale: 1.68, xPercent: 26.0, yPercent: 18.8, duration: 4.75 * k, ease: "none", force3D: true }, start + 4.30 * k);
            }
            if (s4Bride) {
              masterTl.to(s4Bride, { xPercent: 82, duration: 1.55 * k, ease: "power2.inOut", force3D: true }, start + 2.55 * k);
              masterTl.to(s4Bride, { opacity: 0, duration: 0.85 * k, ease: "power1.in" }, start + 3.15 * k);
            }
            if (s4Fg) {
              masterTl.to(s4Fg, { scale: 1.30, xPercent: 21.0, yPercent: -12, rotation: 0.8, opacity: 0.48, duration: 1.75 * k, ease: "power2.inOut", force3D: true }, start + 2.55 * k);
              masterTl.to(s4Fg, { scale: 1.35, xPercent: 23.5, yPercent: -13, rotation: 1.2, opacity: 0.44, duration: 4.75 * k, ease: "none", force3D: true }, start + 4.30 * k);
            }

            // Beat 3: Luxurious 1.95s Fluid-Head 3-Plane Cinema Pan to 100% SOLO Bride (9.05*k -> 15.55*k)
            if (s4Bg) {
              masterTl.to(s4Bg, { scale: 1.46, xPercent: -14.0, yPercent: 10.8, duration: 1.95 * k, ease: "power2.inOut", force3D: true }, start + 9.05 * k);
              masterTl.to(s4Bg, { scale: 1.52, xPercent: -15.5, yPercent: 11.4, duration: 4.55 * k, ease: "none", force3D: true }, start + 11.00 * k);
            }
            if (s4Chars) {
              masterTl.to(s4Chars, { scale: 1.72, xPercent: -29.0, yPercent: 11.5, duration: 1.95 * k, ease: "power2.inOut", force3D: true }, start + 9.05 * k);
              masterTl.to(s4Chars, { scale: 1.78, xPercent: -30.5, yPercent: 12.2, duration: 4.55 * k, ease: "none", force3D: true }, start + 11.00 * k);
            }
            if (s4Groom) {
              masterTl.to(s4Groom, { xPercent: -88, duration: 1.50 * k, ease: "power2.inOut", force3D: true }, start + 9.05 * k);
              masterTl.to(s4Groom, { opacity: 0, duration: 0.80 * k, ease: "power1.in" }, start + 9.45 * k);
            }
            if (s4Bride) {
              masterTl.to(s4Bride, { xPercent: 0, duration: 1.55 * k, ease: "power2.inOut", force3D: true }, start + 9.45 * k);
              masterTl.to(s4Bride, { opacity: 1, duration: 0.80 * k, ease: "power1.out" }, start + 9.65 * k);
            }
            if (s4Fg) {
              masterTl.to(s4Fg, { scale: 1.32, xPercent: -21.0, yPercent: -11, rotation: -0.8, opacity: 0.48, duration: 1.95 * k, ease: "power2.inOut", force3D: true }, start + 9.05 * k);
              masterTl.to(s4Fg, { scale: 1.36, xPercent: -23.5, yPercent: -12, rotation: -1.2, opacity: 0.44, duration: 4.55 * k, ease: "none", force3D: true }, start + 11.00 * k);
            }
            if (s4Sunbeam) {
              masterTl.to(s4Sunbeam, { opacity: 0.42, xPercent: 4, duration: 1.00 * k, ease: "sine.inOut", force3D: true }, start + 9.05 * k);
              masterTl.to(s4Sunbeam, { opacity: 0.22, xPercent: 10, duration: 1.15 * k, ease: "sine.out", force3D: true }, start + 10.05 * k);
            }

            // Beat 4: In-Motion Sunlit Pull-Out Hand-Holding Reveal (15.55*k -> 17.65*k) + Serene Finale (17.65*k -> 20.80*k)
            // Keep s4Groom hidden and crossfade s4CoupleFinal cleanly during peak sunlit pull-out so pergola post never bleeds across Naufal's face
            if (s4CoupleFinal) {
              masterTl.set(s4CoupleFinal, { opacity: 0, scale: 1.52, xPercent: -15.5, yPercent: 11.4, rotation: 0.01, force3D: true }, start + 15.55 * k);
              masterTl.to(s4CoupleFinal, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 2.10 * k, ease: "power2.inOut", force3D: true }, start + 15.55 * k);
              masterTl.to(s4CoupleFinal, { opacity: 1, duration: 0.55 * k, ease: "power2.inOut" }, start + 15.75 * k);
              masterTl.to(s4CoupleFinal, { scale: 1.032, yPercent: -0.4, duration: 3.15 * k, ease: "none", force3D: true }, start + 17.65 * k);
            }
            if (s4Bg) {
              masterTl.to(s4Bg, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 2.10 * k, ease: "power2.inOut", force3D: true }, start + 15.55 * k);
            }
            if (s4Chars) {
              masterTl.to(s4Chars, { scale: 1.0, xPercent: 0, yPercent: 0, duration: 2.10 * k, ease: "power2.inOut", force3D: true }, start + 15.55 * k);
            }
            if (s4Bride) {
              masterTl.to(s4Bride, { opacity: 0, duration: 0.40 * k, ease: "power1.in" }, start + 15.65 * k);
            }
            if (s4Fg) {
              masterTl.to(s4Fg, { scale: 1.04, xPercent: 0, yPercent: -5, rotation: 0, opacity: 0.36, duration: 2.10 * k, ease: "power2.inOut", force3D: true }, start + 15.55 * k);
              masterTl.to(s4Fg, { scale: 1.10, yPercent: -6, opacity: 0.32, duration: 3.15 * k, ease: "none", force3D: true }, start + 17.65 * k);
            }
            if (s4RevealGlow) {
              masterTl.to(s4RevealGlow, { opacity: 0.58, duration: 0.48 * k, ease: "sine.inOut" }, start + 15.62 * k);
              masterTl.to(s4RevealGlow, { opacity: 0, duration: 0.78 * k, ease: "sine.out" }, start + 16.10 * k);
            }
          }

          if (!sceneHideOverlay[index]) {
            if (storyOverlay) {
              masterTl.set(storyOverlay, { opacity: 0, y: 10, force3D: true }, fadeStart);
              masterTl.set(storyOverlay, { opacity: 0, y: 10, force3D: true }, start);
              masterTl.fromTo(
                storyOverlay,
                { opacity: 0, y: 10, force3D: true },
                { opacity: 1, y: 0, duration: 0.60 * k, ease: "power2.out", force3D: true, immediateRender: false },
                start + 0.25 * k
              );
              masterTl.to(
                storyOverlay,
                { opacity: 0, y: -6, duration: 0.45 * k, ease: "power1.inOut", force3D: true },
                start + 2.05 * k
              );
            }
            animatePortraitCard(groomCard, start + 3.85 * k, start + 8.60 * k);
            animatePortraitCard(brideCard, start + 10.50 * k, start + 15.10 * k);
          }
        } else {
          // Fallback zoom if optional video or flat image used
          const mediaTarget = sceneVideos[index] || s4CoupleFinal || img;
          if (mediaTarget) {
            const wideStartPose = { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true };
            const wideAlivePose = { scale: 1.05, xPercent: 0, yPercent: -0.5, rotation: 0.01, force3D: true };
            const groomInPose = { scale: 1.66, xPercent: 26.5, yPercent: 14.5, rotation: 0.01, force3D: true };
            const groomCreepPose = { scale: 1.72, xPercent: 27.0, yPercent: 15.0, rotation: 0.01, force3D: true };
            const brideInPose = { scale: 1.66, xPercent: -27.5, yPercent: 12.0, rotation: 0.01, force3D: true };
            const brideCreepPose = { scale: 1.72, xPercent: -28.0, yPercent: 12.5, rotation: 0.01, force3D: true };
            const wideEndPose = { scale: 1.0, xPercent: 0, yPercent: 0, rotation: 0.01, force3D: true };

            gsap.set(mediaTarget, wideStartPose);
            masterTl.set(mediaTarget, wideStartPose, fadeStart);
            if (!prefersReducedMotion) {
              masterTl.to(mediaTarget, { ...wideAlivePose, duration: Math.max(0.5, start + 2.6 * k - fadeStart), ease: "none" }, fadeStart);
              masterTl.to(mediaTarget, { ...groomInPose, duration: 1.3 * k, ease: "power2.inOut" }, start + 2.6 * k);
              masterTl.to(mediaTarget, { ...groomCreepPose, duration: 5.0 * k, ease: "none" }, start + 3.9 * k);
              masterTl.to(mediaTarget, { ...brideInPose, duration: 1.4 * k, ease: "power2.inOut" }, start + 8.9 * k);
              masterTl.to(mediaTarget, { ...brideCreepPose, duration: 5.0 * k, ease: "none" }, start + 10.3 * k);
              masterTl.to(mediaTarget, { ...wideEndPose, duration: 1.3 * k, ease: "power2.inOut" }, start + 15.3 * k);
            }
          }
          if (!sceneHideOverlay[index]) {
            if (storyOverlay) {
              masterTl.set(storyOverlay, { opacity: 0, y: 10, force3D: true }, fadeStart);
              masterTl.set(storyOverlay, { opacity: 0, y: 10, force3D: true }, start);
              masterTl.fromTo(
                storyOverlay,
                { opacity: 0, y: 10, force3D: true },
                { opacity: 1, y: 0, duration: 0.6 * k, ease: "power2.out", force3D: true, immediateRender: false },
                start + 0.25 * k
              );
              masterTl.to(storyOverlay, { opacity: 0, y: -6, duration: 0.45 * k, ease: "power1.inOut", force3D: true }, start + 2.35 * k);
            }
            animatePortraitCard(groomCard, start + 3.5 * k, start + 8.6 * k);
            animatePortraitCard(brideCard, start + 9.9 * k, start + 15.0 * k);
          }
        }
      }
    });

    // Anchor timeline end to TOTAL_DURATION so Scene 5 plays all 7.0s before transitioning to details
    masterTl.to({}, { duration: 0.01 }, Math.max(0, TOTAL_DURATION - 0.01));
  }

  /* -------------------------------------------------------
     6B. Video Mode Player (saat storyMode === "video")
     ------------------------------------------------------- */
  function setupVideoMode() {
    gsapStage.classList.add("is-hidden");
    storyVideo.classList.remove("is-hidden");
    storyVideo.poster = cfg.posterSrc;

    storyVideo.addEventListener("timeupdate", () => {
      if (storyVideo.duration) {
        updateProgressBars((storyVideo.currentTime / storyVideo.duration) * TOTAL_DURATION);
      }
    });

    storyVideo.addEventListener("ended", () => {
      setPlayButtonState(true);
      showDetails(false);
    });
  }

  /* -------------------------------------------------------
     7. Kontrol Navigasi Layar & Tap Kiri/Kanan Ala IG/WA Story
     ------------------------------------------------------- */
  let clearHoldState = () => {};

  function playStoryFromStart(opts = {}) {
    clearHoldState();
    ensurePreloadStarted();
    ensureSceneMediaAttached(0);
    const activeEl = document.activeElement;
    if (activeEl && (detailsSheet.contains(activeEl) || coverGate.contains(activeEl))) {
      focusQuietly(togglePlayBtn);
    }
    if (detailsTransitionTl) {
      detailsTransitionTl.kill();
      detailsTransitionTl = null;
    }
    if (typeof window.gsap !== "undefined") {
      const resetTargets = [
        detailsSheet,
        endingBg,
        endingBackdrop,
        endingContent,
        endingCardInner,
        endingActions,
        storyProgress,
        stageControls,
      ].filter(Boolean);
      window.gsap.set(resetTargets, { clearProps: "opacity,y,scale,transform" });
      const scene1Veil = scenes[0] ? scenes[0].querySelector(".scene-veil--scene1") : null;
      if (!opts.fromCover && scene1Veil) {
        window.gsap.set(scene1Veil, { clearProps: "opacity" });
      }
    }
    detailsSheet.classList.add("is-hidden");
    storyStage.classList.remove("is-hidden", "is-holding");
    storyStage.removeAttribute("aria-hidden");
    setPlayButtonState(false);
    startParticles();

    if (!audioStartedOnce && !audioStarting && !userMutedAudio && cfg.audioSrc) {
      startBackgroundAudio(true);
    }

    if (typeof window.gsap === "undefined" && cfg.storyMode !== "video") {
      showDetails(true);
      return;
    }

    if (cfg.storyMode === "video") {
      storyVideo.currentTime = 0;
      storyVideo.play().catch(() => {});
    } else if (masterTl) {
      if (opts.fromCover) {
        sceneVideos.forEach((v, i) => {
          if (v && i !== 0 && !v.paused) v.pause();
        });
      } else {
        pauseAllSceneVideos();
      }
      resetSceneVideoOrigins(-1);
      if (scene1IntroVideo && sceneVideos[0] && sceneVideoDelays[0] > 0) {
        sceneVideos[0].classList.remove("is-video-ready");
      }
      masterTl.play(0);
      syncSceneVideos(0, true);
    }
  }

  function togglePlayPause() {
    if (cfg.storyMode === "video") {
      if (storyVideo.paused) {
        storyVideo.play();
        setPlayButtonState(false);
      } else {
        storyVideo.pause();
        setPlayButtonState(true);
      }
      return;
    }

    if (!masterTl) return;
    if (masterTl.progress() >= 0.999) {
      playStoryFromStart();
      return;
    }

    if (isPaused) {
      masterTl.resume();
      setPlayButtonState(false);
      syncSceneVideos(masterTl.time(), true);
    } else {
      masterTl.pause();
      setPlayButtonState(true);
      pauseAllSceneVideos();
    }
  }

  function ensureSceneMediaAttached(idx) {
    if (idx === 0 && scene1IntroVideo) {
      if (scene1IntroVideo.error) {
        fallbackSceneToImage(0);
        return;
      }
      if (!scene1IntroVideo.getAttribute("src") && scene1IntroVideo.dataset.videoSrc) {
        scene1IntroVideo.src = scene1IntroVideo.dataset.videoSrc;
        scene1IntroVideo.load();
      }
    }
    const v = sceneVideos[idx];
    if (v) {
      if (v.error) {
        fallbackSceneToImage(idx);
        return;
      }
      if (!v.getAttribute("src") && v.dataset.videoSrc) {
        v.src = v.dataset.videoSrc;
        v.load();
      }
    }
    const scene = scenes[idx];
    if (scene) {
      scene.querySelectorAll(".scene-img").forEach((img) => {
        if (!img.getAttribute("src") && img.dataset.src) {
          img.src = img.dataset.src;
        }
      });
    }
  }

  function jumpToScene(sceneIndex) {
    const safeIdx = Math.max(0, Math.min(SCENE_COUNT - 1, sceneIndex));
    if (cfg.storyMode === "video" && storyVideo.duration) {
      storyVideo.currentTime = (SCENE_STARTS[safeIdx] / TOTAL_DURATION) * storyVideo.duration;
      return;
    }
    if (!masterTl) return;
    ensureSceneMediaAttached(safeIdx);
    if (scene1IntroVideo) {
      if (safeIdx !== 0 && !scene1IntroVideo.paused) scene1IntroVideo.pause();
      if (scene1IntroVideo.readyState >= 1 && scene1IntroVideo.currentTime > 0.05) {
        scene1IntroVideo.currentTime = 0;
      }
      if (safeIdx === 0 && sceneVideos[0] && sceneVideoDelays[0] > 0) {
        const v0 = sceneVideos[0];
        if (!v0.paused) v0.pause();
        if (v0.readyState >= 1 && v0.currentTime > 0.05) v0.currentTime = 0;
        v0.classList.remove("is-video-ready");
      }
    }
    sceneVideos.forEach((v, i) => {
      if (!v || i === safeIdx) return;
      if (!v.paused) v.pause();
      if (v.readyState >= 1 && v.currentTime > 0.05) {
        v.currentTime = 0;
      }
    });
    resetSceneVideoOrigins(safeIdx);
    const target = SCENE_STARTS[safeIdx];
    masterTl.seek(target, false);
    updateProgressBars(target);
    if (isPaused) {
      masterTl.resume();
      setPlayButtonState(false);
    }
    syncSceneVideos(target, true);
  }

  function goPrevScene() {
    const idx = getCurrentSceneIndex();
    jumpToScene(Math.max(0, idx - 1));
  }

  function goNextScene() {
    const idx = getCurrentSceneIndex();
    if (idx < SCENE_COUNT - 1) {
      jumpToScene(idx + 1);
    } else {
      showDetails(false);
    }
  }

  function showDetails(immediate = false) {
    clearHoldState();
    if (endingBg && !endingBg.getAttribute("src") && endingBg.dataset.src) {
      endingBg.src = endingBg.dataset.src;
    }
    if (cfg.storyMode === "video") {
      storyVideo.pause();
    } else {
      if (masterTl) masterTl.pause();
      pauseAllSceneVideos();
    }

    if (detailsTransitionTl) {
      detailsTransitionTl.kill();
      detailsTransitionTl = null;
    }

    if (immediate || prefersReducedMotion || typeof window.gsap === "undefined") {
      stopParticles();
      const activeEl = document.activeElement;
      if (activeEl && (storyStage.contains(activeEl) || coverGate.contains(activeEl))) {
        focusQuietly(mapsLink || backToStoryBtn);
      }
      storyStage.classList.add("is-hidden");
      storyStage.setAttribute("aria-hidden", "true");
      detailsSheet.classList.remove("is-hidden");
      if (typeof window.gsap !== "undefined") {
        const resetTargets = [
          detailsSheet,
          endingBg,
          endingBackdrop,
          endingContent,
          endingCardInner,
          endingActions,
          storyProgress,
          stageControls,
        ].filter(Boolean);
        window.gsap.set(resetTargets, { clearProps: "opacity,y,scale,rotation,transform" });
      }
      return;
    }

    const gsap = window.gsap;
    const fadeOutTargets = [
      storyProgress,
      stageControls,
    ].filter(Boolean);

    // Seamless over clip_05.mp4 final frame: kartu krem meluncur naik keluar dari mulut amplop
    detailsSheet.classList.remove("is-hidden");
    gsap.set(detailsSheet, { opacity: 0 });
    if (endingBg) gsap.set(endingBg, { scale: 1, force3D: true });
    if (endingBackdrop) gsap.set(endingBackdrop, { opacity: 0 });
    if (endingContent) gsap.set(endingContent, { opacity: 0, y: 58, scale: 0.64, rotation: -2.2, force3D: true });
    if (endingCardInner) gsap.set(endingCardInner, { opacity: 0, y: 8, force3D: true });
    if (endingActions) gsap.set(endingActions, { opacity: 0, y: 8, force3D: true });

    detailsTransitionTl = gsap.timeline({
      onComplete: () => {
        stopParticles();
        const activeEl = document.activeElement;
        if (activeEl && (storyStage.contains(activeEl) || coverGate.contains(activeEl))) {
          focusQuietly(mapsLink || backToStoryBtn);
        }
        storyStage.classList.add("is-hidden");
        storyStage.setAttribute("aria-hidden", "true");
        gsap.set(fadeOutTargets, { clearProps: "opacity" });
        detailsTransitionTl = null;
      },
    });

    if (fadeOutTargets.length) {
      detailsTransitionTl.to(fadeOutTargets, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 0);
    }
    detailsTransitionTl.to(detailsSheet, { opacity: 1, duration: 0.24, ease: "power1.out" }, 0);
    if (endingContent) {
      // Beat 1: emerge upward from envelope mouth with gentle natural unfold tilt
      detailsTransitionTl.to(endingContent, { opacity: 1, y: -12, scale: 0.9, rotation: -0.3, duration: 0.54, ease: "power2.out", force3D: true }, 0.1);
      // Beat 2: glide forward & settle cleanly
      detailsTransitionTl.to(endingContent, { y: 0, scale: 1, rotation: 0, duration: 0.58, ease: "power3.out", force3D: true }, 0.6);
    }
    if (endingBackdrop) {
      detailsTransitionTl.to(endingBackdrop, { opacity: 1, duration: 0.9, ease: "power2.out" }, 0.18);
    }
    if (endingBg) {
      detailsTransitionTl.to(endingBg, { scale: 1.045, duration: 1.1, ease: "power2.out", force3D: true }, 0.18);
    }
    if (endingCardInner) {
      detailsTransitionTl.to(endingCardInner, { opacity: 1, y: 0, duration: 0.68, ease: "power2.out", force3D: true }, 0.36);
    }
    if (endingActions) {
      detailsTransitionTl.to(endingActions, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", force3D: true }, 0.68);
    }
  }

  /* -------------------------------------------------------
     8. Full Preloader 0% -> 100% Sebelum Cerita Dimulai
     ------------------------------------------------------- */
  function setLoaderProgress(percent) {
    const pct = Math.max(0, Math.min(100, Math.round(percent)));
    if (loaderFill) loaderFill.style.width = `${pct}%`;
    if (loaderPercent) loaderPercent.textContent = `${pct}%`;
  }

  function finishPreload() {
    if (assetsReady) return;
    if (lightModeOfferTimer) {
      window.clearTimeout(lightModeOfferTimer);
      lightModeOfferTimer = null;
    }
    if (openLightModeBtn) openLightModeBtn.classList.add("is-hidden");
    setLoaderProgress(100);
    assetsReady = true;
    window.setTimeout(() => {
      if (coverLoader) coverLoader.classList.add("is-hidden");
      if (openStoryBtn) {
        openStoryBtn.classList.remove("is-hidden");
        if (!prefersReducedMotion && typeof window.gsap !== "undefined") {
          window.gsap.fromTo(openStoryBtn, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
        }
      }
    }, 220);
  }

  function decodeImageElement(imgEl) {
    if (!imgEl) return Promise.resolve();
    const src = imgEl.getAttribute("src");
    if (!src) return Promise.resolve();

    const loaded = imgEl.complete && imgEl.naturalWidth > 0
      ? Promise.resolve()
      : new Promise((resolve) => {
          imgEl.addEventListener("load", resolve, { once: true });
          imgEl.addEventListener("error", resolve, { once: true });
        });

    return loaded.then(() => (typeof imgEl.decode === "function" ? imgEl.decode().catch(() => {}) : undefined));
  }

  function revealCoverIfReady(coverEl) {
    if (!coverEl) return;
    if (coverEl.complete && coverEl.naturalWidth > 0) {
      coverEl.classList.add("is-loaded");
    }
  }

  function waitCoverReady(coverEl, maxWaitMs = 4000) {
    if (!coverEl) return Promise.resolve();
    let settled = false;
    const decodePromise = decodeImageElement(coverEl).then(() => {
      settled = true;
      revealCoverIfReady(coverEl);
    });
    const timeoutPromise = new Promise((resolve) => {
      window.setTimeout(() => {
        if (!settled && !coverEl.complete) {
          coverEl.addEventListener("load", () => {
            decodeImageElement(coverEl).then(() => revealCoverIfReady(coverEl));
          }, { once: true });
        }
        revealCoverIfReady(coverEl);
        resolve();
      }, maxWaitMs);
    });
    return Promise.race([decodePromise, timeoutPromise]);
  }

  function warmStoryFonts(maxWaitMs = 1200) {
    if (!document.fonts || typeof document.fonts.load !== "function") {
      return Promise.resolve();
    }
    const specs = [
      '400 18px "Lora"',
      '500 18px "Lora"',
      '600 18px "Lora"',
      'italic 400 18px "Lora"',
      'italic 500 18px "Lora"',
      '500 24px "Caveat"',
      '600 28px "Caveat"',
      '500 16px "DM Sans"',
    ];
    return Promise.race([
      Promise.all(specs.map((font) => document.fonts.load(font).catch(() => null))),
      new Promise((resolve) => window.setTimeout(resolve, maxWaitMs)),
    ]);
  }

  function inferMimeType(url, headerType) {
    const clean = (headerType || "").split(";")[0].trim().toLowerCase();
    if (clean === "audio/mp4a-latm") return "audio/mp4";
    if (clean && clean !== "application/octet-stream") return clean;
    if (/\.mp4($|\?)/i.test(url)) return "video/mp4";
    if (/\.m4a($|\?)/i.test(url)) return "audio/mp4";
    if (/\.mp3($|\?)/i.test(url)) return "audio/mpeg";
    if (/\.jpe?g($|\?)/i.test(url)) return "image/jpeg";
    if (/\.png($|\?)/i.test(url)) return "image/png";
    if (/\.webp($|\?)/i.test(url)) return "image/webp";
    return clean || "application/octet-stream";
  }

  function createAbortController() {
    if (typeof window.AbortController === "function") {
      return new window.AbortController();
    }
    const listeners = [];
    const signal = {
      aborted: false,
      addEventListener(type, fn) {
        if (type === "abort" && typeof fn === "function") listeners.push(fn);
      },
      removeEventListener(type, fn) {
        const idx = listeners.indexOf(fn);
        if (idx !== -1) listeners.splice(idx, 1);
      },
    };
    return {
      signal,
      abort() {
        if (signal.aborted) return;
        signal.aborted = true;
        listeners.slice().forEach((fn) => {
          try {
            fn();
          } catch (_) {}
        });
      },
    };
  }

  async function fetchWithProgress(url, onProgress, timeoutMs = 14000, parentSignal = null) {
    const controller = createAbortController();
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const onParentAbort = () => controller.abort();
    if (parentSignal) {
      if (parentSignal.aborted) {
        controller.abort();
      } else {
        parentSignal.addEventListener("abort", onParentAbort, { once: true });
      }
    }

    try {
      const fetchOpts =
        typeof window.AbortController === "function" ? { signal: controller.signal } : {};
      const res = await fetch(url, fetchOpts);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      const contentLength = Number(res.headers.get("content-length") || 0);
      const mimeType = inferMimeType(url, res.headers.get("content-type"));

      if (!res.body || typeof res.body.getReader !== "function") {
        const blob = await res.blob();
        onProgress(blob.size || 1, blob.size || 1);
        return blob;
      }

      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.byteLength;
        onProgress(received, contentLength);
      }

      onProgress(received, contentLength || received || 1);
      return new Blob(chunks, { type: mimeType });
    } catch (err) {
      if (timedOut) {
        throw new Error(`Timeout fetching ${url}`);
      }
      throw err;
    } finally {
      window.clearTimeout(timer);
      if (parentSignal) {
        parentSignal.removeEventListener("abort", onParentAbort);
      }
    }
  }

  async function fetchWithRetry(url, onProgress, timeoutMs = 14000, retries = 1, parentSignal = null) {
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      if (parentSignal && parentSignal.aborted) {
        throw new Error("Aborted");
      }
      try {
        return await fetchWithProgress(url, onProgress, timeoutMs, parentSignal);
      } catch (err) {
        lastErr = err;
        if (attempt === retries || (parentSignal && parentSignal.aborted)) {
          throw lastErr;
        }
      }
    }
    throw lastErr;
  }

  function waitVideoReady(videoEl) {
    if (!videoEl) return Promise.resolve(true);
    if (videoEl.readyState >= 2) return Promise.resolve(true);

    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        resolve(ok);
      };
      const timer = window.setTimeout(() => done(true), 2500);
      videoEl.addEventListener("loadeddata", () => done(true), { once: true });
      videoEl.addEventListener("canplay", () => done(true), { once: true });
      videoEl.addEventListener("error", () => done(false), { once: true });
    });
  }

  function preParkAudio() {
    if (!cfg.audioSrc || !bgmAudio.src || bgmAudio.readyState < 1) return;
    const targetStart =
      bgmAudio.duration && Number.isFinite(bgmAudio.duration)
        ? Math.min(AUDIO_START_SEC, Math.max(0, bgmAudio.duration - 1))
        : AUDIO_START_SEC;
    if (Math.abs(bgmAudio.currentTime - targetStart) > 0.5) {
      try {
        bgmAudio.currentTime = targetStart;
      } catch (_) {}
    }
  }

  function waitAudioReady(audioEl) {
    if (!audioEl || !cfg.audioSrc) return Promise.resolve(true);
    if (audioEl.readyState >= 1) {
      preParkAudio();
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      let settled = false;
      const done = (ok) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (ok) preParkAudio();
        resolve(ok);
      };
      const timer = window.setTimeout(() => done(true), 2500);
      audioEl.addEventListener("loadedmetadata", () => done(true), { once: true });
      audioEl.addEventListener("canplay", () => done(true), { once: true });
      audioEl.addEventListener("error", () => done(false), { once: true });
    });
  }

  function startBackgroundPreload(backgroundUrls, backgroundImgs, backgroundVideos, bgImgUrlSet) {
    if (!backgroundUrls.length) return;
    const bgAbort = createAbortController();
    const bgTimer = window.setTimeout(() => {
      bgAbort.abort();
    }, 90000);

    const attachRemainingBgImgs = () => {
      backgroundImgs.forEach((imgEl) => {
        if (imgEl && !imgEl.getAttribute("src") && imgEl.dataset.src) {
          imgEl.src = imgEl.dataset.src;
        }
      });
    };

    const imgsByUrl = new Map();
    backgroundImgs.forEach((imgEl) => {
      const orig = imgEl.dataset.src || imgEl.getAttribute("src");
      if (!orig) return;
      if (!imgsByUrl.has(orig)) imgsByUrl.set(orig, []);
      imgsByUrl.get(orig).push(imgEl);
    });

    const videosByUrl = new Map();
    backgroundVideos.forEach((item) => {
      if (!videosByUrl.has(item.url)) videosByUrl.set(item.url, []);
      videosByUrl.get(item.url).push(item);
    });

    let queueIdx = 0;
    const concurrency = Math.min(2, backgroundUrls.length);
    const noopProgress = () => {};

    const runBgWorker = async () => {
      while (queueIdx < backgroundUrls.length) {
        if (bgAbort.signal.aborted) break;
        const url = backgroundUrls[queueIdx];
        queueIdx += 1;
        const isImg = bgImgUrlSet.has(url);

        try {
          const blob = isImg
            ? await fetchWithRetry(url, noopProgress, 25000, 1, bgAbort.signal)
            : await fetchWithProgress(url, noopProgress, 30000, bgAbort.signal);
          const blobUrl = URL.createObjectURL(blob);
          createdBlobUrls.push(blobUrl);

          const matchingImgs = imgsByUrl.get(url) || [];
          matchingImgs.forEach((imgEl) => {
            if (!imgEl.getAttribute("src")) {
              imgEl.src = blobUrl;
              decodeImageElement(imgEl);
            }
          });

          const matchingVideos = videosByUrl.get(url) || [];
          for (const item of matchingVideos) {
            if (!item.videoEl || !item.videoEl.parentNode) continue;
            if (item.videoEl.getAttribute("src")) continue;
            item.videoEl.src = blobUrl;
            item.videoEl.load();
            const ok = await waitVideoReady(item.videoEl);
            if (!ok && item.videoEl.parentNode) {
              item.videoEl.src = item.url;
              item.videoEl.load();
              const directOk = await waitVideoReady(item.videoEl);
              if (!directOk) {
                await fallbackSceneToImage(item.idx);
              }
            }
            if (!storyStage.classList.contains("is-hidden") && masterTl && !isPaused) {
              syncSceneVideos(masterTl.time(), false);
            }
          }
        } catch (_) {
          const matchingImgs = imgsByUrl.get(url) || [];
          matchingImgs.forEach((imgEl) => {
            if (!imgEl.getAttribute("src") && imgEl.dataset.src) {
              imgEl.src = imgEl.dataset.src;
            }
          });
          const matchingVideos = videosByUrl.get(url) || [];
          for (const item of matchingVideos) {
            if (!item.videoEl || !item.videoEl.parentNode) continue;
            if (item.videoEl.error) {
              await fallbackSceneToImage(item.idx);
              continue;
            }
            if (!item.videoEl.getAttribute("src")) {
              item.videoEl.src = item.url;
              item.videoEl.load();
              const directOk = await waitVideoReady(item.videoEl);
              if (!directOk) {
                await fallbackSceneToImage(item.idx);
              }
            } else if (item.videoEl.readyState < 2) {
              const directOk = await waitVideoReady(item.videoEl);
              if (!directOk) {
                await fallbackSceneToImage(item.idx);
              }
            }
          }
        }
      }
    };

    const clearBgTimer = () => {
      window.clearTimeout(bgTimer);
      attachRemainingBgImgs();
    };
    Promise.all(Array.from({ length: concurrency }, () => runBgWorker())).then(
      clearBgTimer,
      clearBgTimer
    );
  }

  function detectSlowFromCover(coverBg, elapsedMs) {
    if (!coverBg || typeof performance === "undefined" || typeof performance.getEntriesByName !== "function") {
      return elapsedMs > 7500;
    }
    const url = coverBg.currentSrc || coverBg.src || "";
    const entries = url ? performance.getEntriesByName(url) : [];
    const entry = entries.length ? entries[entries.length - 1] : null;
    if (entry && entry.transferSize === 0 && entry.duration < 500) {
      return false;
    }
    if (entry && entry.transferSize > 50000) {
      const hasTransferTiming = entry.responseStart > 0 && entry.responseEnd > entry.responseStart;
      const transferMs = hasTransferTiming ? entry.responseEnd - entry.responseStart : entry.duration;
      if (transferMs >= 150) {
        const mbps = (entry.transferSize * 8) / (transferMs * 1000);
        return mbps < 0.6;
      }
      return false;
    }
    return elapsedMs > 7500;
  }

  async function preloadHybridAssets() {
    // Tahap 0: Pastikan gambar sampul awal selesai dimuat & ukur kecepatan nyata (berfungsi juga di iPhone)
    const coverBg = document.querySelector(".cover-bg");
    const coverStartTs = typeof performance !== "undefined" ? performance.now() : Date.now();
    await waitCoverReady(coverBg, 8000);
    const coverElapsedMs = (typeof performance !== "undefined" ? performance.now() : Date.now()) - coverStartTs;
    setLoaderProgress(5);

    if (!slowNetworkMode && !lightModeActive && detectSlowFromCover(coverBg, coverElapsedMs)) {
      lightModeActive = true;
      for (let i = 0; i < SCENE_COUNT; i += 1) {
        if (sceneHasVideo[i] || (i === 0 && scene1IntroVideo)) {
          await fallbackSceneToImage(i, true);
        }
      }
    }

    const coverSrc = coverBg ? coverBg.getAttribute("src") || "" : "";
    const endingBg = detailsSheet.querySelector(".ending-bg");
    const activeSceneImgs = [];
    scenes.forEach((scene, idx) => {
      scene.querySelectorAll(".scene-img").forEach((imgEl) => {
        activeSceneImgs.push({ idx, imgEl });
      });
    });
    const deferredImgs = [
      ...activeSceneImgs.map((item) => item.imgEl),
      ...(endingBg ? [endingBg] : []),
    ].filter((el) => el.dataset.src || el.getAttribute("src"));

    const activeVideos = [
      ...(scene1IntroVideo && scene1IntroVideo.dataset.videoSrc
        ? [{ idx: 0, videoEl: scene1IntroVideo, url: scene1IntroVideo.dataset.videoSrc }]
        : []),
      ...sceneVideos
        .map((videoEl, idx) => ({ idx, videoEl, url: videoEl ? videoEl.dataset.videoSrc : "" }))
        .filter((item) => item.videoEl && item.url),
    ];

    // Fase A Kritis: Foto dulu, baru video Scene 1 (audio streaming mulai 0:00 agar cepat masuk)
    const CRITICAL_SCENE_COUNT = Math.min(2, SCENE_COUNT);
    const preloadAudio = Boolean(cfg.audioSrc && networkProfile === "fast" && !lightModeActive && AUDIO_START_SEC > 0);

    const criticalImgUrlList = [];
    const criticalVideoUrlList = [];
    const criticalImgs = [];
    const criticalVideos = [];
    const backgroundImgs = [];
    const backgroundVideos = [];

    scenes.forEach((scene, idx) => {
      const vUrl = (sceneVideos[idx] && sceneVideos[idx].dataset.videoSrc) || "";
      const isCrit = idx < CRITICAL_SCENE_COUNT;
      const sceneImgs = Array.from(scene.querySelectorAll(".scene-img"));

      if (idx === 0 && scene1IntroVideo && scene1IntroVideo.dataset.videoSrc) {
        const ivUrl = scene1IntroVideo.dataset.videoSrc;
        criticalVideoUrlList.push(ivUrl);
        criticalVideos.push({ idx, videoEl: scene1IntroVideo, url: ivUrl });
      }

      if (vUrl) {
        if (isCrit) {
          criticalVideoUrlList.push(vUrl);
          criticalVideos.push({ idx, videoEl: sceneVideos[idx], url: vUrl });
        } else {
          backgroundVideos.push({ idx, videoEl: sceneVideos[idx], url: vUrl });
        }
      }

      sceneImgs.forEach((img) => {
        const iUrl = img ? img.dataset.src || img.getAttribute("src") || "" : "";
        if (!iUrl) return;
        if (iUrl === coverSrc && !img.getAttribute("src")) {
          img.src = coverSrc;
        }
        if (isCrit) {
          if (iUrl !== coverSrc) criticalImgUrlList.push(iUrl);
          criticalImgs.push(img);
        } else {
          backgroundImgs.push(img);
        }
      });
    });

    const criticalUrlList = [...criticalImgUrlList, ...criticalVideoUrlList];
    if (preloadAudio) criticalUrlList.push(cfg.audioSrc);
    const uniqueCriticalUrls = Array.from(new Set(criticalUrlList));
    const criticalUrlSet = new Set(uniqueCriticalUrls);

    // Fase B Latar: SELURUH foto dulu (03_kafe, 04_pengantin, 05a_pesawat, 05b_kertas), baru video
    const bgUrlList = [];
    backgroundImgs.forEach((imgEl) => {
      const u = imgEl.dataset.src || imgEl.getAttribute("src") || "";
      if (u && u !== coverSrc && !criticalUrlSet.has(u)) bgUrlList.push(u);
    });
    if (endingBg && !endingBg.getAttribute("src")) {
      const eUrl = endingBg.dataset.src || "";
      if (eUrl && eUrl !== coverSrc && !criticalUrlSet.has(eUrl)) {
        bgUrlList.push(eUrl);
      }
      backgroundImgs.push(endingBg);
    }
    backgroundVideos.forEach((item) => {
      if (!criticalUrlSet.has(item.url)) bgUrlList.push(item.url);
    });
    const uniqueBackgroundUrls = Array.from(new Set(bgUrlList));

    const critImgUrlSet = new Set(
      criticalImgs
        .map((el) => el.dataset.src || el.getAttribute("src"))
        .filter((u) => Boolean(u) && u !== coverSrc && criticalUrlSet.has(u))
    );
    const bgImgUrlSet = new Set(
      backgroundImgs
        .map((el) => el.dataset.src || el.getAttribute("src"))
        .filter((u) => Boolean(u) && u !== coverSrc && !criticalUrlSet.has(u))
    );

    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (!isHttp || typeof window.fetch !== "function") {
      let doneCount = 0;
      const hasAudio = Boolean(cfg.audioSrc);
      const totalItems = Math.max(
        1,
        deferredImgs.length + activeVideos.length + (hasAudio ? 1 : 0)
      );
      deferredImgs.forEach((imgEl) => {
        if (!imgEl.getAttribute("src") && imgEl.dataset.src) {
          imgEl.src = imgEl.dataset.src;
        }
      });
      activeVideos.forEach((item) => {
        item.videoEl.src = item.url;
        item.videoEl.load();
      });
      if (hasAudio) {
        bgmAudio.preload = "auto";
        bgmAudio.src = cfg.audioSrc;
        bgmAudio.load();
      }
      await Promise.all([
        ...deferredImgs.map((imgEl) =>
          decodeImageElement(imgEl).then(() => {
            doneCount += 1;
            setLoaderProgress(5 + (doneCount / totalItems) * 95);
          })
        ),
        ...activeVideos.map((item) =>
          waitVideoReady(item.videoEl).then(async (ok) => {
            if (!ok) {
              await fallbackSceneToImage(item.idx);
            }
            doneCount += 1;
            setLoaderProgress(5 + (doneCount / totalItems) * 95);
          })
        ),
        ...(hasAudio
          ? [
              waitAudioReady(bgmAudio).then(() => {
                doneCount += 1;
                setLoaderProgress(5 + (doneCount / totalItems) * 95);
              }),
            ]
          : []),
        warmStoryFonts(1200),
      ]);
      finishPreload();
      return;
    }

    const FALLBACK_WEIGHT = 900 * 1024;
    const stateByUrl = new Map();
    uniqueCriticalUrls.forEach((url) => {
      stateByUrl.set(url, { received: 0, total: 0, done: false });
    });

    let highestPct = 5;
    const recomputeProgress = () => {
      if (!uniqueCriticalUrls.length) {
        setLoaderProgress(90);
        return;
      }
      let loadedBytes = 0;
      let totalBytes = 0;
      stateByUrl.forEach((st) => {
        const expected = st.total > 0 ? st.total : st.done ? st.received || 1 : FALLBACK_WEIGHT;
        loadedBytes += st.done ? expected : Math.min(st.received, expected);
        totalBytes += expected;
      });
      const ratio = totalBytes > 0 ? Math.min(1, loadedBytes / totalBytes) : 1;
      const nextPct = 5 + ratio * 85;
      if (nextPct > highestPct) {
        highestPct = nextPct;
        setLoaderProgress(highestPct);
      }
    };

    const globalAbort = createAbortController();
    activePreloadAbort = globalAbort;
    const globalCeilingTimer = window.setTimeout(() => {
      globalAbort.abort();
    }, 20000);
    if (lightModeOfferTimer) window.clearTimeout(lightModeOfferTimer);
    lightModeOfferTimer = window.setTimeout(() => {
      if (!assetsReady && openLightModeBtn) {
        openLightModeBtn.classList.remove("is-hidden");
      }
    }, 15000);

    try {
      const blobMap = new Map();
      const failedUrls = new Set();

      let queueIdx = 0;
      const concurrency = Math.min(3, uniqueCriticalUrls.length);
      const runWorker = async () => {
        while (queueIdx < uniqueCriticalUrls.length) {
          if (globalAbort.signal.aborted) break;
          const url = uniqueCriticalUrls[queueIdx];
          queueIdx += 1;
          const st = stateByUrl.get(url);
          const isImg = critImgUrlSet.has(url);
          try {
            const blob = isImg
              ? await fetchWithRetry(
                  url,
                  (received, total) => {
                    st.received = received;
                    if (total > 0) st.total = total;
                    recomputeProgress();
                  },
                  25000,
                  1,
                  globalAbort.signal
                )
              : await fetchWithProgress(
                  url,
                  (received, total) => {
                    st.received = received;
                    if (total > 0) st.total = total;
                    recomputeProgress();
                  },
                  25000,
                  globalAbort.signal
                );
            const blobUrl = URL.createObjectURL(blob);
            createdBlobUrls.push(blobUrl);
            blobMap.set(url, blobUrl);
          } catch (_) {
            failedUrls.add(url);
          } finally {
            st.done = true;
            recomputeProgress();
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, () => runWorker()));
      window.clearTimeout(globalCeilingTimer);

      criticalImgs.forEach((imgEl) => {
        const orig = imgEl.dataset.src || imgEl.getAttribute("src");
        if (!orig) return;
        if (orig === coverSrc) {
          imgEl.src = coverSrc;
          return;
        }
        imgEl.src = blobMap.has(orig) ? blobMap.get(orig) : orig;
      });

      const hasAudioBlob = Boolean(preloadAudio && !failedUrls.has(cfg.audioSrc) && blobMap.has(cfg.audioSrc));
      if (hasAudioBlob) {
        bgmAudio.preload = "auto";
        bgmAudio.src = blobMap.get(cfg.audioSrc);
        bgmAudio.load();
      } else if (cfg.audioSrc) {
        bgmAudio.preload = "metadata";
        bgmAudio.src = cfg.audioSrc;
      }

      const readyVideos = [];
      for (const item of criticalVideos) {
        if (failedUrls.has(item.url) || !blobMap.has(item.url)) {
          await fallbackSceneToImage(item.idx);
        } else {
          item.videoEl.src = blobMap.get(item.url);
          item.videoEl.load();
          readyVideos.push(item);
        }
      }

      const allImgsToDecode = [...criticalImgs];
      const mediaReadyCount = Math.max(1, allImgsToDecode.length + readyVideos.length + (hasAudioBlob ? 1 : 0));
      let decoded = 0;
      await Promise.all([
        ...allImgsToDecode.map((imgEl) =>
          decodeImageElement(imgEl).then(() => {
            decoded += 1;
            setLoaderProgress(90 + (decoded / mediaReadyCount) * 10);
          })
        ),
        ...readyVideos.map((item) =>
          waitVideoReady(item.videoEl).then(async (ok) => {
            if (!ok) {
              item.videoEl.src = item.url;
              item.videoEl.load();
              const directOk = await waitVideoReady(item.videoEl);
              if (!directOk) {
                await fallbackSceneToImage(item.idx);
              }
            }
            decoded += 1;
            setLoaderProgress(90 + (decoded / mediaReadyCount) * 10);
          })
        ),
        ...(hasAudioBlob
          ? [
              waitAudioReady(bgmAudio).then(() => {
                decoded += 1;
                setLoaderProgress(90 + (decoded / mediaReadyCount) * 10);
              }),
            ]
          : []),
        warmStoryFonts(1200),
      ]);

      startBackgroundPreload(uniqueBackgroundUrls, backgroundImgs, backgroundVideos, bgImgUrlSet);
      finishPreload();
    } catch (_) {
      window.clearTimeout(globalCeilingTimer);
      deferredImgs.forEach((imgEl) => {
        if (!imgEl.getAttribute("src") && imgEl.dataset.src) {
          imgEl.src = imgEl.dataset.src;
        }
      });
      if (cfg.audioSrc) {
        bgmAudio.preload = "metadata";
        bgmAudio.src = cfg.audioSrc;
      }
      for (const item of activeVideos) {
        await fallbackSceneToImage(item.idx);
      }
      await Promise.all(
        deferredImgs.map((imgEl) => decodeImageElement(imgEl))
      );
      finishPreload();
    }
  }

  async function preloadVideoMode() {
    await waitCoverReady(document.querySelector(".cover-bg"), 4000);
    setLoaderProgress(5);
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    if (!isHttp || typeof window.fetch !== "function") {
      storyVideo.src = cfg.videoSrc;
      storyVideo.load();
      await new Promise((resolve) => {
        if (storyVideo.readyState >= 3) {
          resolve();
          return;
        }
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };
        storyVideo.addEventListener("canplaythrough", done, { once: true });
        storyVideo.addEventListener("error", done, { once: true });
        window.setTimeout(done, 4000);
      });
      finishPreload();
      return;
    }

    try {
      const videoBlob = await fetchWithProgress(cfg.videoSrc, (received, total) => {
        if (total > 0) {
          setLoaderProgress((received / total) * 95);
        }
      });
      storyVideo.src = URL.createObjectURL(videoBlob);
      await new Promise((resolve) => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };
        storyVideo.addEventListener("canplay", done, { once: true });
        storyVideo.addEventListener("error", done, { once: true });
        window.setTimeout(done, 1500);
      });
      finishPreload();
    } catch (_) {
      cfg.storyMode = "gsap";
      storyVideo.classList.add("is-hidden");
      gsapStage.classList.remove("is-hidden");
      setupHybridScenes();
      buildGsapStory();
      await preloadHybridAssets();
    }
  }

  function preloadAllAssets() {
    if (cfg.storyMode === "video") {
      readyPromise = preloadVideoMode();
    } else {
      readyPromise = preloadHybridAssets();
    }
  }

  function ensurePreloadStarted() {
    if (preloadStarted) return;
    preloadStarted = true;
    preloadAllAssets();
  }

  /* -------------------------------------------------------
     9. Wire Events, Deep-Link Hash & Init
     ------------------------------------------------------- */
  const endingBgEl = detailsSheet.querySelector(".ending-bg");
  if (endingBgEl) {
    endingBgEl.addEventListener("error", () => {
      endingBgEl.classList.add("is-hidden");
    });
  }

  hydrateConfig();
  initParticles();

  if (cfg.storyMode === "video") {
    setupVideoMode();
  } else {
    setupHybridScenes();
    buildGsapStory();
  }

  function seekVideoFrameForHash(videoEl, offsetSec) {
    if (!videoEl || offsetSec < 0) return;
    const seekOnce = () => {
      const maxT =
        videoEl.duration && Number.isFinite(videoEl.duration)
          ? Math.max(0, videoEl.duration - 0.04)
          : offsetSec;
      videoEl.currentTime = Math.min(offsetSec, maxT);
      videoEl.pause();
      if (videoEl.readyState >= 2) {
        videoEl.classList.add("is-video-ready");
      } else {
        videoEl.addEventListener("seeked", () => videoEl.classList.add("is-video-ready"), { once: true });
        videoEl.addEventListener("canplay", () => videoEl.classList.add("is-video-ready"), { once: true });
      }
    };
    if (videoEl.readyState >= 1) {
      seekOnce();
    } else {
      videoEl.addEventListener("loadedmetadata", seekOnce, { once: true });
      videoEl.addEventListener("loadeddata", seekOnce, { once: true });
    }
  }

  function applyHashRoute() {
    const hash = (window.location.hash || "").toLowerCase();
    if (hash === "#detail") {
      coverGate.classList.add("is-hidden");
      showDetails(true);
      return;
    }
    ensurePreloadStarted();
    const match = hash.match(/^#adegan-([1-5])$/);
    if (match) {
      const requestedOrigIdx = Number(match[1]) - 1;
      let activeIdx = activeEntries.findIndex((e) => e.origIdx === requestedOrigIdx);
      if (activeIdx === -1) {
        activeIdx = activeEntries.findIndex((e) => e.origIdx > requestedOrigIdx);
        if (activeIdx === -1) activeIdx = Math.max(0, activeEntries.length - 1);
      }
      const resolvedOrigIdx = activeEntries[activeIdx].origIdx;
      coverGate.classList.add("is-hidden");
      detailsSheet.classList.add("is-hidden");
      storyStage.classList.remove("is-hidden");
      storyStage.removeAttribute("aria-hidden");
      const previewOffsets = [0.9, 2.5, 2.5, 6.2, 0.8];
      const offset = previewOffsets[resolvedOrigIdx] || 2.0;
      const targetTime = Math.min(TOTAL_DURATION - 0.1, SCENE_STARTS[activeIdx] + offset);
      setPlayButtonState(true);
      ensureSceneMediaAttached(activeIdx);
      pauseAllSceneVideos();
      if (masterTl) {
        masterTl.pause(targetTime);
        updateProgressBars(targetTime);
      }
      readyPromise.then(() => {
        ensureSceneMediaAttached(activeIdx);
        pauseAllSceneVideos();
        if (activeIdx === 0 && scene1IntroVideo && offset < (sceneVideoDelays[0] || 0)) {
          seekVideoFrameForHash(scene1IntroVideo, offset * scene1IntroRate);
        } else if (sceneVideos[activeIdx]) {
          const vDelay = sceneVideoDelays[activeIdx] || 0;
          if (offset >= vDelay) {
            seekVideoFrameForHash(sceneVideos[activeIdx], offset - vDelay);
          }
        }
      });
    }
  }

  const initialHash = (window.location.hash || "").toLowerCase();
  applyHashRoute();
  if (initialHash !== "#detail") {
    ensurePreloadStarted();
  }
  window.addEventListener("hashchange", applyHashRoute);

  function openStoryFromCover() {
    storyStage.classList.remove("is-hidden");
    storyStage.removeAttribute("aria-hidden");
    startBackgroundAudio(true);

    // iOS Safari gesture-unlock video pertama saat tombol ditekan (jeda lagi jika memakai videoDelay Hybrid)
    if (cfg.storyMode !== "video" && scene1IntroVideo) {
      scene1IntroVideo.muted = true;
      scene1IntroVideo.volume = 0;
      if (scene1IntroVideo.readyState >= 2) {
        scene1IntroVideo.classList.add("is-video-ready");
      }
      if (scene1IntroVideo.readyState >= 1 && scene1IntroVideo.currentTime > 0.04) {
        scene1IntroVideo.currentTime = 0;
      }
      scene1IntroVideo.play().catch((err) => {
        if (err && err.name === "NotAllowedError") fallbackSceneToImage(0);
      });
    }
    if (cfg.storyMode !== "video" && sceneVideos[0]) {
      const v0 = sceneVideos[0];
      v0.muted = true;
      v0.volume = 0;
      if (scene1IntroVideo && sceneVideoDelays[0] > 0) {
        v0.classList.remove("is-video-ready");
      }
      scene0UnlockPending = true;
      const finishUnlock = () => {
        scene0UnlockPending = false;
        if (sceneVideoDelays[0] > 0 && masterTl && masterTl.time() < sceneVideoDelays[0]) {
          v0.pause();
          if (v0.readyState >= 1 && v0.currentTime > 0.04) v0.currentTime = 0;
        }
      };
      const p = v0.play();
      if (p && typeof p.then === "function") {
        p.then(finishUnlock, (err) => {
          finishUnlock();
          if (err && err.name === "NotAllowedError") fallbackSceneToImage(0);
        });
      } else {
        finishUnlock();
      }
    }

    // Start timeline & video sync on the exact same frame as cover release
    playStoryFromStart({ fromCover: true });

    if (!prefersReducedMotion && typeof window.gsap !== "undefined") {
      const coverBgEl = coverGate.querySelector(".cover-bg");
      const coverLqipEl = coverGate.querySelector(".cover-lqip");
      const coverScrimEl = coverGate.querySelector(".cover-scrim");
      const coverContent = coverGate.querySelector(".cover-content");
      const scene1Veil = scenes[0] ? scenes[0].querySelector(".scene-veil--scene1") : null;
      const bgLayers = [coverBgEl, coverLqipEl].filter(Boolean);
      const allLayers = [coverGate, coverBgEl, coverLqipEl, coverScrimEl, coverContent].filter(Boolean);

      bgLayers.forEach((el) => el.classList.add("is-exiting"));
      coverGate.style.backgroundColor = "transparent";

      let bgHidden = false;
      const hideCoverBgNow = () => {
        if (bgHidden) return;
        bgHidden = true;
        bgLayers.forEach((el) => {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
        });
      };

      if (scene1IntroVideo && scene1IntroVideo.readyState >= 2) {
        if (typeof scene1IntroVideo.requestVideoFrameCallback === "function") {
          scene1IntroVideo.requestVideoFrameCallback(hideCoverBgNow);
        } else {
          window.requestAnimationFrame(hideCoverBgNow);
        }
        window.setTimeout(hideCoverBgNow, 55);
      } else if (scene1IntroVideo) {
        scene1IntroVideo.addEventListener("playing", hideCoverBgNow, { once: true });
        scene1IntroVideo.addEventListener("loadeddata", hideCoverBgNow, { once: true });
        window.setTimeout(hideCoverBgNow, 180);
      } else {
        window.requestAnimationFrame(hideCoverBgNow);
        window.setTimeout(hideCoverBgNow, 40);
      }

      if (coverContent) {
        window.gsap.to(coverContent, {
          opacity: 0,
          y: -14,
          duration: 0.42,
          ease: "power2.out",
        });
      }
      if (scene1Veil) {
        window.gsap.fromTo(
          scene1Veil,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.44,
            ease: "power2.out",
            onComplete: () => {
              window.gsap.set(scene1Veil, { clearProps: "opacity" });
            },
          }
        );
      }
      const finishCoverExit = () => {
        hideCoverBgNow();
        coverGate.classList.add("is-hidden");
        bgLayers.forEach((el) => el.classList.remove("is-exiting"));
        window.gsap.set(allLayers, { clearProps: "opacity,visibility,y,transform,backgroundColor" });
      };
      if (coverScrimEl) {
        window.gsap.to(coverScrimEl, {
          opacity: 0,
          duration: 0.44,
          ease: "power2.out",
          onComplete: finishCoverExit,
        });
      } else {
        window.gsap.delayedCall(0.44, finishCoverExit);
      }
    } else {
      coverGate.classList.add("is-hidden");
    }
  }

  openStoryBtn.addEventListener("click", openStoryFromCover);

  if (openLightModeBtn) {
    openLightModeBtn.addEventListener("click", async () => {
      lightModeActive = true;
      openLightModeBtn.classList.add("is-hidden");
      if (activePreloadAbort) {
        activePreloadAbort.abort();
      }
      for (let i = 0; i < SCENE_COUNT; i += 1) {
        const v = sceneVideos[i];
        const introUnready = i === 0 && scene1IntroVideo && scene1IntroVideo.readyState < 2;
        if ((v && v.readyState < 2) || introUnready) {
          await fallbackSceneToImage(i, true);
        }
        if (i <= 1) {
          ensureSceneMediaAttached(i);
        }
      }
      finishPreload();
      openStoryFromCover();
    });
  }

  // Proteksi media (blokir hold simpan gambar/video, drag, dan sorot teks kecuali alamat acara)
  function isCopyableEventTarget(target) {
    return Boolean(target && typeof target.closest === "function" && target.closest(".ending-meta"));
  }
  document.addEventListener("contextmenu", (e) => {
    if (!isCopyableEventTarget(e.target)) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => e.preventDefault());
  document.addEventListener("selectstart", (e) => {
    if (!isCopyableEventTarget(e.target)) e.preventDefault();
  });

  // IG/WA Story gesture: Tap singkat (<220ms) = Next/Prev, Tahan (>=220ms) = Hold-to-Pause
  const HOLD_THRESHOLD_MS = 220;
  let holdTimer = null;
  let wasPausedBeforeHold = false;
  let pointerDownPos = null;
  let suppressClickUntil = 0;

  clearHoldState = () => {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = null;
    }
    isHoldingPause = false;
    pointerDownPos = null;
    storyStage.classList.remove("is-holding");
  };

  function bindTapZone(btn, onTap) {
    if (!btn) return;

    btn.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      clearHoldState();
      pointerDownPos = { x: e.clientX, y: e.clientY };
      wasPausedBeforeHold = isPaused;

      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        isHoldingPause = true;
        storyStage.classList.add("is-holding");
        if (cfg.storyMode === "video") {
          if (!storyVideo.paused) storyVideo.pause();
        } else {
          if (masterTl && !masterTl.paused()) masterTl.pause();
          pauseAllSceneVideos();
        }
      }, HOLD_THRESHOLD_MS);
    });

    btn.addEventListener("pointermove", (e) => {
      if (!pointerDownPos || !holdTimer) return;
      const dx = Math.abs(e.clientX - pointerDownPos.x);
      const dy = Math.abs(e.clientY - pointerDownPos.y);
      if (dx > 24 || dy > 24) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
        pointerDownPos = null;
        suppressClickUntil = Date.now() + 400;
      }
    });

    const handleRelease = (e) => {
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (isHoldingPause) {
        isHoldingPause = false;
        pointerDownPos = null;
        storyStage.classList.remove("is-holding");
        suppressClickUntil = Date.now() + 400;
        if (!wasPausedBeforeHold) {
          if (cfg.storyMode === "video") {
            storyVideo.play().catch(() => {});
          } else if (masterTl) {
            masterTl.resume();
            syncSceneVideos(masterTl.time(), true);
          }
        }
        return;
      }

      if (e.type === "pointerup" && pointerDownPos) {
        const dx = Math.abs(e.clientX - pointerDownPos.x);
        const dy = Math.abs(e.clientY - pointerDownPos.y);
        pointerDownPos = null;
        suppressClickUntil = Date.now() + 400;
        if (dx <= 24 && dy <= 24) {
          onTap();
        }
      } else {
        pointerDownPos = null;
      }
    };

    btn.addEventListener("pointerup", handleRelease);
    btn.addEventListener("pointercancel", handleRelease);
    btn.addEventListener("pointerleave", handleRelease);
    btn.addEventListener("click", () => {
      if (Date.now() < suppressClickUntil) return;
      onTap();
    });
  }

  bindTapZone(tapPrevBtn, goPrevScene);
  bindTapZone(tapNextBtn, goNextScene);
  togglePlayBtn.addEventListener("click", togglePlayPause);
  openDetailsBtn.addEventListener("click", () => showDetails(false));
  backToStoryBtn.addEventListener("click", playStoryFromStart);

  progressSegs.forEach((seg, idx) => {
    seg.addEventListener("click", () => jumpToScene(idx));
  });

  document.addEventListener("keydown", (e) => {
    const code = e.code || "";
    const keyUpper = (e.key || "").toUpperCase();
    const mod = e.ctrlKey || e.metaKey;

    if (
      e.key === "F12" ||
      (mod && e.shiftKey && (code === "KeyI" || code === "KeyJ" || code === "KeyC" || keyUpper === "I" || keyUpper === "J" || keyUpper === "C")) ||
      (e.metaKey && e.altKey && (code === "KeyI" || code === "KeyJ" || code === "KeyC" || keyUpper === "I" || keyUpper === "J" || keyUpper === "C")) ||
      (mod && (code === "KeyU" || code === "KeyS" || keyUpper === "U" || keyUpper === "S"))
    ) {
      e.preventDefault();
      return;
    }

    if (!coverGate.classList.contains("is-hidden") || storyStage.classList.contains("is-hidden")) {
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrevScene();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNextScene();
    } else if (e.key === " ") {
      const focused = document.activeElement;
      const tag = focused && focused.tagName ? focused.tagName.toUpperCase() : "";
      const isTapZone = Boolean(focused && focused.classList && focused.classList.contains("tap-zone"));
      if (
        !isTapZone &&
        (tag === "BUTTON" || tag === "A" || tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT")
      ) {
        return;
      }
      e.preventDefault();
      togglePlayPause();
    }
  });

  audioButtons.forEach((btn) => {
    btn.addEventListener("click", toggleBackgroundAudio);
  });

  document.addEventListener("visibilitychange", () => {
    if (!bgmAudio.src) return;
    if (document.hidden && audioPlaying && !bgmAudio.paused) {
      wasPausedByHidden = true;
      bgmAudio.pause();
    } else if (!document.hidden && wasPausedByHidden && !userMutedAudio) {
      wasPausedByHidden = false;
      setAudioGainImmediate(0);
      bgmAudio
        .play()
        .then(() => {
          rampAudioVolume(0, AUDIO_TARGET_VOL, 0.5);
          setAudioButtonState(true);
        })
        .catch(() => {
          setAudioButtonState(false);
        });
    }
  });

  window.addEventListener("pagehide", () => {
    createdBlobUrls.forEach((blobUrl) => {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch (_) {}
    });
  });
})();
