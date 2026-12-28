(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Multilingual "I love you" phrases (42+ languages, matching video tapestry)
  // ---------------------------------------------------------------------------
  const MULTILINGUAL_PHRASES = [
    "I love you",
    "Te amo",
    "Je t'aime",
    "Eu te amo",
    "Ti amo",
    "Ich liebe dich",
    "Ik hou van jou",
    "Seni seviyorum",
    "Rakastan sinua",
    "Nakupenda",
    "Volim te",
    "Я тебя люблю",
    "ฉันรักเธอ",
    "Aloha au iā 'oe",
    "Rwy'n dy garu di",
    "Is breá liom thú",
    "Jeg elsker deg",
    "Jeg elsker dig",
    "Jag älskar dig",
    "Szeretlek",
    "Ez ji te hez dikim",
    "Kocham cię",
    "Miluji tě",
    "Ľúbim ťa",
    "Te iubesc",
    "Обичам те",
    "Σ' αγαπώ",
    "愛してる",
    "사랑해",
    "我爱你",
    "أحبك",
    "אני אוהב אותך",
    "मैं तुमसे प्यार करता हूँ",
    "நான் உன்னை காதலிக்கிறேன்",
    "నేను నిన్ను ప్రేమిస్తున్నాను",
    "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
    "আমি তোমায় ভালোবাসি",
    "Mahal kita",
    "Aku cinta kamu",
    "Anh yêu em",
    "Ես քեզ սիրում եմ",
    "მიყვარხარ",
    "Ek is lief vir jou",
    "Aroha ahau ki a koe",
    "S'agapo",
    "Te quiero",
    "Mwen renmen ou",
    "T'estimo",
    "Ljubim te",
  ];

  // Theme color ramps (RGB stops mapped from luminance 0..1)
  const THEMES = {
    ice: {
      bg: [1, 3, 11],
      flatTint: [152, 200, 255],
      heroGlow: "rgba(74, 144, 255, 0.92)",
      heroOuter: "rgba(32, 96, 224, 0.55)",
      stops: [
        [0.0, [1, 3, 12]],
        [0.12, [10, 28, 78]],
        [0.32, [40, 96, 206]],
        [0.54, [132, 188, 255]],
        [0.76, [228, 242, 255]],
        [1.0, [255, 255, 255]],
      ],
    },
    rose: {
      bg: [10, 2, 7],
      flatTint: [255, 175, 208],
      heroGlow: "rgba(255, 102, 158, 0.9)",
      heroOuter: "rgba(204, 48, 112, 0.5)",
      stops: [
        [0.0, [10, 2, 7]],
        [0.16, [54, 10, 32]],
        [0.42, [168, 42, 98]],
        [0.68, [255, 126, 176]],
        [0.88, [255, 220, 235]],
        [1.0, [255, 250, 252]],
      ],
    },
    crimson: {
      bg: [9, 1, 3],
      flatTint: [255, 148, 158],
      heroGlow: "rgba(255, 58, 76, 0.9)",
      heroOuter: "rgba(180, 18, 38, 0.52)",
      stops: [
        [0.0, [9, 1, 3]],
        [0.16, [52, 6, 14]],
        [0.4, [168, 20, 38]],
        [0.68, [255, 92, 106]],
        [0.88, [255, 212, 216]],
        [1.0, [255, 248, 249]],
      ],
    },
    gold: {
      bg: [9, 6, 1],
      flatTint: [255, 222, 145],
      heroGlow: "rgba(246, 192, 72, 0.88)",
      heroOuter: "rgba(196, 124, 18, 0.48)",
      stops: [
        [0.0, [9, 6, 1]],
        [0.16, [48, 28, 4]],
        [0.42, [158, 100, 16]],
        [0.68, [246, 192, 78]],
        [0.88, [255, 238, 188]],
        [1.0, [255, 253, 244]],
      ],
    },
    emerald: {
      bg: [1, 9, 7],
      flatTint: [148, 248, 210],
      heroGlow: "rgba(46, 224, 162, 0.88)",
      heroOuter: "rgba(12, 152, 102, 0.48)",
      stops: [
        [0.0, [1, 9, 7]],
        [0.16, [6, 48, 36]],
        [0.42, [18, 142, 98]],
        [0.68, [74, 226, 174]],
        [0.88, [206, 252, 236]],
        [1.0, [246, 255, 252]],
      ],
    },
    mono: {
      bg: [4, 5, 7],
      flatTint: [224, 232, 244],
      heroGlow: "rgba(220, 232, 255, 0.82)",
      heroOuter: "rgba(130, 148, 176, 0.44)",
      stops: [
        [0.0, [4, 5, 7]],
        [0.2, [28, 34, 46]],
        [0.45, [94, 106, 128]],
        [0.72, [188, 200, 218]],
        [0.9, [238, 243, 250]],
        [1.0, [255, 255, 255]],
      ],
    },
  };

  // Code card script lines synced to timeline timestamps (seconds)
  const CODE_LINES = [
    { start: 0.0, end: 1.0, text: 'video = open("her.mp4")' },
    { start: 1.05, end: 2.05, text: "words = i_love_you(every_language)" },
    { start: 2.1, end: 2.85, text: "camera.pull_out()" },
    { start: 2.9, end: 3.75, text: "words.turn_into(her.eyes)" },
    { start: 3.85, end: 4.9, text: "her.eyes.open()" },
    { start: 5.1, end: 6.4, text: "for eye in her.eyes: glow(eye)" },
    { start: 9.2, end: 10.1, text: "send(her_link)" },
  ];

  // World & offscreen buffer dimensions
  const WORLD_W = 1920;
  const WORLD_H = 1080;
  const ATLAS_W = 2400;
  const ATLAS_H = 1350;
  const LIGHT_W = 480;
  const LIGHT_H = 270;
  const COMP_W = 1600;
  const COMP_H = 900;

  // Timeline total duration (seconds) — lets full 11.3s finale video play cleanly
  const FINALE_START = 5.5;
  const FINALE_FADE_END = 6.4;
  const TIMELINE_END = 17.2;

  // ---------------------------------------------------------------------------
  // DOM references
  // ---------------------------------------------------------------------------
  const stage = document.getElementById("stage");
  const displayCanvas = document.getElementById("mosaicCanvas");
  const dCtx = displayCanvas.getContext("2d", { alpha: false });
  const captionText = document.getElementById("captionText");
  const codeCard = document.getElementById("codeCard");
  const codeCounter = document.getElementById("codeCounter");
  const codeBody = document.getElementById("codeBody");
  const zoomHint = document.getElementById("zoomHint");
  const toolbar = document.getElementById("toolbar");
  const drawer = document.getElementById("drawer");
  const dropZone = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
  const globalDropOverlay = document.getElementById("globalDropOverlay");
  const defaultFinaleVideo = document.getElementById("defaultFinaleVideo");
  const userVideo = document.getElementById("userVideo");

  const btnReplay = document.getElementById("btnReplay");
  const btnReplayDrawer = document.getElementById("btnReplayDrawer");
  const btnZoomToggle = document.getElementById("btnZoomToggle");
  const btnToggleCode = document.getElementById("btnToggleCode");
  const btnFullscreen = document.getElementById("btnFullscreen");
  const btnDrawer = document.getElementById("btnDrawer");
  const btnCloseDrawer = document.getElementById("btnCloseDrawer");
  const btnUseDefault = document.getElementById("btnUseDefault");
  const btnPlayPause = document.getElementById("btnPlayPause");
  const sourceBadge = document.getElementById("sourceBadge");
  const modeMulti = document.getElementById("modeMulti");
  const modeCustom = document.getElementById("modeCustom");
  const customPhraseInput = document.getElementById("customPhraseInput");
  const captionInput = document.getElementById("captionInput");
  const chkShowCode = document.getElementById("chkShowCode");
  const chkLoop = document.getElementById("chkLoop");
  const btnSnapshot = document.getElementById("btnSnapshot");

  const rngFontSize = document.getElementById("rngFontSize");
  const rngGlow = document.getElementById("rngGlow");
  const rngContrast = document.getElementById("rngContrast");
  const rngBrightness = document.getElementById("rngBrightness");
  const valFontSize = document.getElementById("valFontSize");
  const valGlow = document.getElementById("valGlow");
  const valContrast = document.getElementById("valContrast");
  const valBrightness = document.getElementById("valBrightness");

  // ---------------------------------------------------------------------------
  // Offscreen canvases for the multi-stage luminous mosaic pipeline
  // ---------------------------------------------------------------------------
  const textCanvas = document.createElement("canvas");
  textCanvas.width = ATLAS_W;
  textCanvas.height = ATLAS_H;
  const textCtx = textCanvas.getContext("2d");

  const flatCanvas = document.createElement("canvas");
  flatCanvas.width = COMP_W;
  flatCanvas.height = COMP_H;
  const flatCtx = flatCanvas.getContext("2d");

  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = LIGHT_W;
  sampleCanvas.height = LIGHT_H;
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });

  const gradeCanvas = document.createElement("canvas");
  gradeCanvas.width = LIGHT_W;
  gradeCanvas.height = LIGHT_H;
  const gradeCtx = gradeCanvas.getContext("2d");
  const gradeImgData = gradeCtx.createImageData(LIGHT_W, LIGHT_H);

  const mosaicCanvas = document.createElement("canvas");
  mosaicCanvas.width = COMP_W;
  mosaicCanvas.height = COMP_H;
  const mosaicCtx = mosaicCanvas.getContext("2d");

  const bloomA = document.createElement("canvas");
  bloomA.width = 400;
  bloomA.height = 225;
  const bloomACtx = bloomA.getContext("2d");

  const bloomB = document.createElement("canvas");
  bloomB.width = 160;
  bloomB.height = 90;
  const bloomBCtx = bloomB.getContext("2d");

  // ---------------------------------------------------------------------------
  // Application state
  // ---------------------------------------------------------------------------
  const state = {
    vw: window.innerWidth,
    vh: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),

    themeKey: "ice",
    lut: null, // 256 * 3 Uint8Array

    phraseMode: "multi", // "multi" | "custom"
    customPhrase: "I love you",
    fontSize: 9,
    glow: 1.15,
    contrast: 1.3,
    brightness: 1.18,
    openingCaption: "before 2026 ends, I made this for you",
    showCodeCard: true,
    userForcedCodeCard: false,
    loop: false,

    // Source media: "default" | "image" | "video"
    sourceType: "default",
    defaultOpenImg: null,
    defaultClosedImg: null,
    userImg: null,
    videoUrl: null,
    videoPlaying: false,
    finaleVideoStarted: false,
    finaleVideoBlocked: false,

    // Atlas metadata
    phraseCount: 0,
    heroPhrase: "I love you",
    heroAtlasBox: { x: ATLAS_W / 2, y: ATLAS_H / 2, w: 60, h: 12 },

    // Timeline & camera
    playingTimeline: true,
    timelineT: 0,
    lastFrameMs: performance.now(),
    elapsedSec: 0,
    camZoom: 14.5,
    camX: 0, // world-space offset from center (pixels in WORLD_W x WORLD_H)
    camY: 0,
    targetZoom: 1,
    targetX: 0,
    targetY: 0,
    prevLogZoom: Math.log(14.5),
    interactive: false,

    // Subtle organic blink timer for default portrait
    nextBlinkAt: 7.4,
    blinkStart: -10,

    // Dirty flags
    gradeDirty: true,
    flatDirty: true,

    // Cached caption / code DOM tracking
    lastCaption: "",
    lastCodeKey: "",

    // Pointer / pinch tracking
    pointers: new Map(),
    lastPinchDist: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartCamX: 0,
    dragStartCamY: 0,
    idleTimer: null,
  };

  // ---------------------------------------------------------------------------
  // Utility & easing helpers
  // ---------------------------------------------------------------------------
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutQuart = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 4);

  function buildThemeLUT(key) {
    const theme = THEMES[key] || THEMES.ice;
    const stops = theme.stops;
    const lut = new Uint8Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const t = i / 255;
      let a = stops[0];
      let b = stops[stops.length - 1];
      for (let s = 0; s < stops.length - 1; s++) {
        if (t >= stops[s][0] && t <= stops[s + 1][0]) {
          a = stops[s];
          b = stops[s + 1];
          break;
        }
      }
      const span = b[0] - a[0] || 1;
      const u = clamp((t - a[0]) / span, 0, 1);
      lut[i * 3 + 0] = Math.round(lerp(a[1][0], b[1][0], u));
      lut[i * 3 + 1] = Math.round(lerp(a[1][1], b[1][1], u));
      lut[i * 3 + 2] = Math.round(lerp(a[1][2], b[1][2], u));
    }
    state.lut = lut;
    state.gradeDirty = true;
    state.flatDirty = true;
  }

  function formatNumber(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function getBaseFit() {
    const vw = state.vw;
    const vh = state.vh;
    const aspect = vw / vh;
    if (aspect >= 1.25) {
      return Math.max(vw / WORLD_W, vh / WORLD_H);
    }
    // Mobile/portrait: keep eyes framed heroically across full width with poetic dark void
    return vw / (WORLD_W * 0.68);
  }

  // ---------------------------------------------------------------------------
  // Default portrait image loader (file:// safe via base64 in assets.js)
  // ---------------------------------------------------------------------------
  function loadDefaultAssets() {
    const assets = window.DEFAULT_EYES_ASSETS || {};
    const loadOne = (src) =>
      new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    Promise.all([loadOne(assets.open), loadOne(assets.closed)]).then(([openImg, closedImg]) => {
      state.defaultOpenImg = openImg;
      state.defaultClosedImg = closedImg || openImg;
      state.gradeDirty = true;
    });
  }

  // Procedural fallback eyes (only used if assets.js is missing)
  function drawProceduralEyes(ctx, w, h, openAmt) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    // Volumetric skin glow
    const skinGrad = ctx.createRadialGradient(w * 0.5, h * 0.49, w * 0.04, w * 0.5, h * 0.5, w * 0.38);
    skinGrad.addColorStop(0, "rgba(255,255,255,0.92)");
    skinGrad.addColorStop(0.55, "rgba(185,185,185,0.72)");
    skinGrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = skinGrad;
    ctx.fillRect(0, 0, w, h);

    const eyePositions = [w * 0.33, w * 0.67];
    const eyeY = h * 0.49;
    const rx = w * 0.095;
    const ry = h * 0.078 * Math.max(0.06, openAmt);

    eyePositions.forEach((cx, idx) => {
      const sign = idx === 0 ? -1 : 1;
      // Eyebrow shadow arc
      ctx.save();
      ctx.strokeStyle = "rgba(12,12,12,0.92)";
      ctx.lineWidth = h * 0.038;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.15, eyeY - h * 0.13);
      ctx.quadraticCurveTo(cx + sign * rx * 0.1, eyeY - h * 0.21, cx + rx * 1.15, eyeY - h * 0.12);
      ctx.stroke();
      ctx.restore();

      // Eye socket / sclera
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, eyeY, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = openAmt > 0.12 ? "#ececec" : "#181818";
      ctx.fill();
      ctx.clip();

      if (openAmt > 0.12) {
        // Dark iris & pupil
        const ir = ry * 0.92;
        const irisGrad = ctx.createRadialGradient(cx, eyeY, ir * 0.25, cx, eyeY, ir);
        irisGrad.addColorStop(0, "#050505");
        irisGrad.addColorStop(0.65, "#1a1a1a");
        irisGrad.addColorStop(1, "#0a0a0a");
        ctx.fillStyle = irisGrad;
        ctx.beginPath();
        ctx.arc(cx, eyeY, ir, 0, Math.PI * 2);
        ctx.fill();

        // Catchlight
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx - ir * 0.28, eyeY - ir * 0.28, Math.max(2, ir * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Upper lash line
      ctx.strokeStyle = "#050505";
      ctx.lineWidth = h * 0.022;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.05, eyeY + h * 0.005);
      ctx.quadraticCurveTo(cx, eyeY - ry * 1.65, cx + rx * 1.05, eyeY + h * 0.005);
      ctx.stroke();
    });
  }

  // ---------------------------------------------------------------------------
  // Build the dense typographic atlas of thousands of "I love you" phrases
  // ---------------------------------------------------------------------------
  function buildTextAtlas() {
    const scale = ATLAS_W / WORLD_W; // 1.25x oversampled for crisp zoom
    const pxSize = state.fontSize * scale * 1.24;
    const lineHeight = pxSize * 1.01;

    textCtx.fillStyle = "#000000";
    textCtx.fillRect(0, 0, ATLAS_W, ATLAS_H);
    textCtx.textBaseline = "middle";
    textCtx.textAlign = "left";

    const useCustom = state.phraseMode === "custom";
    const rawCustom = (state.customPhrase || "I love you").trim() || "I love you";
    const customList = rawCustom.includes(",")
      ? rawCustom.split(",").map((s) => s.trim()).filter(Boolean)
      : [rawCustom];
    const pool = useCustom ? customList : MULTILINGUAL_PHRASES;
    const heroPhrase = useCustom ? customList[0] : "I love you";
    state.heroPhrase = heroPhrase;

    const fontStack = '"Playfair Display", Georgia, "Segoe UI", "Noto Sans", sans-serif';
    const fontBold = `700 ${pxSize.toFixed(1)}px ${fontStack}`;
    const fontSemi = `600 ${(pxSize * 0.96).toFixed(1)}px ${fontStack}`;
    const fontReg = `600 ${(pxSize * 0.9).toFixed(1)}px ${fontStack}`;

    // Deterministic seeded PRNG so atlas looks balanced & consistent
    let seed = 20261229;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const centerY = ATLAS_H / 2;
    const centerX = ATLAS_W / 2;
    const totalRows = Math.ceil(ATLAS_H / lineHeight) + 1;
    const heroRowIdx = Math.round(totalRows / 2) - 1;
    let count = 0;

    for (let r = 0; r < totalRows; r++) {
      const y = (r + 0.5) * lineHeight;
      const isHeroRow = r === heroRowIdx;
      const gapBase = Math.max(2.5, pxSize * 0.27);

      if (isHeroRow) {
        // Place hero phrase EXACTLY centered on the hero row so zoom-out matches seamlessly
        textCtx.font = fontBold;
        const heroW = textCtx.measureText(heroPhrase).width;
        const hx = centerX - heroW / 2;
        textCtx.fillStyle = "rgb(255,255,255)";
        textCtx.fillText(heroPhrase, hx, y);
        state.heroAtlasBox = { x: centerX, y, w: heroW, h: lineHeight };
        count++;

        // Fill left of hero phrase
        let lx = hx - gapBase;
        let idx = Math.floor(rand() * pool.length);
        while (lx > -220) {
          const phrase = pool[idx % pool.length];
          idx += 1 + Math.floor(rand() * 3);
          textCtx.font = rand() > 0.35 ? fontSemi : fontReg;
          const tw = textCtx.measureText(phrase).width;
          const shade = Math.round(205 + rand() * 50);
          textCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
          textCtx.fillText(phrase, lx - tw, y);
          lx -= tw + gapBase + rand() * pxSize * 0.25;
          count++;
        }

        // Fill right of hero phrase
        let rx = hx + heroW + gapBase;
        while (rx < ATLAS_W + 220) {
          const phrase = pool[idx % pool.length];
          idx += 1 + Math.floor(rand() * 3);
          textCtx.font = rand() > 0.35 ? fontSemi : fontReg;
          const tw = textCtx.measureText(phrase).width;
          const shade = Math.round(205 + rand() * 50);
          textCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
          textCtx.fillText(phrase, rx, y);
          rx += tw + gapBase + rand() * pxSize * 0.25;
          count++;
        }
      } else {
        // Stagger each row horizontally so edges interlock like woven silk
        let x = -rand() * 140 - (r % 2 === 0 ? 0 : 48);
        let idx = (r * 7 + Math.floor(rand() * pool.length)) % pool.length;
        while (x < ATLAS_W + 20) {
          const phrase = pool[idx % pool.length];
          idx += 1 + Math.floor(rand() * 4);
          const pick = rand();
          textCtx.font = pick > 0.55 ? fontBold : pick > 0.2 ? fontSemi : fontReg;
          const tw = textCtx.measureText(phrase).width;
          const shade = Math.round(196 + rand() * 59);
          textCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
          textCtx.fillText(phrase, x, y);
          x += tw + gapBase + rand() * pxSize * 0.28;
          count++;
        }
      }
    }

    // Subtle second check: ensure center coordinate alignment for Y
    state.heroAtlasBox.y = (heroRowIdx + 0.5) * lineHeight;
    state.phraseCount = count;
    state.gradeDirty = true;
    state.flatDirty = true;
  }

  function rebuildFlatLayer() {
    const theme = THEMES[state.themeKey] || THEMES.ice;
    const [tr, tg, tb] = theme.flatTint;
    flatCtx.fillStyle = "#000000";
    flatCtx.fillRect(0, 0, COMP_W, COMP_H);
    flatCtx.drawImage(textCanvas, 0, 0, COMP_W, COMP_H);
    flatCtx.globalCompositeOperation = "multiply";
    flatCtx.fillStyle = `rgb(${tr},${tg},${tb})`;
    flatCtx.fillRect(0, 0, COMP_W, COMP_H);
    flatCtx.globalCompositeOperation = "source-over";
    state.flatDirty = false;
  }

  // ---------------------------------------------------------------------------
  // Draw image with cover-fit (or slightly padded for extreme aspect ratios)
  // ---------------------------------------------------------------------------
  function drawCover(ctx, source, sw, sh, dw, dh, alpha = 1) {
    if (!source || sw === 0 || sh === 0) return;
    const sRatio = sw / sh;
    const dRatio = dw / dh;
    let drawW = dw;
    let drawH = dh;
    let dx = 0;
    let dy = 0;
    if (sRatio > dRatio) {
      drawW = dh * sRatio;
      dx = (dw - drawW) / 2;
    } else {
      drawH = dw / sRatio;
      dy = (dh - drawH) / 2;
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(source, dx, dy, drawW, drawH);
    ctx.globalAlpha = 1;
  }

  // ---------------------------------------------------------------------------
  // Compute current eyes openness (for intro reveal + gentle natural blinking)
  // ---------------------------------------------------------------------------
  function getEyesOpenAmount() {
    if (state.playingTimeline && state.timelineT < 5.2) {
      // Closed at 0..3.65, softly opening 3.65..4.95
      return smoothstep(3.65, 4.95, state.timelineT);
    }
    // Natural slow poetic blink occasionally during idle
    const now = state.elapsedSec;
    if (now > state.nextBlinkAt) {
      state.blinkStart = now;
      state.nextBlinkAt = now + 4.8 + Math.random() * 4.5;
    }
    const dt = now - state.blinkStart;
    if (dt >= 0 && dt < 0.36) {
      const half = 0.14;
      if (dt < half) return 1 - smoothstep(0, half, dt);
      return smoothstep(half, 0.36, dt);
    }
    return 1;
  }

  // ---------------------------------------------------------------------------
  // Helper: draw default photo (closed/open) cleanly
  // ---------------------------------------------------------------------------
  function drawDefaultPhoto(ctx, eyesOpen, alpha = 1) {
    if (state.defaultOpenImg) {
      const openImg = state.defaultOpenImg;
      const closedImg = state.defaultClosedImg || openImg;
      if (eyesOpen <= 0.01) {
        drawCover(ctx, closedImg, closedImg.naturalWidth, closedImg.naturalHeight, LIGHT_W, LIGHT_H, alpha);
      } else if (eyesOpen >= 0.99) {
        drawCover(ctx, openImg, openImg.naturalWidth, openImg.naturalHeight, LIGHT_W, LIGHT_H, alpha);
      } else {
        drawCover(ctx, closedImg, closedImg.naturalWidth, closedImg.naturalHeight, LIGHT_W, LIGHT_H, alpha);
        drawCover(ctx, openImg, openImg.naturalWidth, openImg.naturalHeight, LIGHT_W, LIGHT_H, eyesOpen * alpha);
      }
    } else {
      drawProceduralEyes(ctx, LIGHT_W, LIGHT_H, eyesOpen);
    }
  }

  // How strongly the built-in eyes finale video is blended in (0..1)
  function getFinaleVideoMix() {
    if (state.sourceType !== "default" || state.finaleVideoBlocked) return 0;
    if (!defaultFinaleVideo || defaultFinaleVideo.readyState < 2) return 0;
    if (state.interactive) return 1;
    if (!state.playingTimeline) return 1;
    return smoothstep(FINALE_START, FINALE_FADE_END, state.timelineT);
  }

  // ---------------------------------------------------------------------------
  // Update color-graded portrait mosaic & multi-pass bloom pyramid
  // ---------------------------------------------------------------------------
  function updatePortraitMosaic(eyesOpen) {
    sampleCtx.fillStyle = "#000000";
    sampleCtx.fillRect(0, 0, LIGHT_W, LIGHT_H);

    // Trigger built-in finale video once we reach the eyes finale beat
    const shouldRunFinale =
      state.sourceType === "default" &&
      !state.finaleVideoBlocked &&
      defaultFinaleVideo &&
      (state.interactive || !state.playingTimeline || state.timelineT >= FINALE_START - 0.15);

    if (shouldRunFinale && !state.finaleVideoStarted) {
      state.finaleVideoStarted = true;
      try {
        defaultFinaleVideo.currentTime = 0;
        defaultFinaleVideo.muted = true;
        defaultFinaleVideo.play().catch(() => {});
      } catch (_) {}
    }

    let finaleMix = 0;
    if (state.sourceType === "video" && userVideo.readyState >= 2) {
      drawCover(sampleCtx, userVideo, userVideo.videoWidth, userVideo.videoHeight, LIGHT_W, LIGHT_H, 1);
    } else if (state.sourceType === "image" && state.userImg) {
      drawCover(
        sampleCtx,
        state.userImg,
        state.userImg.naturalWidth,
        state.userImg.naturalHeight,
        LIGHT_W,
        LIGHT_H,
        1
      );
    } else {
      finaleMix = getFinaleVideoMix();
      if (finaleMix <= 0.01) {
        drawDefaultPhoto(sampleCtx, eyesOpen, 1);
      } else if (finaleMix >= 0.99) {
        drawCover(
          sampleCtx,
          defaultFinaleVideo,
          defaultFinaleVideo.videoWidth,
          defaultFinaleVideo.videoHeight,
          LIGHT_W,
          LIGHT_H,
          1
        );
      } else {
        drawDefaultPhoto(sampleCtx, eyesOpen, 1);
        drawCover(
          sampleCtx,
          defaultFinaleVideo,
          defaultFinaleVideo.videoWidth,
          defaultFinaleVideo.videoHeight,
          LIGHT_W,
          LIGHT_H,
          finaleMix
        );
      }
    }

    // Apply luminance grading + active theme RGB LUT + soft radial vignette
    let src;
    try {
      src = sampleCtx.getImageData(0, 0, LIGHT_W, LIGHT_H).data;
    } catch (_) {
      // Fallback for strict local file:// video CORS tainting — keep crisp bundled photo
      state.finaleVideoBlocked = true;
      finaleMix = 0;
      sampleCtx.fillStyle = "#000000";
      sampleCtx.fillRect(0, 0, LIGHT_W, LIGHT_H);
      drawDefaultPhoto(sampleCtx, eyesOpen, 1);
      src = sampleCtx.getImageData(0, 0, LIGHT_W, LIGHT_H).data;
    }

    const dst = gradeImgData.data;
    const lut = state.lut;
    const contrast = state.contrast;
    const brightness = state.brightness;
    const invW = 1 / LIGHT_W;
    const invH = 1 / LIGHT_H;

    // Gentle living shimmer pulse across highlights (matching `glow(eye)`)
    const pulse = 0.96 + 0.05 * Math.sin(state.elapsedSec * 1.6);

    let p = 0;
    for (let y = 0; y < LIGHT_H; y++) {
      const ny = (y * invH - 0.5) * 2;
      const ny2 = ny * ny;
      for (let x = 0; x < LIGHT_W; x++) {
        const nx = (x * invW - 0.5) * 2;
        let lumRaw = (0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2]) / 255;

        // Auto-lift darker phone video exposure so finale glows bright ice-white
        if (finaleMix > 0.01) {
          const lifted = clamp((lumRaw - 0.04) / 0.56, 0, 1);
          lumRaw = lerp(lumRaw, Math.pow(lifted, 0.86), finaleMix);
        }

        // Contrast + brightness curve anchored slightly below midtone to preserve rich blacks
        let l = (lumRaw - 0.42) * contrast + 0.42;
        l = clamp(l * brightness * pulse, 0, 1);
        // Gentle S-lift for crisp eye sparkle
        l = Math.pow(l, 0.94);

        // Soft elliptical vignette for user uploads & finale video framing
        const r2 = nx * nx * 0.72 + ny2 * 0.95;
        if (r2 > 0.72) {
          const strength = lerp(0.45, 0.78, finaleMix);
          l *= clamp(1 - (r2 - 0.72) * strength, 0.08, 1);
        }

        const idx = (l * 255) | 0;
        dst[p] = lut[idx * 3];
        dst[p + 1] = lut[idx * 3 + 1];
        dst[p + 2] = lut[idx * 3 + 2];
        dst[p + 3] = 255;
        p += 4;
      }
    }
    gradeCtx.putImageData(gradeImgData, 0, 0);

    // Composite graded colors * crisp white text atlas
    mosaicCtx.globalCompositeOperation = "source-over";
    mosaicCtx.drawImage(gradeCanvas, 0, 0, COMP_W, COMP_H);
    mosaicCtx.globalCompositeOperation = "multiply";
    mosaicCtx.drawImage(textCanvas, 0, 0, COMP_W, COMP_H);
    mosaicCtx.globalCompositeOperation = "source-over";

    // Build fast 2-level bloom pyramid (no expensive CSS blur filter)
    bloomACtx.clearRect(0, 0, bloomA.width, bloomA.height);
    bloomACtx.drawImage(mosaicCanvas, 0, 0, bloomA.width, bloomA.height);
    bloomBCtx.clearRect(0, 0, bloomB.width, bloomB.height);
    bloomBCtx.drawImage(bloomA, 0, 0, bloomB.width, bloomB.height);

    state.gradeDirty = false;
  }

  // ---------------------------------------------------------------------------
  // Sync timeline captions & animated for_her.py code card
  // ---------------------------------------------------------------------------
  function updateStoryOverlays() {
    const t = state.timelineT;
    const isTimeline = state.playingTimeline && !state.interactive;

    // 1. Caption logic
    let nextCap = "";
    if (isTimeline) {
      if (t >= 0.0 && t < 1.55) {
        nextCap = state.openingCaption.trim();
      } else if (t >= 1.55 && t < 3.7) {
        nextCap = `every “${state.heroPhrase}”`;
      } else if (t >= 3.7 && t < 6.0) {
        nextCap = "became you";
      }
    }

    if (nextCap !== state.lastCaption) {
      state.lastCaption = nextCap;
      if (nextCap) {
        captionText.textContent = nextCap;
        captionText.classList.add("visible");
      } else {
        captionText.classList.remove("visible");
      }
    }

    // 2. Code card logic
    const shouldShowCard =
      state.showCodeCard && (isTimeline ? t < 11.4 : state.userForcedCodeCard);
    codeCard.classList.toggle("visible", shouldShowCard);

    if (!state.showCodeCard) return;

    // Counter races from 1 -> actual phrase count during pull-out
    let shownCount = state.phraseCount;
    if (isTimeline) {
      if (t < 1.05) {
        shownCount = 1;
      } else if (t < 3.6) {
        const p = easeOutCubic((t - 1.05) / 2.55);
        shownCount = Math.max(1, Math.round(1 + (state.phraseCount - 1) * p));
      }
    }
    const label = shownCount === 1 ? `1 “${state.heroPhrase}”` : `${formatNumber(shownCount)} “${state.heroPhrase}”s`;
    codeCounter.textContent = label;

    // Typewriter lines
    const effectiveT = isTimeline ? t : TIMELINE_END;
    const activeLines = [];
    let key = "";
    CODE_LINES.forEach((line, idx) => {
      if (effectiveT >= line.start) {
        const prog = clamp((effectiveT - line.start) / (line.end - line.start), 0, 1);
        const chars = Math.round(line.text.length * prog);
        const slice = line.text.slice(0, chars);
        activeLines.push({ idx, slice, complete: prog >= 1 });
        key += `${idx}:${chars}|`;
      }
    });

    if (key !== state.lastCodeKey) {
      state.lastCodeKey = key;
      const lastIdx = activeLines.length - 1;
      codeBody.innerHTML = activeLines
        .map((ln, i) => {
          const isActive = i === lastIdx;
          const highlighted = highlightPython(ln.slice);
          const caret = isActive ? '<span class="caret"></span>' : "";
          return `<div class="code-line${isActive ? " active-line" : ""}"><span class="line-num">${ln.idx + 1}</span><span>${highlighted}${caret}</span></div>`;
        })
        .join("");
    }
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightPython(text) {
    const escaped = escapeHtml(text);
    return escaped
      .replace(/(".*?"?)/g, '<span class="tok-str">$1</span>')
      .replace(/\b(for|in)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(open|i_love_you|pull_out|turn_into|glow|send)\b/g, '<span class="tok-fn">$1</span>')
      .replace(/([().:])/g, '<span class="tok-pun">$1</span>');
  }

  // ---------------------------------------------------------------------------
  // Timeline camera choreography
  // ---------------------------------------------------------------------------
  function stepTimeline(dt) {
    if (!state.playingTimeline || state.interactive) {
      // Smooth spring lerp for interactive zoom/pan
      const s = 1 - Math.exp(-dt * 9);
      state.camZoom = lerp(state.camZoom, state.targetZoom, s);
      state.camX = lerp(state.camX, state.targetX, s);
      state.camY = lerp(state.camY, state.targetY, s);
      return;
    }

    state.timelineT += dt;
    const t = state.timelineT;

    // Hero Y offset slightly centered on the hero atlas line
    const heroOffsetY = (state.heroAtlasBox.y / ATLAS_H - 0.5) * WORLD_H;

    if (t < 1.25) {
      // Scene 1: Tight heroic "I love you" with slow dramatic drift
      const p = smoothstep(0, 1.25, t);
      state.camZoom = lerp(18.0, 14.5, p);
      state.camX = 0;
      state.camY = heroOffsetY;
    } else if (t < 3.65) {
      // Scene 2: Exponential hyper-zoom pull-out into thousands of words
      const p = easeInOutCubic((t - 1.25) / 2.4);
      const logZ = lerp(Math.log(14.5), Math.log(1.0), p);
      state.camZoom = Math.exp(logZ);
      state.camX = 0;
      state.camY = lerp(heroOffsetY, 0, p);
    } else if (t < TIMELINE_END) {
      // Scene 3: Wide living portrait transitioning smoothly into her real finale video
      const p = smoothstep(3.65, TIMELINE_END, t);
      state.camZoom = lerp(1.0, 1.06, p);
      state.camX = Math.sin(t * 0.38) * 6;
      state.camY = Math.cos(t * 0.3) * 4;
    } else {
      if (state.loop) {
        restartTimeline();
      } else {
        state.playingTimeline = false;
        state.targetZoom = 1.0;
        state.targetX = 0;
        state.targetY = 0;
        zoomHint.classList.add("visible");
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Main render loop
  // ---------------------------------------------------------------------------
  function renderFrame(nowMs) {
    const dt = Math.min((nowMs - state.lastFrameMs) / 1000, 0.05);
    state.lastFrameMs = nowMs;
    state.elapsedSec += dt;

    stepTimeline(dt);
    updateStoryOverlays();

    if (state.flatDirty) rebuildFlatLayer();

    const eyesOpen = getEyesOpenAmount();
    const isAnimatedSource =
      state.sourceType === "video" ||
      (state.sourceType === "default" &&
        (eyesOpen < 0.995 ||
          state.elapsedSec - state.blinkStart < 0.45 ||
          getFinaleVideoMix() > 0.01));

    // Recompute mosaic when dirty, when video plays, or periodically for subtle living shimmer
    if (state.gradeDirty || isAnimatedSource || Math.floor(state.elapsedSec * 12) !== state._lastShimmerTick) {
      state._lastShimmerTick = Math.floor(state.elapsedSec * 12);
      updatePortraitMosaic(eyesOpen);
    }

    const theme = THEMES[state.themeKey] || THEMES.ice;
    const [br, bg, bb] = theme.bg;
    dCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    dCtx.fillStyle = `rgb(${br},${bg},${bb})`;
    dCtx.fillRect(0, 0, state.vw, state.vh);

    // Measure zoom velocity for radial motion-blur warp streaks
    const logZ = Math.log(Math.max(0.2, state.camZoom));
    const zoomVel = dt > 0 ? Math.abs(logZ - state.prevLogZoom) / dt : 0;
    state.prevLogZoom = logZ;

    // Crossfade from uniform glowing words -> portrait mosaic during pull-out
    const isTimelineNow = state.playingTimeline && !state.interactive;
    const portraitMix = isTimelineNow ? smoothstep(1.9, 3.35, state.timelineT) : 1.0;

    const baseFit = getBaseFit();
    const scale = baseFit * state.camZoom;
    const drawW = WORLD_W * scale;
    const drawH = WORLD_H * scale;
    const centerScreenX = state.vw / 2 - state.camX * scale;
    const centerScreenY = state.vh / 2 - state.camY * scale;

    // Helper to draw centered world rect at custom zoom multiplier
    const drawWorldImage = (img, mul, alpha, composite = "source-over") => {
      if (alpha <= 0.005) return;
      const w = drawW * mul;
      const h = drawH * mul;
      dCtx.globalCompositeOperation = composite;
      dCtx.globalAlpha = clamp(alpha, 0, 1);
      dCtx.drawImage(img, centerScreenX - w / 2, centerScreenY - h / 2, w, h);
    };

    // 1. Soft atmospheric portrait aura underneath the words
    if (portraitMix > 0.02) {
      drawWorldImage(gradeCanvas, 1.0, 0.28 * portraitMix, "source-over");
    }

    // 2. Uniform glowing text wall (erupts around hero word during pull-out)
    const wallFade = isTimelineNow ? smoothstep(0.95, 1.85, state.timelineT) : 1.0;
    if (portraitMix < 0.995 && wallFade > 0.01) {
      const flatAlpha = (1 - portraitMix) * 0.92 * wallFade;
      drawWorldImage(flatCanvas, 1.0, flatAlpha, "lighter");
    }

    // 3. Razor-sharp mosaic words painted by portrait luminance
    if (portraitMix > 0.01) {
      drawWorldImage(mosaicCanvas, 1.0, portraitMix, "lighter");
    }

    // 4. Multi-pass luminous bloom pyramid
    const glowAmt = state.glow;
    if (glowAmt > 0.01) {
      const gA = (0.58 + 0.14 * Math.sin(state.elapsedSec * 1.4)) * glowAmt * Math.max(0.25, portraitMix);
      const gB = 0.72 * glowAmt * Math.max(0.28, portraitMix);
      if (portraitMix > 0.02) {
        drawWorldImage(bloomA, 1.0, gA, "lighter");
        drawWorldImage(bloomB, 1.0, gB, "lighter");
      }

      if (portraitMix < 0.9 && wallFade > 0.01) {
        drawWorldImage(flatCanvas, 1.02, (1 - portraitMix) * 0.28 * glowAmt * wallFade, "lighter");
      }
    }

    // 5. Radial zoom motion-blur warp streaks during fast pull-out
    const streakStrength = clamp((zoomVel - 0.35) * 0.38, 0, 0.52);
    if (streakStrength > 0.01) {
      const srcImg = portraitMix > 0.5 ? bloomA : flatCanvas;
      drawWorldImage(srcImg, 1.045, streakStrength * 0.72, "lighter");
      drawWorldImage(srcImg, 1.095, streakStrength * 0.45, "lighter");
      drawWorldImage(srcImg, 1.16, streakStrength * 0.24, "lighter");
    }

    // 6. Subtle vector-sharp hero phrase overlay during extreme opening zoom
    if (state.camZoom > 3.2 && portraitMix < 0.65) {
      const heroFade = smoothstep(3.2, 7.5, state.camZoom) * (1 - portraitMix);
      const heroWorldX = (state.heroAtlasBox.x / ATLAS_W - 0.5) * WORLD_W;
      const heroWorldY = (state.heroAtlasBox.y / ATLAS_H - 0.5) * WORLD_H;
      const sx = state.vw / 2 + (heroWorldX - state.camX) * scale;
      const sy = state.vh / 2 + (heroWorldY - state.camY) * scale;
      const heroPx = Math.min(state.vw * 0.22, state.fontSize * 1.18 * scale * 1.0);

      dCtx.save();
      dCtx.globalCompositeOperation = "source-over";
      dCtx.globalAlpha = heroFade;
      dCtx.font = `700 ${heroPx.toFixed(1)}px "Playfair Display", Georgia, serif`;
      dCtx.textAlign = "center";
      dCtx.textBaseline = "middle";

      // Wide outer atmospheric halo
      dCtx.shadowColor = theme.heroOuter;
      dCtx.shadowBlur = Math.max(24, heroPx * 0.75);
      dCtx.fillStyle = "rgba(255,255,255,0.92)";
      dCtx.fillText(state.heroPhrase, sx, sy);

      // Tight intense white-blue core glow
      dCtx.shadowColor = theme.heroGlow;
      dCtx.shadowBlur = Math.max(10, heroPx * 0.28);
      dCtx.fillStyle = "#ffffff";
      dCtx.fillText(state.heroPhrase, sx, sy);
      dCtx.restore();
    }

    dCtx.globalCompositeOperation = "source-over";
    dCtx.globalAlpha = 1;

    requestAnimationFrame(renderFrame);
  }

  // ---------------------------------------------------------------------------
  // Resize handling
  // ---------------------------------------------------------------------------
  function handleResize() {
    state.vw = window.innerWidth;
    state.vh = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    displayCanvas.width = Math.round(state.vw * state.dpr);
    displayCanvas.height = Math.round(state.vh * state.dpr);
    displayCanvas.style.width = `${state.vw}px`;
    displayCanvas.style.height = `${state.vh}px`;
  }

  // ---------------------------------------------------------------------------
  // Actions & media loading
  // ---------------------------------------------------------------------------
  function restartTimeline() {
    state.interactive = false;
    state.playingTimeline = true;
    state.userForcedCodeCard = false;
    state.timelineT = 0;
    state.prevLogZoom = Math.log(18.0);
    state.lastCaption = "__reset__";
    state.lastCodeKey = "";
    state.finaleVideoStarted = false;
    zoomHint.classList.remove("visible");

    if (defaultFinaleVideo) {
      try {
        defaultFinaleVideo.pause();
        defaultFinaleVideo.currentTime = 0;
      } catch (_) {}
    }

    if (state.sourceType === "video") {
      try {
        userVideo.currentTime = 0;
        userVideo.play().catch(() => {});
        state.videoPlaying = true;
        btnPlayPause.textContent = "Pause Video";
      } catch (_) {}
    }
  }

  function enterInteractive() {
    if (!state.interactive) {
      state.interactive = true;
      state.playingTimeline = false;
      state.targetZoom = state.camZoom;
      state.targetX = state.camX;
      state.targetY = state.camY;
      zoomHint.classList.add("visible");
    }
  }

  function clampPan() {
    const maxX = (WORLD_W * 0.5) * Math.max(0.15, 1 - 0.35 / state.targetZoom);
    const maxY = (WORLD_H * 0.5) * Math.max(0.15, 1 - 0.35 / state.targetZoom);
    state.targetX = clamp(state.targetX, -maxX, maxX);
    state.targetY = clamp(state.targetY, -maxY, maxY);
  }

  function loadUserFile(file) {
    if (!file) return;
    if (defaultFinaleVideo) {
      try {
        defaultFinaleVideo.pause();
      } catch (_) {}
    }
    if (state.videoUrl) {
      URL.revokeObjectURL(state.videoUrl);
      state.videoUrl = null;
    }

    if (file.type.startsWith("video/")) {
      const url = URL.createObjectURL(file);
      state.videoUrl = url;
      userVideo.src = url;
      userVideo.muted = true;
      userVideo.loop = true;
      userVideo.playsInline = true;
      userVideo.onloadeddata = () => {
        state.sourceType = "video";
        state.gradeDirty = true;
        sourceBadge.textContent = file.name;
        btnPlayPause.hidden = false;
        btnPlayPause.textContent = "Pause Video";
        userVideo.play().catch(() => {});
        state.videoPlaying = true;
        restartTimeline();
      };
    } else if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          state.userImg = img;
          state.sourceType = "image";
          state.gradeDirty = true;
          sourceBadge.textContent = file.name;
          btnPlayPause.hidden = true;
          try {
            userVideo.pause();
          } catch (_) {}
          restartTimeline();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  function resetToDefaultEyes() {
    state.sourceType = "default";
    state.userImg = null;
    if (state.videoUrl) {
      URL.revokeObjectURL(state.videoUrl);
      state.videoUrl = null;
    }
    try {
      userVideo.pause();
      userVideo.removeAttribute("src");
    } catch (_) {}
    btnPlayPause.hidden = true;
    sourceBadge.textContent = "Default Eyes";
    state.gradeDirty = true;
    restartTimeline();
  }

  function setTheme(key) {
    if (!THEMES[key]) return;
    state.themeKey = key;
    document.body.className = document.body.className
      .split(/\s+/)
      .filter((c) => !c.startsWith("theme-"))
      .concat(`theme-${key}`)
      .join(" ")
      .trim();
    buildThemeLUT(key);
    document.querySelectorAll(".swatch-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.theme === key);
    });
  }

  function setDrawerOpen(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("drawer-open", open);
  }

  function setCodeCardVisible(visible) {
    state.showCodeCard = visible;
    state.userForcedCodeCard = visible && !(state.playingTimeline && !state.interactive);
    chkShowCode.checked = visible;
    btnToggleCode.classList.toggle("active", visible);
    codeCard.classList.toggle("hidden-user", !visible);
  }

  function saveSnapshotPNG() {
    const out = document.createElement("canvas");
    out.width = displayCanvas.width;
    out.height = displayCanvas.height;
    const oCtx = out.getContext("2d");
    oCtx.drawImage(displayCanvas, 0, 0);
    const link = document.createElement("a");
    link.download = `every-${state.heroPhrase.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    link.href = out.toDataURL("image/png");
    link.click();
  }

  // ---------------------------------------------------------------------------
  // Event bindings
  // ---------------------------------------------------------------------------
  window.addEventListener("resize", handleResize);

  btnReplay.addEventListener("click", restartTimeline);
  btnReplayDrawer.addEventListener("click", () => {
    setDrawerOpen(false);
    restartTimeline();
  });

  btnZoomToggle.addEventListener("click", () => {
    enterInteractive();
    if (state.targetZoom < 2.2) {
      state.targetZoom = 4.5;
      state.targetX = WORLD_W * 0.16;
      state.targetY = -WORLD_H * 0.02;
    } else {
      state.targetZoom = 1.0;
      state.targetX = 0;
      state.targetY = 0;
    }
  });

  btnToggleCode.addEventListener("click", () => setCodeCardVisible(!state.showCodeCard));
  chkShowCode.addEventListener("change", () => setCodeCardVisible(chkShowCode.checked));
  chkLoop.addEventListener("change", () => {
    state.loop = chkLoop.checked;
  });

  btnDrawer.addEventListener("click", () => setDrawerOpen(true));
  btnCloseDrawer.addEventListener("click", () => setDrawerOpen(false));

  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      document.body.classList.add("clean-fullscreen");
    } else {
      document.exitFullscreen?.().catch(() => {});
      document.body.classList.remove("clean-fullscreen");
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove("clean-fullscreen");
    }
  });

  // Upload interactions
  dropZone.addEventListener("click", () => fileInput.click());
  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener("change", () => {
    if (fileInput.files && fileInput.files[0]) loadUserFile(fileInput.files[0]);
    fileInput.value = "";
  });

  btnUseDefault.addEventListener("click", resetToDefaultEyes);
  btnPlayPause.addEventListener("click", () => {
    if (state.sourceType !== "video") return;
    if (userVideo.paused) {
      userVideo.play().catch(() => {});
      state.videoPlaying = true;
      btnPlayPause.textContent = "Pause Video";
    } else {
      userVideo.pause();
      state.videoPlaying = false;
      btnPlayPause.textContent = "Play Video";
    }
  });

  // Global drag-and-drop onto window
  let dragDepth = 0;
  window.addEventListener("dragenter", (e) => {
    e.preventDefault();
    dragDepth++;
    globalDropOverlay.classList.add("visible");
  });
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("dragleave", () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) globalDropOverlay.classList.remove("visible");
  });
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    dragDepth = 0;
    globalDropOverlay.classList.remove("visible");
    const file = e.dataTransfer?.files?.[0];
    if (file) loadUserFile(file);
  });

  // Phrase mode
  modeMulti.addEventListener("click", () => {
    state.phraseMode = "multi";
    modeMulti.classList.add("active");
    modeCustom.classList.remove("active");
    customPhraseInput.hidden = true;
    buildTextAtlas();
  });

  modeCustom.addEventListener("click", () => {
    state.phraseMode = "custom";
    modeCustom.classList.add("active");
    modeMulti.classList.remove("active");
    customPhraseInput.hidden = false;
    state.customPhrase = customPhraseInput.value || "I love you";
    buildTextAtlas();
  });

  customPhraseInput.addEventListener("input", () => {
    state.customPhrase = customPhraseInput.value || "I love you";
    if (state.phraseMode === "custom") buildTextAtlas();
  });

  captionInput.addEventListener("input", () => {
    state.openingCaption = captionInput.value;
    state.lastCaption = "__dirty__";
  });

  // Theme swatches
  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.dataset.theme));
  });

  // Sliders
  rngFontSize.addEventListener("input", () => {
    state.fontSize = parseFloat(rngFontSize.value);
    valFontSize.textContent = `${state.fontSize} px`;
    buildTextAtlas();
  });
  rngGlow.addEventListener("input", () => {
    state.glow = parseFloat(rngGlow.value);
    valGlow.textContent = state.glow.toFixed(2);
  });
  rngContrast.addEventListener("input", () => {
    state.contrast = parseFloat(rngContrast.value);
    valContrast.textContent = state.contrast.toFixed(2);
    state.gradeDirty = true;
  });
  rngBrightness.addEventListener("input", () => {
    state.brightness = parseFloat(rngBrightness.value);
    valBrightness.textContent = state.brightness.toFixed(2);
    state.gradeDirty = true;
  });

  btnSnapshot.addEventListener("click", saveSnapshotPNG);

  // Mouse wheel zoom centered on cursor
  displayCanvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      enterInteractive();
      const baseFit = getBaseFit();
      const oldZoom = state.targetZoom;
      const factor = Math.exp(-e.deltaY * 0.0014);
      const nextZoom = clamp(oldZoom * factor, 0.8, 16);

      // Keep point under cursor stationary while zooming
      const mx = e.clientX - state.vw / 2;
      const my = e.clientY - state.vh / 2;
      const worldX = mx / (baseFit * oldZoom) + state.targetX;
      const worldY = my / (baseFit * oldZoom) + state.targetY;
      state.targetZoom = nextZoom;
      state.targetX = worldX - mx / (baseFit * nextZoom);
      state.targetY = worldY - my / (baseFit * nextZoom);
      clampPan();
    },
    { passive: false }
  );

  // Pointer drag & touch pinch zoom
  displayCanvas.addEventListener("pointerdown", (e) => {
    displayCanvas.setPointerCapture(e.pointerId);
    state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (state.pointers.size === 1) {
      state.isDragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.dragStartCamX = state.camX;
      state.dragStartCamY = state.camY;
    } else if (state.pointers.size === 2) {
      const pts = Array.from(state.pointers.values());
      state.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  });

  displayCanvas.addEventListener("pointermove", (e) => {
    // Keep toolbar visible on mouse activity
    document.body.classList.remove("idle-hide");
    clearTimeout(state.idleTimer);
    state.idleTimer = setTimeout(() => {
      if (!drawer.classList.contains("open")) {
        document.body.classList.add("idle-hide");
      }
    }, 3200);

    if (!state.pointers.has(e.pointerId)) return;
    state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (state.pointers.size === 2) {
      enterInteractive();
      const pts = Array.from(state.pointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (state.lastPinchDist > 10) {
        state.targetZoom = clamp(state.targetZoom * (dist / state.lastPinchDist), 0.8, 16);
        clampPan();
      }
      state.lastPinchDist = dist;
    } else if (state.isDragging) {
      const dx = e.clientX - state.dragStartX;
      const dy = e.clientY - state.dragStartY;
      if (Math.hypot(dx, dy) > 4) {
        enterInteractive();
        const scale = getBaseFit() * state.camZoom;
        state.targetX = state.dragStartCamX - dx / scale;
        state.targetY = state.dragStartCamY - dy / scale;
        clampPan();
      }
    }
  });

  const endPointer = (e) => {
    state.pointers.delete(e.pointerId);
    if (state.pointers.size < 2) state.lastPinchDist = 0;
    if (state.pointers.size === 0) state.isDragging = false;
  };
  displayCanvas.addEventListener("pointerup", endPointer);
  displayCanvas.addEventListener("pointercancel", endPointer);

  // Double-click to zoom in/out at cursor position
  displayCanvas.addEventListener("dblclick", (e) => {
    enterInteractive();
    const baseFit = getBaseFit();
    if (state.targetZoom > 2.2) {
      state.targetZoom = 1.0;
      state.targetX = 0;
      state.targetY = 0;
    } else {
      const mx = e.clientX - state.vw / 2;
      const my = e.clientY - state.vh / 2;
      state.targetX += mx / (baseFit * state.targetZoom);
      state.targetY += my / (baseFit * state.targetZoom);
      state.targetZoom = 4.2;
      clampPan();
    }
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "r" || e.key === "R") restartTimeline();
    if (e.key === "c" || e.key === "C") setCodeCardVisible(!state.showCodeCard);
    if (e.key === "f" || e.key === "F") btnFullscreen.click();
    if (e.key === "Escape") setDrawerOpen(false);
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  handleResize();
  buildThemeLUT("ice");
  loadDefaultAssets();

  // Wait briefly for Playfair Display to load so atlas metrics are razor-sharp
  const start = () => {
    buildTextAtlas();
    updatePortraitMosaic(0);
    state.lastFrameMs = performance.now();
    requestAnimationFrame(renderFrame);
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((res) => setTimeout(res, 1100))]).then(start);
  } else {
    start();
  }
})();
