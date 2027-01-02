import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import { HALLS, getHallById } from './halls/index.js';
import { BOOTH_STATIONS, createBoothController } from './booth/boothApps.js';

const CSS_SCALE = 100;
const CUT_FADE_MS = 380;
const CACHE_VER = '20270102-chamber-booth-apps';
const HDRI_URLS = {
  day: `./assets/hdri/day.hdr?v=${CACHE_VER}`,
  night: `./assets/hdri/night.hdr?v=${CACHE_VER}`,
};
const RIG_MIN_FOV = 14;
const RIG_MAX_FOV = 75;

function getHallIconSvg(iconType) {
  if (iconType === 'auditorium') {
    return `
      <svg viewBox="0 0 40 28" width="34" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 23H37" />
        <path d="M5 23V5H16V10H35V23" />
        <path d="M7 20H18V23" />
        <path d="M18 20L21 23" />
        <path d="M14 19V13.5Q16 12.2 18 13.5V19" opacity="0.65" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 40 28" width="34" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 23H37" />
      <path d="M6 23V11L12 7H34V23" />
      <path d="M8 23V20H15L16.5 23" />
      <path d="M22 10H27" opacity="0.7" />
      <path d="M21 20H30" opacity="0.55" />
    </svg>
  `;
}

function showError(message) {
  const banner = document.getElementById('error-banner');
  const overlay = document.getElementById('loading-overlay');
  if (overlay) overlay.classList.add('is-hidden');
  if (banner) {
    banner.textContent = message;
    banner.classList.remove('hidden');
  }
}

function parseStartSeconds(raw) {
  if (!raw) return 0;
  if (/^\d+$/.test(raw)) return parseInt(raw, 10);
  let total = 0;
  const h = raw.match(/(\d+)h/i);
  const m = raw.match(/(\d+)m/i);
  const s = raw.match(/(\d+)s/i);
  if (h) total += parseInt(h[1], 10) * 3600;
  if (m) total += parseInt(m[1], 10) * 60;
  if (s) total += parseInt(s[1], 10);
  return total;
}

function parseYouTubeVideoId(rawInput) {
  const text = (rawInput || '').trim();
  if (!text) return null;

  if (/^[A-Za-z0-9_-]{11}$/.test(text)) {
    return { videoId: text, startSeconds: 0 };
  }

  let url;
  try {
    url = new URL(text.startsWith('http://') || text.startsWith('https://') ? text : `https://${text}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./i, '').toLowerCase();
  const startSeconds = parseStartSeconds(url.searchParams.get('t') || url.searchParams.get('start'));
  let videoId = '';

  if (host === 'youtu.be') {
    videoId = url.pathname.split('/').filter(Boolean)[0] || '';
  } else if (
    host === 'youtube.com' ||
    host === 'm.youtube.com' ||
    host === 'music.youtube.com' ||
    host === 'youtube-nocookie.com'
  ) {
    if (url.pathname === '/watch') {
      videoId = url.searchParams.get('v') || '';
    } else {
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'live', 'shorts', 'v'].includes(parts[0])) {
        videoId = parts[1];
      }
    }
  }

  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
    return null;
  }
  return { videoId, startSeconds };
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function rgbToCssHex(r, g, b) {
  const toByte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
  return (
    '#' +
    [toByte(r), toByte(g), toByte(b)]
      .map((n) => n.toString(16).padStart(2, '0'))
      .join('')
  );
}

function createDefaultDmxState(hallDef) {
  const offBack =
    (hallDef?.backPresets || []).find((p) => p.id === 'off') || hallDef?.backPresets?.[0];
  const warmHouse = hallDef?.houseColorPresets?.[0] || { r: 1.0, g: 0.945, b: 0.863 };
  return {
    frontPreset: 'off',
    backPreset: offBack?.id || 'off',
    activeChase: null,
    chaseStartTime: 0,
    chaseFrozen: false,
    chaseFrozenSec: 0,
    frontTarget: 'all',
    backTarget: 'all',
    houseTarget: 'all',
    frontPars: [0, 0, 0, 0],
    backLeds: offBack
      ? offBack.leds.map((ch) => ({ ...ch }))
      : Array.from({ length: 6 }, () => ({ dimmer: 0.0, r: 0, g: 0, b: 0, w: 1.0 })),
    house: {
      aud: {
        dimmer: 0.0,
        r: warmHouse.r,
        g: warmHouse.g,
        b: warmHouse.b,
      },
      stage: {
        dimmer: 0.0,
        r: warmHouse.r,
        g: warmHouse.g,
        b: warmHouse.b,
      },
    },
  };
}

function createDefaultSimpleLightState() {
  return {
    stageDimmer: 0.0,
    houseDimmer: 1.0,
  };
}

function createDefaultChamberState(hallDef) {
  const offLed =
    (hallDef?.ledPresets || []).find((p) => p.id === 'off') || hallDef?.ledPresets?.[0];
  const warmCross = hallDef?.crossColorPresets?.[0] || { r: 1.0, g: 0.945, b: 0.863 };
  return {
    house: { dimmer: 1.0 },
    softboxTarget: 'all',
    softboxes: {
      stage: { dimmer: 0.0, cct: 4500 },
      wall: { dimmer: 0.0, cct: 4500 },
    },
    cross: {
      dimmer: 0.0,
      r: warmCross.r,
      g: warmCross.g,
      b: warmCross.b,
    },
    ledPreset: offLed?.id || 'off',
    activeChase: null,
    chaseStartTime: 0,
    chaseFrozen: false,
    chaseFrozenSec: 0,
    ledTarget: 'all',
    leds: offLed
      ? offLed.leds.map((ch) => ({ ...ch }))
      : Array.from({ length: 4 }, () => ({ dimmer: 0.0, r: 0, g: 0, b: 0, w: 1.0 })),
  };
}

function mapLegacyMoodToKey(rawMood) {
  if (rawMood === 'worship') return 'stage';
  if (rawMood === 'inspect') return 'house';
  if (rawMood === 'studio') return 'both';
  return null;
}

function init() {
  const canvas = document.getElementById('scene-canvas');
  const css3dLayer = document.getElementById('css3d-layer');
  const cutVeil = document.getElementById('camera-cut-veil');

  if (!canvas) {
    showError('Не удалось найти элемент canvas для отображения 3D-сцены.');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: true,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      stencil: true,
    });
  } catch (err) {
    showError(`Ваш браузер не поддерживает WebGL: ${err?.message || err}`);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x0b0c0d, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const scene = new THREE.Scene();
  const studioFog = new THREE.FogExp2(0x0b0c0d, 0.022);
  scene.background = null; // Keeps WebGL alpha=0 hole-punch functional over CSS3DRenderer
  scene.fog = studioFog;

  // CSS3D layer behind WebGL canvas for crisp perspective-mapped YouTube iframe inside 3D LED bezel
  const css3dScene = new THREE.Scene();
  const css3dCamera = new THREE.PerspectiveCamera(
    33,
    window.innerWidth / window.innerHeight,
    0.1 * CSS_SCALE,
    180 * CSS_SCALE
  );
  const css3dRenderer = css3dLayer ? new CSS3DRenderer({ element: css3dLayer }) : null;
  if (css3dRenderer) {
    css3dRenderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Studio PMREM reflection environment (used for Hall 1)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnvTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = roomEnvTex;
  pmremGenerator.dispose();

  // Cached 360-degree equirectangular HDRI maps (loaded lazily for halls with hasHdri: true)
  const rgbeLoader = new RGBELoader();
  const hdriCache = { day: null, night: null };
  const hdriPromises = { day: null, night: null };
  let activeHdriKey = 'day';
  let activeHdriRotationY = -0.65;
  let activeBackgroundIntensity = 1.0;

  function applyEnvironmentForCurrentHall() {
    if (!activeHallDef) return;
    if (activeHallDef.hasHdri) {
      scene.fog = null;
      const tex = hdriCache[activeHdriKey];
      if (tex) {
        scene.environment = tex;
        scene.background = tex;
        scene.backgroundIntensity = activeBackgroundIntensity;
        if (scene.backgroundRotation) scene.backgroundRotation.y = activeHdriRotationY;
        if (scene.environmentRotation) scene.environmentRotation.y = activeHdriRotationY;
      } else {
        scene.environment = roomEnvTex;
        scene.background = null;
        ensureHdriLoaded(activeHdriKey);
      }
    } else {
      scene.fog = studioFog;
      scene.fog.density = activeHallDef.fogDensity ?? 0.022;
      scene.environment = roomEnvTex;
      scene.background = null;
      if (scene.backgroundRotation) scene.backgroundRotation.y = 0;
      if (scene.environmentRotation) scene.environmentRotation.y = 0;
    }
  }

  function ensureHdriLoaded(key) {
    if (hdriCache[key]) return Promise.resolve(hdriCache[key]);
    if (hdriPromises[key]) return hdriPromises[key];
    const url = HDRI_URLS[key];
    if (!url) return Promise.resolve(null);

    hdriPromises[key] = new Promise((resolve) => {
      rgbeLoader.load(
        url,
        (tex) => {
          tex.mapping = THREE.EquirectangularReflectionMapping;
          hdriCache[key] = tex;
          if (activeHallDef?.hasHdri && activeHdriKey === key) {
            applyEnvironmentForCurrentHall();
            renderer.shadowMap.needsUpdate = true;
            requestRender(3);
          }
          resolve(tex);
        },
        undefined,
        (err) => {
          console.warn(`Failed to load HDRI "${key}"`, err);
          hdriPromises[key] = null;
          resolve(null);
        }
      );
    });
    return hdriPromises[key];
  }

  const camera = new THREE.PerspectiveCamera(
    33,
    window.innerWidth / window.innerHeight,
    0.1,
    180
  );
  camera.rotation.order = 'YXZ';

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.7;
  controls.maxPolarAngle = Math.PI * 0.5;
  controls.autoRotate = false;

  // DOM references
  const hallTitleEl = document.getElementById('hall-title');
  const hallSubtitleEl = document.getElementById('hall-subtitle');
  const hallCountLabelEl = document.getElementById('hall-count-label');
  const hallMenuCountEl = document.getElementById('hall-menu-count');
  const btnHallMenu = document.getElementById('btn-hall-menu');
  const hallMenu = document.getElementById('hall-menu');
  const hallMenuList = document.getElementById('hall-menu-list');
  const hallSwitcher = document.getElementById('hall-switcher');
  const presetGrid = document.getElementById('camera-preset-grid');
  const sectionWindows = document.getElementById('section-windows');
  const timeOfDayBtns = document.querySelectorAll('[data-time-of-day]');
  const btnBlindsToggle = document.getElementById('btn-blinds-toggle');

  // Hall 2 independent DMX console references
  const sectionDmx = document.getElementById('section-dmx');
  const dmxTabBtns = document.querySelectorAll('[data-dmx-tab]');
  const dmxPanes = document.querySelectorAll('[data-dmx-pane]');
  const dotFront = document.getElementById('dot-front');
  const dotBack = document.getElementById('dot-back');
  const dotHouse = document.getElementById('dot-house');
  const frontPresetsGrid = document.getElementById('front-presets-grid');
  const backPresetsGrid = document.getElementById('back-presets-grid');
  const backChasesGrid = document.getElementById('back-chases-grid');
  const frontParSelector = document.getElementById('front-par-selector');
  const backLedSelector = document.getElementById('back-led-selector');
  const houseGroupSelector = document.getElementById('house-group-selector');
  const sliderFrontDim = document.getElementById('slider-front-dim');
  const valFrontDim = document.getElementById('val-front-dim');
  const sliderBackDim = document.getElementById('slider-back-dim');
  const valBackDim = document.getElementById('val-back-dim');
  const sliderBackR = document.getElementById('slider-back-r');
  const valBackR = document.getElementById('val-back-r');
  const sliderBackG = document.getElementById('slider-back-g');
  const valBackG = document.getElementById('val-back-g');
  const sliderBackB = document.getElementById('slider-back-b');
  const valBackB = document.getElementById('val-back-b');
  const sliderBackW = document.getElementById('slider-back-w');
  const valBackW = document.getElementById('val-back-w');
  const houseDimPresetBtns = document.querySelectorAll('[data-house-dim]');
  const sliderHouseDim = document.getElementById('slider-house-dim');
  const valHouseDim = document.getElementById('val-house-dim');
  const houseColorPresetsGrid = document.getElementById('house-color-presets');
  const sliderHouseR = document.getElementById('slider-house-r');
  const valHouseR = document.getElementById('val-house-r');
  const sliderHouseG = document.getElementById('slider-house-g');
  const valHouseG = document.getElementById('val-house-g');
  const sliderHouseB = document.getElementById('slider-house-b');
  const valHouseB = document.getElementById('val-house-b');

  // Chamber Hall 4-tab lighting console references
  const sectionChamberLights = document.getElementById('section-chamber-lights');
  const chamberTabBtns = document.querySelectorAll('[data-chamber-tab]');
  const chamberPanes = document.querySelectorAll('[data-chamber-pane]');
  const dotChHouse = document.getElementById('dot-ch-house');
  const dotChSoftbox = document.getElementById('dot-ch-softbox');
  const dotChCross = document.getElementById('dot-ch-cross');
  const dotChLed = document.getElementById('dot-ch-led');
  const chHouseDimBtns = document.querySelectorAll('[data-ch-house-dim]');
  const sliderChHouseDim = document.getElementById('slider-ch-house-dim');
  const valChHouseDim = document.getElementById('val-ch-house-dim');
  const chSoftboxGroupSelector = document.getElementById('ch-softbox-group-selector');
  const chSoftboxDimBtns = document.querySelectorAll('[data-ch-softbox-dim]');
  const sliderChSoftboxDim = document.getElementById('slider-ch-softbox-dim');
  const valChSoftboxDim = document.getElementById('val-ch-softbox-dim');
  const chSoftboxCctBtns = document.querySelectorAll('[data-ch-softbox-cct]');
  const sliderChSoftboxCct = document.getElementById('slider-ch-softbox-cct');
  const valChSoftboxCct = document.getElementById('val-ch-softbox-cct');
  const chCrossDimBtns = document.querySelectorAll('[data-ch-cross-dim]');
  const sliderChCrossDim = document.getElementById('slider-ch-cross-dim');
  const valChCrossDim = document.getElementById('val-ch-cross-dim');
  const chCrossColorPresetsGrid = document.getElementById('ch-cross-color-presets');
  const sliderChCrossR = document.getElementById('slider-ch-cross-r');
  const valChCrossR = document.getElementById('val-ch-cross-r');
  const sliderChCrossG = document.getElementById('slider-ch-cross-g');
  const valChCrossG = document.getElementById('val-ch-cross-g');
  const sliderChCrossB = document.getElementById('slider-ch-cross-b');
  const valChCrossB = document.getElementById('val-ch-cross-b');
  const chLedPresetsGrid = document.getElementById('ch-led-presets-grid');
  const chLedChasesGrid = document.getElementById('ch-led-chases-grid');
  const chLedSelector = document.getElementById('ch-led-selector');
  const sliderChLedDim = document.getElementById('slider-ch-led-dim');
  const valChLedDim = document.getElementById('val-ch-led-dim');
  const sliderChLedR = document.getElementById('slider-ch-led-r');
  const valChLedR = document.getElementById('val-ch-led-r');
  const sliderChLedG = document.getElementById('slider-ch-led-g');
  const valChLedG = document.getElementById('val-ch-led-g');
  const sliderChLedB = document.getElementById('slider-ch-led-b');
  const valChLedB = document.getElementById('val-ch-led-b');
  const sliderChLedW = document.getElementById('slider-ch-led-w');
  const valChLedW = document.getElementById('val-ch-led-w');

  // LED / TV screen & rig controls
  const sectionLedScreen = document.getElementById('section-led-screen');
  const screenSectionLabel = document.getElementById('screen-section-label');
  const screenPowerBtns = document.querySelectorAll('[data-screen-power]');
  const screenControls = document.getElementById('screen-controls');
  const ledUrlForm = document.getElementById('led-url-form');
  const ledUrlInput = document.getElementById('led-youtube-url');
  const ledPlaybackRow = document.getElementById('led-playback-row');
  const btnLedPlayPause = document.getElementById('btn-led-playpause');
  const btnLedMute = document.getElementById('btn-led-mute');
  const ledUrlStatus = document.getElementById('led-url-status');
  const aspectMaskOverlay = document.getElementById('aspect-mask-overlay');
  const cameraRigDock = document.getElementById('camera-rig-dock');
  const rigFovSlider = document.getElementById('rig-fov-slider');
  const rigFovVal = document.getElementById('rig-fov-val');
  const btnRigReset = document.getElementById('btn-rig-reset');
  const rigActionBtns = document.querySelectorAll('[data-rig-action]');
  const hudFooter = document.getElementById('hud-footer');
  const btnReset = document.getElementById('btn-reset');
  const btnTogglePanel = document.getElementById('btn-toggle-panel');
  const controlPanel = document.getElementById('control-panel');
  const boothHoverTooltip = document.getElementById('booth-hover-tooltip');
  const boothStationDock = document.getElementById('booth-station-dock');

  // Shared controller state
  let activeHallDef = null;
  let activeHall = null;
  let currentPresetKey = 'hero';
  let viewportMode = 'orbit'; // 'orbit' on Камера 1 / 2 / Booth, 'camera' on Камера 3..N
  let currentTimeOfDay = 'day';
  let blindsClosed = false;
  let dmxState = createDefaultDmxState(null);
  let chamberState = createDefaultChamberState(null);
  let simpleLightState = createDefaultSimpleLightState();
  let screenEnabled = false;
  let freeshowActive = false;
  let screenVideoId = null;
  let screenStartSeconds = 0;
  let screenIsPlaying = true;
  let screenIsMuted = true;
  let boothController = null;
  let hoveredBoothStation = null;
  const boothRaycaster = new THREE.Raycaster();
  const boothRayNdc = new THREE.Vector2();
  let boothPointerDown = null;
  let css3dScreenObj = null;
  let css3dIframe = null;
  let btnAnimation = null;
  let dotHouseAud = null;
  let dotHouseStage = null;
  let dotChSoftStage = null;
  let dotChSoftWall = null;
  let activeAnimCameraKey = null;
  let activeAnimBtn = null;
  let activeAnimSvg = null;
  let activeAnimTrackRect = null;
  let activeAnimBarRect = null;
  let animProgressValue = 0;
  let animGradCounter = 0;

  // Broadcast camera rig state
  let camYaw = 0;
  let camPitch = 0;
  let isRigDragging = false;
  let rigDragLastX = 0;
  let rigDragLastY = 0;
  let activeRigAction = null;
  let lastRigTickTime = 0;

  let anim = null;
  const reel = {
    active: false,
    frozen: false,
    shotIndex: 0,
    shotStartTime: 0,
    fadeStartTime: -1,
  };

  let rafId = null;
  let isPointerInteracting = false;
  let pendingRenderFrames = 0;
  let lastRenderTime = 0;
  let firstFrameRendered = false;
  const MIN_FRAME_MS = 14;

  const prevCamPos = new THREE.Vector3();
  const prevTarget = new THREE.Vector3();
  const tmpV1 = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();
  const tmpForward = new THREE.Vector3();
  const tmpRight = new THREE.Vector3();
  const UP_VEC = new THREE.Vector3(0, 1, 0);

  function requestRender(frames = 2) {
    pendingRenderFrames = Math.max(pendingRenderFrames, frames);
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function applyVisibilityAndShadows() {
    if (!activeHall) return;
    const changed = activeHall.updateVisibility(camera.position);
    if (changed) {
      renderer.shadowMap.needsUpdate = true;
    }
  }

  function setMenuOpen(open) {
    if (!hallMenu || !btnHallMenu) return;
    hallMenu.classList.toggle('is-closed', !open);
    btnHallMenu.setAttribute('aria-expanded', String(open));
  }

  function setVeilOpacity(value) {
    if (cutVeil) {
      cutVeil.style.opacity = value > 0.004 ? value.toFixed(3) : '0';
    }
  }

  function setUrlStatus(text, kind = '') {
    if (!ledUrlStatus) return;
    ledUrlStatus.textContent = text;
    ledUrlStatus.classList.toggle('is-error', kind === 'error');
    ledUrlStatus.classList.toggle('is-ok', kind === 'ok');
  }

  function isChaseAnimating() {
    if (!activeHall?.applyChase) return false;
    if (activeHallDef?.hasDmxConsole && dmxState.activeChase && !dmxState.chaseFrozen) return true;
    if (activeHallDef?.hasChamberConsole && chamberState.activeChase && !chamberState.chaseFrozen) {
      return true;
    }
    return false;
  }

  // Broadcast camera rig helpers
  function syncRigFovUI() {
    const fovRounded = Math.round(camera.fov);
    if (rigFovSlider) {
      rigFovSlider.value = String((RIG_MIN_FOV + RIG_MAX_FOV - camera.fov).toFixed(1));
    }
    if (rigFovVal) rigFovVal.textContent = `${fovRounded}°`;
  }

  function hideBoothHover() {
    if (hoveredBoothStation) {
      hoveredBoothStation = null;
      activeHall?.setBoothHover?.(null);
      requestRender(2);
    }
    if (boothHoverTooltip) boothHoverTooltip.classList.add('is-hidden');
    if (viewportMode !== 'camera') canvas.style.cursor = '';
  }

  function renderBoothDock() {
    if (!boothStationDock) return;
    boothStationDock.innerHTML = '';
    const lbl = document.createElement('span');
    lbl.className = 'booth-dock-label';
    lbl.textContent = 'Пульт:';
    boothStationDock.appendChild(lbl);
    BOOTH_STATIONS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'booth-dock-btn';
      btn.style.setProperty('--st-accent', st.accent);
      btn.dataset.boothDock = st.id;
      btn.innerHTML = `<span class="booth-dock-dot"></span><span>${st.shortLabel}</span>`;
      btn.addEventListener('click', () => boothController?.openStation(st.id));
      boothStationDock.appendChild(btn);
    });
  }

  function pickBoothStation(clientX, clientY) {
    if (!activeHall?.boothInteractiveGroup || !activeHallDef?.hasBooth) return null;
    if (boothController?.isOpen()) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    boothRayNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    boothRayNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    boothRaycaster.setFromCamera(boothRayNdc, camera);
    const hits = boothRaycaster.intersectObject(activeHall.boothInteractiveGroup, true);
    for (const hit of hits) {
      const sid = hit.object?.userData?.boothStation;
      if (sid) return sid;
    }
    return null;
  }

  function syncViewportModeUI() {
    const inCameraMode = viewportMode === 'camera' && !reel.active;
    const inBoothView = Boolean(activeHallDef?.hasBooth && currentPresetKey === 'booth' && !reel.active);
    const showMask = viewportMode === 'camera' || reel.active;
    const modalOpen = Boolean(boothController?.isOpen());

    controls.enabled = !inCameraMode && !reel.active && !modalOpen;
    canvas.classList.toggle('is-camera-mode', inCameraMode);
    if (aspectMaskOverlay) aspectMaskOverlay.classList.toggle('is-hidden', !showMask);
    if (cameraRigDock) cameraRigDock.classList.toggle('is-hidden', !inCameraMode);
    if (boothStationDock) boothStationDock.classList.toggle('is-hidden', !inBoothView || modalOpen);
    if (hudFooter) hudFooter.classList.toggle('is-hidden', inCameraMode || reel.active || inBoothView);
    syncRigFovUI();
  }

  function syncYawPitchFromLook(pos, target) {
    tmpV1.subVectors(target, pos);
    if (tmpV1.lengthSq() < 1e-8) return;
    tmpV1.normalize();
    camPitch = THREE.MathUtils.clamp(
      Math.asin(THREE.MathUtils.clamp(tmpV1.y, -0.99, 0.99)),
      -1.25,
      1.25
    );
    camYaw = Math.atan2(-tmpV1.x, -tmpV1.z);
  }

  function applyCameraOrientationFromRig() {
    camera.rotation.order = 'YXZ';
    camera.rotation.set(camPitch, camYaw, 0);
    tmpForward.set(0, 0, -1).applyEuler(camera.rotation).normalize();
    controls.target.copy(camera.position).addScaledVector(tmpForward, 5.0);
    camera.updateMatrixWorld();
  }

  function clampRigPosition(pos) {
    const b = activeHallDef?.cameraBounds;
    if (!b) return;
    pos.x = THREE.MathUtils.clamp(pos.x, b.xMin, b.xMax);
    pos.z = THREE.MathUtils.clamp(pos.z, b.zMin, b.zMax);
    const yMax = pos.x < b.prosceniumX ? b.yMaxBs : b.yMaxAud;
    pos.y = THREE.MathUtils.clamp(pos.y, b.yMin, yMax);
  }

  function performRigAction(action, dtSec) {
    if (!action || viewportMode !== 'camera' || reel.active) return;
    const moveSpeed = 2.4;
    const vertSpeed = 1.65;
    const panSpeed = 0.95;
    const tiltSpeed = 0.72;
    const zoomSpeed = 24.0;

    tmpForward.set(-Math.sin(camYaw), 0, -Math.cos(camYaw)).normalize();
    tmpRight.crossVectors(tmpForward, UP_VEC).normalize();

    let changed = false;
    if (action === 'forward') {
      camera.position.addScaledVector(tmpForward, moveSpeed * dtSec);
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'back') {
      camera.position.addScaledVector(tmpForward, -moveSpeed * dtSec);
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'left') {
      camera.position.addScaledVector(tmpRight, -moveSpeed * dtSec);
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'right') {
      camera.position.addScaledVector(tmpRight, moveSpeed * dtSec);
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'up') {
      camera.position.y += vertSpeed * dtSec;
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'down') {
      camera.position.y -= vertSpeed * dtSec;
      clampRigPosition(camera.position);
      changed = true;
    } else if (action === 'pan_left') {
      camYaw += panSpeed * dtSec;
      changed = true;
    } else if (action === 'pan_right') {
      camYaw -= panSpeed * dtSec;
      changed = true;
    } else if (action === 'tilt_up') {
      camPitch = THREE.MathUtils.clamp(camPitch + tiltSpeed * dtSec, -1.25, 1.25);
      changed = true;
    } else if (action === 'tilt_down') {
      camPitch = THREE.MathUtils.clamp(camPitch - tiltSpeed * dtSec, -1.25, 1.25);
      changed = true;
    } else if (action === 'zoom_in') {
      camera.fov = THREE.MathUtils.clamp(camera.fov - zoomSpeed * dtSec, RIG_MIN_FOV, RIG_MAX_FOV);
      camera.updateProjectionMatrix();
      syncRigFovUI();
      changed = true;
    } else if (action === 'zoom_out') {
      camera.fov = THREE.MathUtils.clamp(camera.fov + zoomSpeed * dtSec, RIG_MIN_FOV, RIG_MAX_FOV);
      camera.updateProjectionMatrix();
      syncRigFovUI();
      changed = true;
    }

    if (changed) {
      applyCameraOrientationFromRig();
      applyVisibilityAndShadows();
      syncCss3dScreenVisibility();
      requestRender(2);
    }
  }

  // CSS3D LED Screen helpers
  function destroyCss3dScreen() {
    if (css3dIframe) {
      try {
        css3dIframe.src = 'about:blank';
      } catch {
        // Ignore teardown issues on detached iframe
      }
      css3dIframe = null;
    }
    if (css3dScreenObj) {
      css3dScene.remove(css3dScreenObj);
      css3dScreenObj = null;
    }
  }

  const _cssWorldPos = new THREE.Vector3();
  const _cssWorldQuat = new THREE.Quaternion();
  const _cssScreenNormal = new THREE.Vector3();
  const _cssToCam = new THREE.Vector3();

  function syncCss3dScreenVisibility() {
    if (!css3dScreenObj) return;
    const ledMeta = activeHall?.ledMeta;
    if (!screenEnabled || !screenVideoId || !ledMeta?.displayMesh) {
      css3dScreenObj.visible = false;
      return;
    }
    let ancestorsVisible = true;
    for (let p = ledMeta.displayMesh; p; p = p.parent) {
      if (!p.visible) {
        ancestorsVisible = false;
        break;
      }
    }
    if (!ancestorsVisible) {
      css3dScreenObj.visible = false;
      return;
    }
    ledMeta.displayMesh.updateWorldMatrix(true, false);
    ledMeta.displayMesh.getWorldPosition(_cssWorldPos);
    ledMeta.displayMesh.getWorldQuaternion(_cssWorldQuat);
    _cssScreenNormal.set(0, 0, 1).applyQuaternion(_cssWorldQuat);
    _cssToCam.subVectors(camera.position, _cssWorldPos);
    css3dScreenObj.visible = _cssToCam.dot(_cssScreenNormal) > 0.05;
  }

  function ensureCss3dScreen() {
    const ledMeta = activeHall?.ledMeta;
    if (!css3dRenderer || !ledMeta || !screenEnabled || !screenVideoId) {
      destroyCss3dScreen();
      return;
    }

    const startParam = screenStartSeconds > 0 ? `&start=${screenStartSeconds}` : '';
    const embedUrl =
      `https://www.youtube.com/embed/${screenVideoId}` +
      `?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&loop=1&playlist=${screenVideoId}&enablejsapi=1${startParam}`;

    if (css3dScreenObj && css3dIframe && css3dIframe.dataset.embedUrl === embedUrl) {
      syncCss3dScreenVisibility();
      return;
    }

    destroyCss3dScreen();

    const wrapper = document.createElement('div');
    wrapper.style.width = '960px';
    wrapper.style.height = '540px';
    wrapper.style.background = '#05070a';
    wrapper.style.overflow = 'hidden';
    wrapper.style.pointerEvents = 'none';

    const iframe = document.createElement('iframe');
    iframe.style.width = '960px';
    iframe.style.height = '540px';
    iframe.style.border = '0';
    iframe.style.display = 'block';
    iframe.style.pointerEvents = 'none';
    iframe.dataset.embedUrl = embedUrl;
    iframe.src = embedUrl;
    iframe.setAttribute('title', 'LED Screen YouTube Video');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute(
      'allow',
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
    );
    iframe.setAttribute('allowfullscreen', '');
    wrapper.appendChild(iframe);

    const obj = new CSS3DObject(wrapper);
    if (ledMeta.displayMesh) {
      ledMeta.displayMesh.updateWorldMatrix(true, false);
      ledMeta.displayMesh.getWorldPosition(_cssWorldPos);
      ledMeta.displayMesh.getWorldQuaternion(_cssWorldQuat);
      obj.position.copy(_cssWorldPos).multiplyScalar(CSS_SCALE);
      obj.quaternion.copy(_cssWorldQuat);
    } else {
      obj.position.set((ledMeta.screenX + 0.058) * CSS_SCALE, ledMeta.screenCenterY * CSS_SCALE, 0);
      obj.rotation.y = Math.PI / 2;
    }
    const scaleX = (ledMeta.screenW * CSS_SCALE) / 960;
    const scaleY = (ledMeta.screenH * CSS_SCALE) / 540;
    obj.scale.set(scaleX, scaleY, 1);

    css3dScene.add(obj);
    css3dScreenObj = obj;
    css3dIframe = iframe;
    screenIsPlaying = true;
    screenIsMuted = true;
    syncPlaybackButtons();
    syncCss3dScreenVisibility();
  }

  function postYouTubeCommand(func) {
    if (!css3dIframe || !css3dIframe.contentWindow) return;
    try {
      css3dIframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args: [] }),
        '*'
      );
    } catch {
      // Ignore cross-origin postMessage hiccups
    }
  }

  function syncPlaybackButtons() {
    if (btnLedPlayPause) {
      btnLedPlayPause.textContent = screenIsPlaying ? 'Пауза' : 'Пуск';
      btnLedPlayPause.classList.toggle('active', !screenIsPlaying);
    }
    if (btnLedMute) {
      btnLedMute.textContent = screenIsMuted ? 'Звук: Выкл' : 'Звук: Вкл';
      btnLedMute.classList.toggle('active', !screenIsMuted);
    }
  }

  function syncScreenControlsUI() {
    screenPowerBtns.forEach((btn) => {
      const isOn = btn.getAttribute('data-screen-power') === 'on';
      btn.classList.toggle('active', isOn === screenEnabled);
    });
    if (screenControls) {
      screenControls.classList.toggle('is-hidden', !screenEnabled);
    }
    if (ledPlaybackRow) {
      ledPlaybackRow.classList.toggle('is-hidden', !(screenEnabled && screenVideoId));
    }
    syncPlaybackButtons();
  }

  function syncEnvModeButtons() {
    timeOfDayBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-time-of-day') === currentTimeOfDay);
    });
    if (btnBlindsToggle) {
      btnBlindsToggle.classList.toggle('active', blindsClosed);
      btnBlindsToggle.setAttribute('aria-pressed', String(blindsClosed));
      btnBlindsToggle.textContent = blindsClosed ? 'Ролеты: опущены' : 'Ролеты: подняты';
    }
  }

  // Independent Lighting UI rendering & synchronization
  function setDmxTab(tabName) {
    dmxTabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-dmx-tab') === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    dmxPanes.forEach((pane) => {
      pane.classList.toggle('is-hidden', pane.getAttribute('data-dmx-pane') !== tabName);
    });
  }

  function renderDmxControlsForHall() {
    if (!activeHallDef) return;
    const hasDmx = Boolean(activeHallDef.hasDmxConsole);
    const hasChamber = Boolean(activeHallDef.hasChamberConsole);
    if (sectionDmx) sectionDmx.classList.toggle('is-hidden', !hasDmx);
    if (sectionChamberLights) sectionChamberLights.classList.toggle('is-hidden', !hasChamber);

    if (hasChamber) {
      renderChamberControlsForHall();
      return;
    }
    if (!hasDmx) {
      return;
    }

    if (frontPresetsGrid) {
      frontPresetsGrid.innerHTML = '';
      (activeHallDef.frontPresets || []).forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.setAttribute('data-front-preset', p.id);
        btn.textContent = p.label;
        btn.addEventListener('click', () => setFrontPreset(p.id));
        frontPresetsGrid.appendChild(btn);
      });
    }

    if (backPresetsGrid) {
      backPresetsGrid.innerHTML = '';
      (activeHallDef.backPresets || []).forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.setAttribute('data-back-preset', p.id);
        btn.textContent = p.label;
        btn.addEventListener('click', () => setBackPreset(p.id));
        backPresetsGrid.appendChild(btn);
      });
    }

    if (backChasesGrid) {
      backChasesGrid.innerHTML = '';
      (activeHallDef.backChases || []).forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip chip-anim';
        btn.setAttribute('data-back-chase', ch.id);
        btn.textContent = ch.label;
        btn.addEventListener('click', () => setBackChase(ch.id));
        backChasesGrid.appendChild(btn);
      });
    }

    if (frontParSelector) {
      frontParSelector.innerHTML = '';
      ['all', 0, 1, 2, 3].forEach((tgt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fixture-chip';
        btn.setAttribute('data-front-target', String(tgt));
        btn.textContent = tgt === 'all' ? 'Все' : String(tgt + 1);
        btn.addEventListener('click', () => {
          dmxState.frontTarget = tgt;
          syncDmxUI();
        });
        frontParSelector.appendChild(btn);
      });
    }

    if (backLedSelector) {
      backLedSelector.innerHTML = '';
      ['all', 0, 1, 2, 3, 4, 5].forEach((tgt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fixture-chip';
        btn.setAttribute('data-back-target', String(tgt));
        btn.textContent = tgt === 'all' ? 'Все' : String(tgt + 1);
        btn.addEventListener('click', () => {
          dmxState.backTarget = tgt;
          syncDmxUI();
        });
        backLedSelector.appendChild(btn);
      });
    }

    if (houseGroupSelector) {
      houseGroupSelector.innerHTML = '';
      dotHouseAud = null;
      dotHouseStage = null;
      [
        { id: 'all', label: 'Все' },
        { id: 'aud', label: 'Зал', dotId: 'dot-house-aud' },
        { id: 'stage', label: 'Сцена', dotId: 'dot-house-stage' },
      ].forEach((grp) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = grp.dotId ? 'fixture-chip fixture-chip-dot' : 'fixture-chip';
        btn.setAttribute('data-house-target', grp.id);
        if (grp.dotId) {
          const dot = document.createElement('span');
          dot.className = 'tab-dot';
          dot.id = grp.dotId;
          dot.setAttribute('aria-hidden', 'true');
          btn.appendChild(dot);
          const lbl = document.createElement('span');
          lbl.textContent = grp.label;
          btn.appendChild(lbl);
          if (grp.id === 'aud') dotHouseAud = dot;
          if (grp.id === 'stage') dotHouseStage = dot;
        } else {
          btn.textContent = grp.label;
        }
        btn.addEventListener('click', () => {
          dmxState.houseTarget = grp.id;
          syncDmxUI();
        });
        houseGroupSelector.appendChild(btn);
      });
    }

    if (houseColorPresetsGrid) {
      houseColorPresetsGrid.innerHTML = '';
      (activeHallDef.houseColorPresets || []).forEach((preset) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-btn';
        btn.setAttribute('data-house-color', preset.id);
        btn.innerHTML =
          `<span class="swatch-dot" style="background:${rgbToCssHex(preset.r, preset.g, preset.b)}"></span>` +
          `<span>${preset.label}</span>`;
        btn.addEventListener('click', () => {
          setHouseLight({ r: preset.r, g: preset.g, b: preset.b });
        });
        houseColorPresetsGrid.appendChild(btn);
      });
    }

    syncDmxUI();
  }

  function syncDmxUI() {
    if (!activeHallDef?.hasDmxConsole) return;

    const frontOn = dmxState.frontPars.some((v) => v > 0.002);
    const backOn =
      Boolean(dmxState.activeChase) ||
      dmxState.backLeds.some(
        (ch) =>
          (ch.dimmer ?? 0) > 0.002 &&
          (ch.r ?? 0) + (ch.g ?? 0) + (ch.b ?? 0) + (ch.w ?? 0) > 0.002
      );
    const audCh = dmxState.house.aud;
    const stageCh = dmxState.house.stage;
    const audOn =
      (audCh.dimmer ?? 0) > 0.002 &&
      (audCh.r ?? 0) + (audCh.g ?? 0) + (audCh.b ?? 0) > 0.003;
    const stageOn =
      (stageCh.dimmer ?? 0) > 0.002 &&
      (stageCh.r ?? 0) + (stageCh.g ?? 0) + (stageCh.b ?? 0) > 0.003;
    const houseOn = audOn || stageOn;

    if (dotFront) dotFront.classList.toggle('is-on', frontOn);
    if (dotBack) dotBack.classList.toggle('is-on', backOn);
    if (dotHouse) dotHouse.classList.toggle('is-on', houseOn);
    if (dotHouseAud) dotHouseAud.classList.toggle('is-on', audOn);
    if (dotHouseStage) dotHouseStage.classList.toggle('is-on', stageOn);

    frontPresetsGrid?.querySelectorAll('[data-front-preset]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-front-preset') === dmxState.frontPreset);
    });
    backPresetsGrid?.querySelectorAll('[data-back-preset]').forEach((b) => {
      b.classList.toggle(
        'active',
        !dmxState.activeChase && b.getAttribute('data-back-preset') === dmxState.backPreset
      );
    });
    backChasesGrid?.querySelectorAll('[data-back-chase]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-back-chase') === dmxState.activeChase);
    });

    frontParSelector?.querySelectorAll('[data-front-target]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-front-target') === String(dmxState.frontTarget));
    });
    const fVal =
      dmxState.frontTarget === 'all'
        ? Math.round(
            (dmxState.frontPars.reduce((a, b) => a + b, 0) / Math.max(1, dmxState.frontPars.length)) *
              100
          )
        : Math.round((dmxState.frontPars[dmxState.frontTarget] ?? 0) * 100);
    if (sliderFrontDim) sliderFrontDim.value = String(fVal);
    if (valFrontDim) valFrontDim.textContent = `${fVal}%`;

    backLedSelector?.querySelectorAll('[data-back-target]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-back-target') === String(dmxState.backTarget));
    });
    const bIdx = dmxState.backTarget === 'all' ? 0 : dmxState.backTarget;
    const bCh = dmxState.backLeds[bIdx] || { dimmer: 0, r: 0, g: 0, b: 0, w: 1 };
    const bDim = Math.round((bCh.dimmer ?? 0) * 100);
    const bR = Math.round((bCh.r ?? 0) * 255);
    const bG = Math.round((bCh.g ?? 0) * 255);
    const bB = Math.round((bCh.b ?? 0) * 255);
    const bW = Math.round((bCh.w ?? 0) * 255);
    if (sliderBackDim) sliderBackDim.value = String(bDim);
    if (valBackDim) valBackDim.textContent = `${bDim}%`;
    if (sliderBackR) sliderBackR.value = String(bR);
    if (valBackR) valBackR.textContent = String(bR);
    if (sliderBackG) sliderBackG.value = String(bG);
    if (valBackG) valBackG.textContent = String(bG);
    if (sliderBackB) sliderBackB.value = String(bB);
    if (valBackB) valBackB.textContent = String(bB);
    if (sliderBackW) sliderBackW.value = String(bW);
    if (valBackW) valBackW.textContent = String(bW);

    const hTgt = dmxState.houseTarget || 'all';
    houseGroupSelector?.querySelectorAll('[data-house-target]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-house-target') === hTgt);
    });
    const targetGroups = hTgt === 'all' ? [audCh, stageCh] : [dmxState.house[hTgt] || audCh];
    const hDisplayDim =
      hTgt === 'all'
        ? ((audCh.dimmer ?? 0) + (stageCh.dimmer ?? 0)) / 2
        : (targetGroups[0].dimmer ?? 0);
    const hColorSrc =
      hTgt === 'all' ? (audOn || !stageOn ? audCh : stageCh) : targetGroups[0];
    const hDim = Math.round(hDisplayDim * 100);
    const hR = Math.round((hColorSrc.r ?? 1) * 255);
    const hG = Math.round((hColorSrc.g ?? 0.945) * 255);
    const hB = Math.round((hColorSrc.b ?? 0.863) * 255);
    if (sliderHouseDim) sliderHouseDim.value = String(hDim);
    if (valHouseDim) valHouseDim.textContent = `${hDim}%`;
    if (sliderHouseR) sliderHouseR.value = String(hR);
    if (valHouseR) valHouseR.textContent = String(hR);
    if (sliderHouseG) sliderHouseG.value = String(hG);
    if (valHouseG) valHouseG.textContent = String(hG);
    if (sliderHouseB) sliderHouseB.value = String(hB);
    if (valHouseB) valHouseB.textContent = String(hB);

    houseDimPresetBtns.forEach((btn) => {
      const targetDim = parseFloat(btn.getAttribute('data-house-dim') || '0');
      const match = targetGroups.every((g) => Math.abs((g.dimmer ?? 0) - targetDim) < 0.02);
      btn.classList.toggle('active', match);
    });

    houseColorPresetsGrid?.querySelectorAll('[data-house-color]').forEach((btn) => {
      const id = btn.getAttribute('data-house-color');
      const p = (activeHallDef.houseColorPresets || []).find((x) => x.id === id);
      const match =
        p &&
        targetGroups.every(
          (g) =>
            Math.abs(p.r - g.r) < 0.015 &&
            Math.abs(p.g - g.g) < 0.015 &&
            Math.abs(p.b - g.b) < 0.015
        );
      btn.classList.toggle('active', Boolean(match));
    });
  }

  function setChamberTab(tabName) {
    chamberTabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-chamber-tab') === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    chamberPanes.forEach((pane) => {
      pane.classList.toggle('is-hidden', pane.getAttribute('data-chamber-pane') !== tabName);
    });
  }

  function renderChamberControlsForHall() {
    if (!activeHallDef?.hasChamberConsole) return;

    if (chSoftboxGroupSelector) {
      chSoftboxGroupSelector.innerHTML = '';
      dotChSoftStage = null;
      dotChSoftWall = null;
      [
        { id: 'all', label: 'Все' },
        { id: 'stage', label: 'Сцена', dotId: 'dot-ch-soft-stage' },
        { id: 'wall', label: 'Стена', dotId: 'dot-ch-soft-wall' },
      ].forEach((grp) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = grp.dotId ? 'fixture-chip fixture-chip-dot' : 'fixture-chip';
        btn.setAttribute('data-ch-softbox-target', grp.id);
        if (grp.dotId) {
          const dot = document.createElement('span');
          dot.className = 'tab-dot';
          dot.id = grp.dotId;
          dot.setAttribute('aria-hidden', 'true');
          btn.appendChild(dot);
          const lbl = document.createElement('span');
          lbl.textContent = grp.label;
          btn.appendChild(lbl);
          if (grp.id === 'stage') dotChSoftStage = dot;
          if (grp.id === 'wall') dotChSoftWall = dot;
        } else {
          btn.textContent = grp.label;
        }
        btn.addEventListener('click', () => {
          chamberState.softboxTarget = grp.id;
          syncChamberUI();
        });
        chSoftboxGroupSelector.appendChild(btn);
      });
    }

    if (chCrossColorPresetsGrid) {
      chCrossColorPresetsGrid.innerHTML = '';
      (activeHallDef.crossColorPresets || []).forEach((preset) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-btn';
        btn.setAttribute('data-ch-cross-color', preset.id);
        btn.innerHTML =
          `<span class="swatch-dot" style="background:${rgbToCssHex(preset.r, preset.g, preset.b)}"></span>` +
          `<span>${preset.label}</span>`;
        btn.addEventListener('click', () => {
          setChamberCross({ r: preset.r, g: preset.g, b: preset.b });
        });
        chCrossColorPresetsGrid.appendChild(btn);
      });
    }

    if (chLedPresetsGrid) {
      chLedPresetsGrid.innerHTML = '';
      (activeHallDef.ledPresets || []).forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.setAttribute('data-ch-led-preset', p.id);
        btn.textContent = p.label;
        btn.addEventListener('click', () => setChamberLedPreset(p.id));
        chLedPresetsGrid.appendChild(btn);
      });
    }

    if (chLedChasesGrid) {
      chLedChasesGrid.innerHTML = '';
      (activeHallDef.ledChases || []).forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip chip-anim';
        btn.setAttribute('data-ch-led-chase', ch.id);
        btn.textContent = ch.label;
        btn.addEventListener('click', () => setChamberLedChase(ch.id));
        chLedChasesGrid.appendChild(btn);
      });
    }

    if (chLedSelector) {
      chLedSelector.innerHTML = '';
      [
        { tgt: 'all', label: 'Все' },
        { tgt: 0, label: 'ВЛ' },
        { tgt: 1, label: 'ВП' },
        { tgt: 2, label: 'НЛ' },
        { tgt: 3, label: 'НП' },
      ].forEach(({ tgt, label }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fixture-chip';
        btn.setAttribute('data-ch-led-target', String(tgt));
        btn.textContent = label;
        btn.addEventListener('click', () => {
          chamberState.ledTarget = tgt;
          syncChamberUI();
        });
        chLedSelector.appendChild(btn);
      });
    }

    syncChamberUI();
  }

  function syncChamberUI() {
    if (!activeHallDef?.hasChamberConsole) return;

    const houseDim = chamberState.house?.dimmer ?? 1.0;
    const houseOn = houseDim > 0.002;
    const stageSb = chamberState.softboxes.stage;
    const wallSb = chamberState.softboxes.wall;
    const sbStageOn = (stageSb.dimmer ?? 0) > 0.002;
    const sbWallOn = (wallSb.dimmer ?? 0) > 0.002;
    const sbOn = sbStageOn || sbWallOn;
    const cr = chamberState.cross;
    const crossOn = (cr.dimmer ?? 0) > 0.002 && (cr.r ?? 0) + (cr.g ?? 0) + (cr.b ?? 0) > 0.003;
    const ledOn =
      Boolean(chamberState.activeChase) ||
      chamberState.leds.some(
        (ch) =>
          (ch.dimmer ?? 0) > 0.002 &&
          (ch.r ?? 0) + (ch.g ?? 0) + (ch.b ?? 0) + (ch.w ?? 0) > 0.002
      );

    if (dotChHouse) dotChHouse.classList.toggle('is-on', houseOn);
    if (dotChSoftbox) dotChSoftbox.classList.toggle('is-on', sbOn);
    if (dotChSoftStage) dotChSoftStage.classList.toggle('is-on', sbStageOn);
    if (dotChSoftWall) dotChSoftWall.classList.toggle('is-on', sbWallOn);
    if (dotChCross) dotChCross.classList.toggle('is-on', crossOn);
    if (dotChLed) dotChLed.classList.toggle('is-on', ledOn);

    // Duty light (house)
    const hVal = Math.round(houseDim * 100);
    if (sliderChHouseDim) sliderChHouseDim.value = String(hVal);
    if (valChHouseDim) valChHouseDim.textContent = `${hVal}%`;
    chHouseDimBtns.forEach((btn) => {
      const target = parseFloat(btn.getAttribute('data-ch-house-dim') || '0');
      btn.classList.toggle('active', Math.abs(houseDim - target) < 0.02);
    });

    // Bi-color softboxes
    const sbTgt = chamberState.softboxTarget || 'all';
    chSoftboxGroupSelector?.querySelectorAll('[data-ch-softbox-target]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ch-softbox-target') === sbTgt);
    });
    const sbGroups = sbTgt === 'all' ? [stageSb, wallSb] : [chamberState.softboxes[sbTgt] || stageSb];
    const sbDispDim =
      sbTgt === 'all' ? ((stageSb.dimmer ?? 0) + (wallSb.dimmer ?? 0)) / 2 : (sbGroups[0].dimmer ?? 0);
    const sbDispCct =
      sbTgt === 'all'
        ? Math.round(((stageSb.cct ?? 4500) + (wallSb.cct ?? 4500)) / 200) * 100
        : Math.round(sbGroups[0].cct ?? 4500);
    const sbDimPct = Math.round(sbDispDim * 100);
    if (sliderChSoftboxDim) sliderChSoftboxDim.value = String(sbDimPct);
    if (valChSoftboxDim) valChSoftboxDim.textContent = `${sbDimPct}%`;
    if (sliderChSoftboxCct) sliderChSoftboxCct.value = String(sbDispCct);
    if (valChSoftboxCct) valChSoftboxCct.textContent = `${sbDispCct}K`;
    chSoftboxDimBtns.forEach((btn) => {
      const target = parseFloat(btn.getAttribute('data-ch-softbox-dim') || '0');
      btn.classList.toggle('active', sbGroups.every((g) => Math.abs((g.dimmer ?? 0) - target) < 0.02));
    });
    chSoftboxCctBtns.forEach((btn) => {
      const target = parseFloat(btn.getAttribute('data-ch-softbox-cct') || '4500');
      btn.classList.toggle('active', sbGroups.every((g) => Math.abs((g.cct ?? 4500) - target) < 60));
    });

    // Cross RGB backlight
    const cDimPct = Math.round((cr.dimmer ?? 0) * 100);
    const cR = Math.round((cr.r ?? 1) * 255);
    const cG = Math.round((cr.g ?? 0.945) * 255);
    const cB = Math.round((cr.b ?? 0.863) * 255);
    if (sliderChCrossDim) sliderChCrossDim.value = String(cDimPct);
    if (valChCrossDim) valChCrossDim.textContent = `${cDimPct}%`;
    if (sliderChCrossR) sliderChCrossR.value = String(cR);
    if (valChCrossR) valChCrossR.textContent = String(cR);
    if (sliderChCrossG) sliderChCrossG.value = String(cG);
    if (valChCrossG) valChCrossG.textContent = String(cG);
    if (sliderChCrossB) sliderChCrossB.value = String(cB);
    if (valChCrossB) valChCrossB.textContent = String(cB);
    chCrossDimBtns.forEach((btn) => {
      const target = parseFloat(btn.getAttribute('data-ch-cross-dim') || '0');
      btn.classList.toggle('active', Math.abs((cr.dimmer ?? 0) - target) < 0.02);
    });
    chCrossColorPresetsGrid?.querySelectorAll('[data-ch-cross-color]').forEach((btn) => {
      const id = btn.getAttribute('data-ch-cross-color');
      const p = (activeHallDef.crossColorPresets || []).find((x) => x.id === id);
      const match =
        p &&
        Math.abs(p.r - cr.r) < 0.015 &&
        Math.abs(p.g - cr.g) < 0.015 &&
        Math.abs(p.b - cr.b) < 0.015;
      btn.classList.toggle('active', Boolean(match));
    });

    // 4 Free Color RGBW LEDs
    chLedPresetsGrid?.querySelectorAll('[data-ch-led-preset]').forEach((b) => {
      b.classList.toggle(
        'active',
        !chamberState.activeChase && b.getAttribute('data-ch-led-preset') === chamberState.ledPreset
      );
    });
    chLedChasesGrid?.querySelectorAll('[data-ch-led-chase]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ch-led-chase') === chamberState.activeChase);
    });
    chLedSelector?.querySelectorAll('[data-ch-led-target]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-ch-led-target') === String(chamberState.ledTarget));
    });
    const lIdx = chamberState.ledTarget === 'all' ? 0 : chamberState.ledTarget;
    const lCh = chamberState.leds[lIdx] || { dimmer: 0, r: 0, g: 0, b: 0, w: 1 };
    const lDim = Math.round((lCh.dimmer ?? 0) * 100);
    const lR = Math.round((lCh.r ?? 0) * 255);
    const lG = Math.round((lCh.g ?? 0) * 255);
    const lB = Math.round((lCh.b ?? 0) * 255);
    const lW = Math.round((lCh.w ?? 0) * 255);
    if (sliderChLedDim) sliderChLedDim.value = String(lDim);
    if (valChLedDim) valChLedDim.textContent = `${lDim}%`;
    if (sliderChLedR) sliderChLedR.value = String(lR);
    if (valChLedR) valChLedR.textContent = String(lR);
    if (sliderChLedG) sliderChLedG.value = String(lG);
    if (valChLedG) valChLedG.textContent = String(lG);
    if (sliderChLedB) sliderChLedB.value = String(lB);
    if (valChLedB) valChLedB.textContent = String(lB);
    if (sliderChLedW) sliderChLedW.value = String(lW);
    if (valChLedW) valChLedW.textContent = String(lW);
    boothController?.syncLighting();
  }

  function applySceneState({ rebuildShadows = true } = {}) {
    if (!activeHallDef || !activeHall) return;
    const hasVideo = Boolean(screenEnabled && screenVideoId && activeHallDef.hasLedScreen);
    const out = activeHallDef.hasDmxConsole
      ? activeHall.applyState({
          timeOfDay: currentTimeOfDay,
          blindsClosed,
          screenEnabled: Boolean(screenEnabled && activeHallDef.hasLedScreen),
          screenHasVideo: hasVideo,
          dmxState,
        })
      : activeHallDef.hasChamberConsole
        ? activeHall.applyState({
            chamberState,
            screenEnabled: Boolean(screenEnabled && activeHallDef.hasLedScreen),
            screenHasVideo: hasVideo,
            freeshowActive: Boolean(freeshowActive && !hasVideo),
          })
        : activeHall.applyState({
            stageDimmer: simpleLightState.stageDimmer,
            houseDimmer: simpleLightState.houseDimmer,
          });

    if (out) {
      renderer.toneMappingExposure = out.exposure;
      scene.environmentIntensity = out.envIntensity;
      if (activeHallDef.hasHdri) {
        activeHdriKey = out.hdriKey || 'day';
        activeHdriRotationY = out.hdriRotationY ?? 0;
        activeBackgroundIntensity = out.backgroundIntensity ?? 1.0;
      }
      applyEnvironmentForCurrentHall();
    }

    if (dmxState.activeChase && activeHall.applyChase && activeHallDef.hasDmxConsole) {
      const timeSec = dmxState.chaseFrozen
        ? dmxState.chaseFrozenSec
        : (performance.now() - dmxState.chaseStartTime) / 1000;
      activeHall.applyChase(dmxState.activeChase, timeSec);
    } else if (
      chamberState.activeChase &&
      activeHall.applyChase &&
      activeHallDef.hasChamberConsole
    ) {
      const timeSec = chamberState.chaseFrozen
        ? chamberState.chaseFrozenSec
        : (performance.now() - chamberState.chaseStartTime) / 1000;
      activeHall.applyChase(chamberState.activeChase, timeSec);
    }

    ensureCss3dScreen();
    syncScreenControlsUI();
    if (rebuildShadows) {
      renderer.shadowMap.needsUpdate = true;
    }
    requestRender(3);
  }

  // Strictly independent per-block lighting mutators (zero cross-coupling!)
  function setFrontPreset(presetId) {
    const p = (activeHallDef?.frontPresets || []).find((x) => x.id === presetId);
    if (!p) return;
    dmxState.frontPreset = p.id;
    dmxState.frontPars = [...p.values];
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setFrontPar(target, dimmer) {
    const lvl = THREE.MathUtils.clamp(dimmer, 0, 1);
    dmxState.frontPreset = null;
    if (target === 'all') {
      dmxState.frontPars = [lvl, lvl, lvl, lvl];
    } else {
      const idx = Math.max(0, Math.min(3, Number(target)));
      dmxState.frontPars[idx] = lvl;
    }
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setBackPreset(presetId) {
    const p = (activeHallDef?.backPresets || []).find((x) => x.id === presetId);
    if (!p) return;
    dmxState.backPreset = p.id;
    dmxState.activeChase = null;
    dmxState.chaseFrozen = false;
    dmxState.backLeds = p.leds.map((ch) => ({ ...ch }));
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setBackChase(chaseId, frozen = false, fixedTimeSec = null) {
    if (!chaseId) {
      dmxState.activeChase = null;
      dmxState.chaseFrozen = false;
      syncDmxUI();
      applySceneState({ rebuildShadows: false });
      return;
    }
    if (dmxState.activeChase === chaseId && !frozen && fixedTimeSec === null) {
      dmxState.activeChase = null;
      dmxState.chaseFrozen = false;
      syncDmxUI();
      applySceneState({ rebuildShadows: false });
      return;
    }
    dmxState.backPreset = null;
    dmxState.activeChase = chaseId;
    dmxState.chaseFrozen = Boolean(frozen);
    dmxState.chaseFrozenSec = fixedTimeSec !== null ? fixedTimeSec : 0;
    dmxState.chaseStartTime =
      fixedTimeSec !== null ? performance.now() - fixedTimeSec * 1000 : performance.now();
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setBackLed(target, patch) {
    dmxState.backPreset = null;
    dmxState.activeChase = null;
    dmxState.chaseFrozen = false;
    const applyPatch = (ch) => {
      if (patch.dimmer !== undefined) ch.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
      if (patch.r !== undefined) ch.r = THREE.MathUtils.clamp(patch.r, 0, 1);
      if (patch.g !== undefined) ch.g = THREE.MathUtils.clamp(patch.g, 0, 1);
      if (patch.b !== undefined) ch.b = THREE.MathUtils.clamp(patch.b, 0, 1);
      if (patch.w !== undefined) ch.w = THREE.MathUtils.clamp(patch.w, 0, 1);
    };
    if (target === 'all') {
      dmxState.backLeds.forEach(applyPatch);
    } else {
      const idx = Math.max(0, Math.min(5, Number(target)));
      applyPatch(dmxState.backLeds[idx]);
    }
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setHouseLight(patch, explicitTarget = null) {
    const tgt = explicitTarget || dmxState.houseTarget || 'all';
    const applyPatch = (ch) => {
      if (patch.dimmer !== undefined) ch.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
      if (patch.r !== undefined) ch.r = THREE.MathUtils.clamp(patch.r, 0, 1);
      if (patch.g !== undefined) ch.g = THREE.MathUtils.clamp(patch.g, 0, 1);
      if (patch.b !== undefined) ch.b = THREE.MathUtils.clamp(patch.b, 0, 1);
    };
    if (tgt === 'all') {
      applyPatch(dmxState.house.aud);
      applyPatch(dmxState.house.stage);
    } else if (tgt === 'aud' || tgt === 'stage') {
      applyPatch(dmxState.house[tgt]);
    }
    syncDmxUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberHouse(patch) {
    if (patch.dimmer !== undefined) {
      chamberState.house.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
    }
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberSoftbox(patch, explicitTarget = null) {
    const tgt = explicitTarget || chamberState.softboxTarget || 'all';
    const applyPatch = (grp) => {
      if (patch.dimmer !== undefined) grp.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
      if (patch.cct !== undefined) grp.cct = THREE.MathUtils.clamp(patch.cct, 2700, 6500);
    };
    if (tgt === 'all') {
      applyPatch(chamberState.softboxes.stage);
      applyPatch(chamberState.softboxes.wall);
    } else if (tgt === 'stage' || tgt === 'wall') {
      applyPatch(chamberState.softboxes[tgt]);
    }
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberCross(patch) {
    if (patch.dimmer !== undefined) {
      chamberState.cross.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
    }
    if (patch.r !== undefined) chamberState.cross.r = THREE.MathUtils.clamp(patch.r, 0, 1);
    if (patch.g !== undefined) chamberState.cross.g = THREE.MathUtils.clamp(patch.g, 0, 1);
    if (patch.b !== undefined) chamberState.cross.b = THREE.MathUtils.clamp(patch.b, 0, 1);
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberLedPreset(presetId) {
    const p = (activeHallDef?.ledPresets || []).find((x) => x.id === presetId);
    if (!p) return;
    chamberState.ledPreset = p.id;
    chamberState.activeChase = null;
    chamberState.chaseFrozen = false;
    chamberState.leds = p.leds.map((ch) => ({ ...ch }));
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberLedChase(chaseId, frozen = false, fixedTimeSec = null) {
    if (!chaseId) {
      chamberState.activeChase = null;
      chamberState.chaseFrozen = false;
      syncChamberUI();
      applySceneState({ rebuildShadows: false });
      return;
    }
    if (chamberState.activeChase === chaseId && !frozen && fixedTimeSec === null) {
      chamberState.activeChase = null;
      chamberState.chaseFrozen = false;
      syncChamberUI();
      applySceneState({ rebuildShadows: false });
      return;
    }
    chamberState.ledPreset = null;
    chamberState.activeChase = chaseId;
    chamberState.chaseFrozen = Boolean(frozen);
    chamberState.chaseFrozenSec = fixedTimeSec !== null ? fixedTimeSec : 0;
    chamberState.chaseStartTime =
      fixedTimeSec !== null ? performance.now() - fixedTimeSec * 1000 : performance.now();
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setChamberLed(target, patch) {
    chamberState.ledPreset = null;
    chamberState.activeChase = null;
    chamberState.chaseFrozen = false;
    const applyPatch = (ch) => {
      if (patch.dimmer !== undefined) ch.dimmer = THREE.MathUtils.clamp(patch.dimmer, 0, 1);
      if (patch.r !== undefined) ch.r = THREE.MathUtils.clamp(patch.r, 0, 1);
      if (patch.g !== undefined) ch.g = THREE.MathUtils.clamp(patch.g, 0, 1);
      if (patch.b !== undefined) ch.b = THREE.MathUtils.clamp(patch.b, 0, 1);
      if (patch.w !== undefined) ch.w = THREE.MathUtils.clamp(patch.w, 0, 1);
    };
    if (target === 'all') {
      chamberState.leds.forEach(applyPatch);
    } else {
      const idx = Math.max(0, Math.min(3, Number(target)));
      applyPatch(chamberState.leds[idx]);
    }
    syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function setSimpleLight(patch) {
    if (patch.stageDimmer !== undefined) {
      const v = THREE.MathUtils.clamp(patch.stageDimmer, 0, 1);
      simpleLightState.stageDimmer = v;
      chamberState.softboxes.stage.dimmer = v;
      chamberState.softboxes.wall.dimmer = v;
    }
    if (patch.houseDimmer !== undefined) {
      const v = THREE.MathUtils.clamp(patch.houseDimmer, 0, 1);
      simpleLightState.houseDimmer = v;
      chamberState.house.dimmer = v;
    }
    if (activeHallDef?.hasChamberConsole) syncChamberUI();
    applySceneState({ rebuildShadows: false });
  }

  function updatePresetActiveButtons() {
    if (!presetGrid) return;
    presetGrid.querySelectorAll('[data-camera]').forEach((b) => {
      const isActive = !reel.active && b.getAttribute('data-camera') === currentPresetKey;
      b.classList.toggle('active', isActive);
    });
    if (btnAnimation) {
      btnAnimation.classList.toggle('active', reel.active);
      btnAnimation.setAttribute('aria-pressed', String(reel.active));
    }
  }

  function layoutAnimProgressRing() {
    if (!activeAnimBtn || !activeAnimSvg || !activeAnimTrackRect || !activeAnimBarRect) return;
    const w = activeAnimBtn.offsetWidth > 0 ? activeAnimBtn.offsetWidth + 2 : 124;
    const h = activeAnimBtn.offsetHeight > 0 ? activeAnimBtn.offsetHeight + 2 : 30;
    const rw = Math.max(4, w - 2.5);
    const rh = Math.max(4, h - 2.5);
    activeAnimSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    [activeAnimTrackRect, activeAnimBarRect].forEach((r) => {
      r.setAttribute('x', '1.25');
      r.setAttribute('y', '1.25');
      r.setAttribute('width', String(rw));
      r.setAttribute('height', String(rh));
      r.setAttribute('rx', '8.5');
      r.setAttribute('ry', '8.5');
    });
  }

  function clearAnimCameraProgress() {
    if (activeAnimBtn) {
      activeAnimBtn.classList.remove('is-anim-live');
      delete activeAnimBtn.dataset.animProgress;
      activeAnimBtn.removeAttribute('title');
    }
    if (activeAnimSvg) {
      activeAnimSvg.remove();
    }
    activeAnimCameraKey = null;
    activeAnimBtn = null;
    activeAnimSvg = null;
    activeAnimTrackRect = null;
    activeAnimBarRect = null;
    animProgressValue = 0;
  }

  function syncAnimCameraProgress(cameraKey, progress01, label = '') {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(progress01) ? progress01 : 0));

    if (!cameraKey || !presetGrid) {
      clearAnimCameraProgress();
      return;
    }

    if (cameraKey !== activeAnimCameraKey) {
      clearAnimCameraProgress();
      const targetBtn = presetGrid.querySelector(`[data-camera="${cameraKey}"]`);
      if (!targetBtn) return;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'chip-progress-ring');
      svg.setAttribute('aria-hidden', 'true');

      const gradId = `anim-grad-${++animGradCounter}`;
      const defs = document.createElementNS(svgNS, 'defs');
      const grad = document.createElementNS(svgNS, 'linearGradient');
      grad.setAttribute('id', gradId);
      grad.setAttribute('x1', '0%');
      grad.setAttribute('y1', '0%');
      grad.setAttribute('x2', '100%');
      grad.setAttribute('y2', '100%');
      [
        ['0%', '#ff4d42'],
        ['55%', '#ff9944'],
        ['100%', '#ffd166'],
      ].forEach(([offset, color]) => {
        const stop = document.createElementNS(svgNS, 'stop');
        stop.setAttribute('offset', offset);
        stop.setAttribute('stop-color', color);
        grad.appendChild(stop);
      });
      defs.appendChild(grad);
      svg.appendChild(defs);

      const trackRect = document.createElementNS(svgNS, 'rect');
      trackRect.setAttribute('class', 'chip-progress-track');
      svg.appendChild(trackRect);

      const barRect = document.createElementNS(svgNS, 'rect');
      barRect.setAttribute('class', 'chip-progress-bar');
      barRect.setAttribute('pathLength', '100');
      barRect.setAttribute('stroke-dasharray', '100');
      barRect.setAttribute('stroke', `url(#${gradId})`);
      svg.appendChild(barRect);

      targetBtn.classList.add('is-anim-live');
      if (label) targetBtn.setAttribute('title', label);
      targetBtn.appendChild(svg);

      activeAnimCameraKey = cameraKey;
      activeAnimBtn = targetBtn;
      activeAnimSvg = svg;
      activeAnimTrackRect = trackRect;
      activeAnimBarRect = barRect;
      layoutAnimProgressRing();
    }

    animProgressValue = clamped;
    if (activeAnimBarRect && activeAnimBtn) {
      activeAnimBarRect.style.strokeDashoffset = (100 - clamped * 100).toFixed(2);
      activeAnimBtn.dataset.animProgress = clamped.toFixed(3);
    }
  }

  function stopReel({ clearVeil = true } = {}) {
    if (!reel.active) return;
    reel.active = false;
    reel.frozen = false;
    reel.fadeStartTime = -1;
    if (clearVeil) setVeilOpacity(0);
    clearAnimCameraProgress();
    updatePresetActiveButtons();
    syncViewportModeUI();
  }

  function applyReelFrame(now) {
    const shots = activeHallDef?.animationShots;
    if (!shots || shots.length === 0) {
      stopReel();
      return;
    }

    let shot = shots[reel.shotIndex % shots.length];
    const durMs = Math.max(1000, (shot.duration || 6) * 1000);
    let elapsed = now - reel.shotStartTime;

    if (elapsed >= durMs) {
      reel.shotIndex = (reel.shotIndex + 1) % shots.length;
      reel.shotStartTime = now;
      reel.fadeStartTime = now;
      shot = shots[reel.shotIndex];
      elapsed = 0;
    }

    const activeDurMs = Math.max(1000, (shot.duration || 6) * 1000);
    const rawT = Math.min(1, Math.max(0, elapsed / activeDurMs));
    const k = shot.type === 'static' ? 0 : easeInOutSine(rawT);

    syncAnimCameraProgress(shot.cameraKey, rawT, shot.label);

    tmpV1.set(shot.fromPos[0], shot.fromPos[1], shot.fromPos[2]);
    tmpV2.set(shot.toPos[0], shot.toPos[1], shot.toPos[2]);
    camera.position.lerpVectors(tmpV1, tmpV2, k);
    if (shot.arcOffset) {
      const arc = Math.sin(Math.PI * rawT);
      camera.position.x += shot.arcOffset[0] * arc;
      camera.position.y += shot.arcOffset[1] * arc;
      camera.position.z += shot.arcOffset[2] * arc;
    }

    tmpV1.set(shot.fromTarget[0], shot.fromTarget[1], shot.fromTarget[2]);
    tmpV2.set(shot.toTarget[0], shot.toTarget[1], shot.toTarget[2]);
    controls.target.lerpVectors(tmpV1, tmpV2, k);

    const nextFov = shot.fromFov + (shot.toFov - shot.fromFov) * k;
    if (Math.abs(nextFov - camera.fov) > 1e-4) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }

    let veilOpacity = 0;
    if (reel.fadeStartTime >= 0) {
      const fadeT = (now - reel.fadeStartTime) / CUT_FADE_MS;
      if (fadeT < 1) {
        veilOpacity = Math.max(veilOpacity, (1 - easeOutCubic(Math.max(0, fadeT))) * 0.85);
      } else {
        reel.fadeStartTime = -1;
      }
    }
    const timeRemaining = activeDurMs - elapsed;
    if (timeRemaining < 180) {
      const outT = 1 - Math.max(0, timeRemaining) / 180;
      veilOpacity = Math.max(veilOpacity, outT * 0.85);
    }
    setVeilOpacity(veilOpacity);
  }

  function startReel(shotIndex = 0, progress = null, freeze = false) {
    const shots = activeHallDef?.animationShots;
    if (!shots || shots.length === 0) return;
    anim = null;
    activeRigAction = null;
    isRigDragging = false;
    reel.active = true;
    reel.frozen = Boolean(freeze);
    reel.shotIndex = ((shotIndex % shots.length) + shots.length) % shots.length;
    const now = performance.now();
    if (progress !== null && Number.isFinite(progress)) {
      const shot = shots[reel.shotIndex];
      const clamped = Math.min(0.95, Math.max(0, progress));
      reel.shotStartTime = now - clamped * shot.duration * 1000;
      reel.fadeStartTime = -1;
      applyReelFrame(now);
      setVeilOpacity(0);
    } else {
      reel.shotStartTime = now;
      reel.fadeStartTime = now;
      applyReelFrame(now);
    }
    updatePresetActiveButtons();
    syncViewportModeUI();
    requestRender(4);
  }

  function snapToPreset(presetKey) {
    if (!activeHallDef) return;
    const key = activeHallDef.cameraPresets[presetKey] ? presetKey : activeHallDef.defaultPreset;
    const preset = activeHallDef.cameraPresets[key];
    if (!preset) return;
    anim = null;
    activeRigAction = null;
    isRigDragging = false;
    currentPresetKey = key;
    viewportMode = preset.orbit ? 'orbit' : 'camera';

    camera.position.copy(preset.pos);
    controls.target.copy(preset.target);
    camera.fov = preset.fov ?? 33;
    camera.updateProjectionMatrix();

    if (viewportMode === 'camera') {
      syncYawPitchFromLook(camera.position, preset.target);
      applyCameraOrientationFromRig();
    } else {
      controls.update();
    }

    applyVisibilityAndShadows();
    syncCss3dScreenVisibility();
    updatePresetActiveButtons();
    syncViewportModeUI();
    requestRender(3);
  }

  function flyToPreset(presetKey) {
    if (!activeHallDef) return;
    const preset = activeHallDef.cameraPresets[presetKey];
    if (!preset) return;
    stopReel();
    activeRigAction = null;
    isRigDragging = false;
    currentPresetKey = presetKey;
    viewportMode = preset.orbit ? 'orbit' : 'camera';
    updatePresetActiveButtons();
    syncViewportModeUI();

    anim = {
      startTime: performance.now(),
      duration: 750,
      fromPos: camera.position.clone(),
      toPos: preset.pos.clone(),
      fromTarget: controls.target.clone(),
      toTarget: preset.target.clone(),
      fromFov: camera.fov,
      toFov: preset.fov ?? 33,
    };
    requestRender(4);
  }

  function renderHallMenu() {
    if (hallCountLabelEl) {
      hallCountLabelEl.textContent = `Залы · ${HALLS.length}`;
    }
    if (hallMenuCountEl) {
      hallMenuCountEl.textContent = String(HALLS.length);
    }
    if (!hallMenuList) return;
    hallMenuList.innerHTML = '';

    for (const hallDef of HALLS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hall-option';
      btn.setAttribute('role', 'menuitemradio');
      btn.setAttribute('data-hall-id', hallDef.id);
      btn.innerHTML = `
        <span class="hall-option-icon">${getHallIconSvg(hallDef.iconType)}</span>
        <span class="hall-option-body">
          <span class="hall-option-title-row">
            <span class="hall-option-badge">${hallDef.badge}</span>
            <span class="hall-option-name">${hallDef.name}</span>
          </span>
          <span class="hall-option-meta">${hallDef.meta}</span>
        </span>
        <span class="hall-option-check" aria-hidden="true">✓</span>
      `;
      btn.addEventListener('click', () => {
        setMenuOpen(false);
        if (!activeHallDef || activeHallDef.id !== hallDef.id) {
          loadHall(hallDef.id, { updateUrl: true });
        }
      });
      hallMenuList.appendChild(btn);
    }
  }

  function renderPresetButtons(activeKey) {
    if (!presetGrid || !activeHallDef) return;
    clearAnimCameraProgress();
    presetGrid.innerHTML = '';
    btnAnimation = null;

    Object.entries(activeHallDef.cameraPresets).forEach(([key, preset]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const baseCls = preset.isBooth ? 'chip chip-booth' : 'chip';
      btn.className = !reel.active && key === activeKey ? `${baseCls} active` : baseCls;
      btn.setAttribute('data-camera', key);
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        flyToPreset(key);
      });
      presetGrid.appendChild(btn);
    });

    if (activeHallDef.animationShots?.length) {
      const animBtn = document.createElement('button');
      animBtn.type = 'button';
      animBtn.id = 'btn-animation';
      animBtn.className = reel.active ? 'chip chip-anim chip-full active' : 'chip chip-anim chip-full';
      animBtn.setAttribute('aria-pressed', String(reel.active));
      animBtn.textContent = 'Анимация';
      animBtn.addEventListener('click', () => {
        if (reel.active) {
          stopReel();
          if (viewportMode === 'camera') {
            snapToPreset(currentPresetKey);
          } else {
            requestRender(2);
          }
        } else {
          startReel(0);
        }
      });
      presetGrid.appendChild(animBtn);
      btnAnimation = animBtn;
    }
  }

  function loadHall(
    hallId,
    { camKey = null, lightKey = null, envKey = null, blindsKey = null, updateUrl = false } = {}
  ) {
    const nextDef = getHallById(hallId);
    anim = null;
    activeRigAction = null;
    isRigDragging = false;
    stopReel();
    clearAnimCameraProgress();
    destroyCss3dScreen();
    boothController?.resetForHallSwitch();
    hideBoothHover();
    freeshowActive = false;

    if (activeHall) {
      activeHall.dispose();
      activeHall = null;
    }

    activeHallDef = nextDef;
    activeHall = activeHallDef.build(scene);
    scene.add(activeHall.root);

    controls.minDistance = activeHallDef.controls?.minDistance ?? 0.8;
    controls.maxDistance = activeHallDef.controls?.maxDistance ?? 32;

    if (hallTitleEl) hallTitleEl.textContent = activeHallDef.name;
    if (hallSubtitleEl) hallSubtitleEl.textContent = activeHallDef.subtitle;
    document.title = `${activeHallDef.name} — 3D-макет`;

    if (hallMenuList) {
      hallMenuList.querySelectorAll('[data-hall-id]').forEach((el) => {
        const isActive = el.getAttribute('data-hall-id') === activeHallDef.id;
        el.classList.toggle('active', isActive);
        el.setAttribute('aria-checked', String(isActive));
      });
    }

    if (sectionWindows) {
      sectionWindows.classList.toggle('is-hidden', !activeHallDef.hasWindows);
    }
    if (sectionLedScreen) {
      sectionLedScreen.classList.toggle('is-hidden', !activeHallDef.hasLedScreen);
    }
    if (screenSectionLabel) {
      screenSectionLabel.textContent = activeHallDef.screenLabel || 'LED-экран';
    }

    screenEnabled = false;
    freeshowActive = false;
    screenVideoId = null;
    screenStartSeconds = 0;
    screenIsPlaying = true;
    screenIsMuted = true;
    if (ledUrlInput) ledUrlInput.value = '';
    setUrlStatus('');

    dmxState = createDefaultDmxState(activeHallDef);
    chamberState = createDefaultChamberState(activeHallDef);
    simpleLightState = createDefaultSimpleLightState();

    // Backward-compatible one-time URL ?light= seed mapped to independent block dimmers
    if (lightKey === 'house') {
      dmxState.house.aud.dimmer = 1.0;
      dmxState.house.stage.dimmer = 1.0;
      chamberState.house.dimmer = 1.0;
      simpleLightState = { stageDimmer: 0.0, houseDimmer: 1.0 };
    } else if (lightKey === 'stage') {
      const whiteBack =
        (activeHallDef.backPresets || []).find((p) => p.id === 'white') ||
        activeHallDef.backPresets?.[0];
      dmxState.frontPars = [0.85, 0.85, 0.85, 0.85];
      dmxState.frontPreset = null;
      dmxState.backPreset = whiteBack?.id || 'white';
      if (whiteBack) dmxState.backLeds = whiteBack.leds.map((ch) => ({ ...ch }));
      dmxState.house.aud.dimmer = 0.0;
      dmxState.house.stage.dimmer = 0.0;
      chamberState.house.dimmer = 0.0;
      chamberState.softboxes.stage.dimmer = 1.0;
      chamberState.softboxes.wall.dimmer = 1.0;
      chamberState.cross.dimmer = 1.0;
      simpleLightState = { stageDimmer: 1.0, houseDimmer: 0.0 };
    } else if (lightKey === 'both') {
      const whiteBack =
        (activeHallDef.backPresets || []).find((p) => p.id === 'white') ||
        activeHallDef.backPresets?.[0];
      dmxState.frontPars = [0.85, 0.85, 0.85, 0.85];
      dmxState.frontPreset = null;
      dmxState.backPreset = whiteBack?.id || 'white';
      if (whiteBack) dmxState.backLeds = whiteBack.leds.map((ch) => ({ ...ch }));
      dmxState.house.aud.dimmer = 0.85;
      dmxState.house.stage.dimmer = 0.85;
      chamberState.house.dimmer = 0.85;
      chamberState.softboxes.stage.dimmer = 1.0;
      chamberState.softboxes.wall.dimmer = 1.0;
      chamberState.cross.dimmer = 1.0;
      simpleLightState = { stageDimmer: 1.0, houseDimmer: 0.85 };
    }

    renderDmxControlsForHall();
    if (activeHallDef.hasDmxConsole) {
      setDmxTab(lightKey === 'stage' ? 'front' : 'house');
    } else if (activeHallDef.hasChamberConsole) {
      setChamberTab(lightKey === 'stage' ? 'softbox' : 'house');
    }

    const chosenCam =
      camKey && activeHallDef.cameraPresets[camKey] ? camKey : activeHallDef.defaultPreset;
    currentPresetKey = chosenCam;
    if (envKey === 'day_blackout') {
      currentTimeOfDay = 'day';
      blindsClosed = true;
    } else if (envKey === 'night_blackout') {
      currentTimeOfDay = 'night';
      blindsClosed = true;
    } else if (envKey === 'night') {
      currentTimeOfDay = 'night';
      blindsClosed = false;
    } else {
      currentTimeOfDay = 'day';
      blindsClosed = false;
    }
    if (blindsKey !== null && blindsKey !== undefined) {
      const norm = String(blindsKey).toLowerCase();
      if (['1', 'true', 'closed', 'down'].includes(norm)) blindsClosed = true;
      else if (['0', 'false', 'open', 'up'].includes(norm)) blindsClosed = false;
    }

    activeHdriKey = currentTimeOfDay === 'night' ? 'night' : 'day';
    if (activeHallDef.hasHdri) {
      ensureHdriLoaded('day');
      ensureHdriLoaded('night');
    }

    renderPresetButtons(chosenCam);
    syncEnvModeButtons();
    applySceneState({ rebuildShadows: true });
    snapToPreset(chosenCam);

    if (updateUrl) {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('hall', activeHallDef.id);
      nextUrl.searchParams.delete('cam');
      window.history.replaceState({}, '', nextUrl.toString());
    }
  }

  // Expose debug/verification helpers
  window.__HALL_STATS__ = () => ({
    hallId: activeHallDef ? activeHallDef.id : null,
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    programs: renderer.info.programs ? renderer.info.programs.length : 0,
    pixelRatio: renderer.getPixelRatio(),
    hasCss3dIframe: Boolean(css3dIframe),
    iframeSrc: css3dIframe ? css3dIframe.src : null,
    iframeVisible: Boolean(css3dScreenObj?.visible),
  });
  window.__LIST_HALLS__ = () =>
    HALLS.map((h) => ({ id: h.id, name: h.name, shortName: h.shortName }));
  window.__SWITCH_HALL__ = (id, opts = {}) => loadHall(id, { updateUrl: false, ...opts });
  window.__SELECT_PRESET__ = (key, instant = true) => {
    stopReel();
    if (instant) {
      snapToPreset(key);
    } else {
      flyToPreset(key);
    }
  };
  window.__SET_CAMERA__ = (pos, target, fov = 35) => {
    stopReel();
    anim = null;
    viewportMode = 'orbit';
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    controls.update();
    applyVisibilityAndShadows();
    syncCss3dScreenVisibility();
    syncViewportModeUI();
    requestRender(3);
  };
  window.__SET_ENV_MODE__ = (mode) => {
    if (mode === 'day') {
      currentTimeOfDay = 'day';
    } else if (mode === 'night') {
      currentTimeOfDay = 'night';
    } else if (mode === 'day_open') {
      currentTimeOfDay = 'day';
      blindsClosed = false;
    } else if (mode === 'day_blackout') {
      currentTimeOfDay = 'day';
      blindsClosed = true;
    } else if (mode === 'night_blackout') {
      currentTimeOfDay = 'night';
      blindsClosed = true;
    } else {
      return;
    }
    syncEnvModeButtons();
    applySceneState({ rebuildShadows: true });
  };
  window.__SET_BLINDS__ = (closed) => {
    blindsClosed = Boolean(closed);
    syncEnvModeButtons();
    applySceneState({ rebuildShadows: true });
  };
  window.__GET_ENV_STATE__ = () => ({ timeOfDay: currentTimeOfDay, blindsClosed });
  window.__SET_FRONT_PRESET__ = (presetId) => setFrontPreset(presetId);
  window.__SET_FRONT_PAR__ = (target, dimmer) => setFrontPar(target, dimmer);
  window.__SET_BACK_PRESET__ = (presetId) => setBackPreset(presetId);
  window.__SET_BACK_CHASE__ = (chaseId, frozen = false, timeSec = 0.8) =>
    setBackChase(chaseId, frozen, timeSec);
  window.__SET_BACK_LED__ = (target, patch) => setBackLed(target, patch);
  window.__SET_HOUSE_LIGHT__ = (patch, target = null) => setHouseLight(patch, target);
  window.__SET_SIMPLE_LIGHT__ = (patch) => setSimpleLight(patch);
  window.__SET_CHAMBER_HOUSE__ = (patch) => setChamberHouse(patch);
  window.__SET_CHAMBER_SOFTBOX__ = (patch, target = null) => setChamberSoftbox(patch, target);
  window.__SET_CHAMBER_CROSS__ = (patch) => setChamberCross(patch);
  window.__SET_CHAMBER_LED_PRESET__ = (presetId) => setChamberLedPreset(presetId);
  window.__SET_CHAMBER_LED_CHASE__ = (chaseId, frozen = false, timeSec = 0.8) =>
    setChamberLedChase(chaseId, frozen, timeSec);
  window.__SET_CHAMBER_LED__ = (target, patch) => setChamberLed(target, patch);
  window.__GET_CHAMBER_STATE__ = () => JSON.parse(JSON.stringify(chamberState));
  window.__GET_CUTAWAY_STATE__ = () =>
    activeHall?.getCutawayState ? activeHall.getCutawayState() : null;
  window.__GET_DMX_STATE__ = () =>
    activeHallDef?.hasDmxConsole
      ? JSON.parse(JSON.stringify(dmxState))
      : activeHallDef?.hasChamberConsole
        ? JSON.parse(JSON.stringify(chamberState))
        : { ...simpleLightState };
  window.__SET_SCREEN__ = (enabled, urlOrId = '') => {
    screenEnabled = Boolean(enabled);
    if (!screenEnabled) {
      screenVideoId = null;
      screenStartSeconds = 0;
      setUrlStatus('');
    } else if (urlOrId) {
      const parsed = parseYouTubeVideoId(urlOrId);
      if (parsed) {
        screenVideoId = parsed.videoId;
        screenStartSeconds = parsed.startSeconds;
        if (ledUrlInput) ledUrlInput.value = urlOrId;
        setUrlStatus(`Видео подключено: ${parsed.videoId}`, 'ok');
      } else {
        setUrlStatus('Некорректная ссылка YouTube', 'error');
      }
    }
    applySceneState({ rebuildShadows: true });
  };
  window.__SET_ANIMATION__ = (active, shotIndex = 0, progress = 0.5, freeze = false) => {
    if (!active) {
      stopReel();
      requestRender(2);
      return;
    }
    startReel(shotIndex, progress, freeze);
  };
  window.__RIG_STEP__ = (action, dt = 0.35) => performRigAction(action, dt);
  window.__GET_RIG_STATE__ = () => ({
    viewportMode,
    preset: currentPresetKey,
    pos: camera.position.toArray(),
    target: controls.target.toArray(),
    fov: camera.fov,
    yaw: camYaw,
    pitch: camPitch,
    maskVisible: aspectMaskOverlay ? !aspectMaskOverlay.classList.contains('is-hidden') : false,
    dockVisible: cameraRigDock ? !cameraRigDock.classList.contains('is-hidden') : false,
    hdriLoaded: Boolean(hdriCache[activeHdriKey]),
    hdriKey: activeHdriKey,
    backgroundSet: Boolean(scene.background),
    animActive: reel.active,
    animCameraKey: activeAnimCameraKey,
    animProgress: animProgressValue,
  });
  window.__WAIT_HDRI__ = () => {
    if (!activeHallDef?.hasHdri) return Promise.resolve(true);
    return ensureHdriLoaded(activeHdriKey).then((t) => Boolean(t));
  };
  window.__GET_CAM_POS__ = () => camera.position.toArray();

  // Initialize interactive FOH Booth workstation controller & dock
  boothController = createBoothController({
    getChamberState: () => chamberState,
    setChamberHouse,
    setChamberSoftbox,
    setChamberCross,
    setChamberLedPreset,
    setChamberLedChase,
    setChamberLed,
    onFreeshowOutput(active, renderFn) {
      if (active && renderFn && activeHall?.tvFreeshowCanvas) {
        renderFn(activeHall.tvFreeshowCanvas);
        activeHall.markFreeshowTvUpdated?.();
        freeshowActive = true;
        screenEnabled = true;
        screenVideoId = null;
        setUrlStatus('FreeShow: вывод на ТВ', 'ok');
      } else {
        freeshowActive = false;
        if (!screenVideoId) setUrlStatus('');
      }
      applySceneState({ rebuildShadows: false });
    },
    onJumpToCamera(camKey) {
      if (activeHallDef?.cameraPresets?.[camKey]) {
        flyToPreset(camKey);
      }
    },
    onOpenChange(isOpen) {
      if (isOpen) hideBoothHover();
      syncViewportModeUI();
    },
  });
  renderBoothDock();

  // Build hall menu & initialize from URL params
  renderHallMenu();

  const params = new URLSearchParams(window.location.search);
  const initialHallId = params.get('hall') || HALLS[0].id;
  const initialCam = params.get('cam');
  const initialLight = params.get('light') || mapLegacyMoodToKey(params.get('mood'));
  const initialEnv = params.get('env');
  const initialBlinds = params.get('blinds');

  loadHall(initialHallId, {
    camKey: initialCam,
    lightKey: initialLight,
    envKey: initialEnv,
    blindsKey: initialBlinds,
    updateUrl: false,
  });

  if (params.get('clean') === '1') {
    for (const id of ['hud-header', 'control-panel', 'hud-footer']) {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    }
  }

  // Hall menu interactions
  if (btnHallMenu) {
    btnHallMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = hallMenu?.classList.contains('is-closed');
      setMenuOpen(Boolean(willOpen));
    });
  }

  document.addEventListener('click', (e) => {
    if (!hallSwitcher || !hallMenu || hallMenu.classList.contains('is-closed')) return;
    if (!hallSwitcher.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (boothController?.isOpen()) {
        boothController.close();
        return;
      }
      setMenuOpen(false);
    }
  });

  // OrbitControls listeners (active only in 'orbit' mode)
  controls.addEventListener('start', () => {
    if (viewportMode !== 'orbit') return;
    anim = null;
    stopReel();
    isPointerInteracting = true;
    requestRender(1);
  });

  controls.addEventListener('end', () => {
    isPointerInteracting = false;
    requestRender(1);
  });

  controls.addEventListener('change', () => {
    if (viewportMode === 'orbit') requestRender(2);
  });

  // Broadcast camera pan/tilt drag & 3D booth click-to-open listeners
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button === 0 && !boothController?.isOpen()) {
      boothPointerDown = { x: e.clientX, y: e.clientY, button: e.button };
    }
    if (viewportMode !== 'camera' || reel.active || e.button !== 0 || boothController?.isOpen()) {
      return;
    }
    anim = null;
    isRigDragging = true;
    rigDragLastX = e.clientX;
    rigDragLastY = e.clientY;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without pointer capture
    }
  });

  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (viewportMode === 'camera' && isRigDragging && !reel.active) {
        const dx = e.clientX - rigDragLastX;
        const dy = e.clientY - rigDragLastY;
        rigDragLastX = e.clientX;
        rigDragLastY = e.clientY;
        const scale = (camera.fov / 45) * 0.0032;
        camYaw += dx * scale;
        camPitch = THREE.MathUtils.clamp(camPitch + dy * scale, -1.25, 1.25);
        applyCameraOrientationFromRig();
        syncCss3dScreenVisibility();
        requestRender(2);
        return;
      }
      if (isPointerInteracting) {
        hideBoothHover();
        requestRender(1);
        return;
      }
      if (!isRigDragging && !reel.active && !boothController?.isOpen()) {
        const sid = pickBoothStation(e.clientX, e.clientY);
        if (sid) {
          const meta = BOOTH_STATIONS.find((s) => s.id === sid);
          canvas.style.cursor = 'pointer';
          if (boothHoverTooltip && meta) {
            boothHoverTooltip.textContent = `${meta.title} — нажмите, чтобы открыть`;
            boothHoverTooltip.style.left = `${e.clientX}px`;
            boothHoverTooltip.style.top = `${e.clientY}px`;
            boothHoverTooltip.classList.remove('is-hidden');
          }
          if (sid !== hoveredBoothStation) {
            hoveredBoothStation = sid;
            activeHall?.setBoothHover?.(sid);
            requestRender(2);
          }
        } else {
          hideBoothHover();
        }
      }
    },
    { passive: true }
  );

  canvas.addEventListener('pointerleave', () => {
    hideBoothHover();
  });

  function endRigDrag(e) {
    const down = boothPointerDown;
    const wasRigDragging = isRigDragging;
    boothPointerDown = null;
    if (isRigDragging) {
      isRigDragging = false;
      if (e && e.pointerId !== undefined) {
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      }
    }
    if (
      e?.type === 'pointerup' &&
      down &&
      down.button === 0 &&
      !wasRigDragging &&
      !reel.active &&
      !boothController?.isOpen() &&
      Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6
    ) {
      const sid = pickBoothStation(e.clientX, e.clientY);
      if (sid) boothController.openStation(sid);
    }
  }
  canvas.addEventListener('pointerup', endRigDrag);
  canvas.addEventListener('pointercancel', endRigDrag);

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (viewportMode === 'camera' && !reel.active) {
        e.preventDefault();
        anim = null;
        camera.fov = THREE.MathUtils.clamp(camera.fov + e.deltaY * 0.03, RIG_MIN_FOV, RIG_MAX_FOV);
        camera.updateProjectionMatrix();
        syncRigFovUI();
        requestRender(2);
        return;
      }
      requestRender(1);
    },
    { passive: false }
  );

  // Camera rig dock buttons & optical zoom slider (right = zoom IN)
  rigActionBtns.forEach((btn) => {
    const action = btn.getAttribute('data-rig-action');
    if (!action) return;

    const startHold = (e) => {
      e.preventDefault();
      anim = null;
      activeRigAction = action;
      lastRigTickTime = performance.now();
      btn.classList.add('is-pressed');
      performRigAction(action, 0.12);
      requestRender(2);
    };
    const stopHold = () => {
      if (activeRigAction === action) activeRigAction = null;
      btn.classList.remove('is-pressed');
    };

    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', stopHold);
    btn.addEventListener('pointerleave', stopHold);
    btn.addEventListener('pointercancel', stopHold);
  });

  if (rigFovSlider) {
    rigFovSlider.addEventListener('input', () => {
      if (viewportMode !== 'camera' || reel.active) return;
      anim = null;
      const raw = parseFloat(rigFovSlider.value);
      const nextFov = Number.isFinite(raw) ? RIG_MIN_FOV + RIG_MAX_FOV - raw : 45;
      camera.fov = THREE.MathUtils.clamp(nextFov, RIG_MIN_FOV, RIG_MAX_FOV);
      camera.updateProjectionMatrix();
      syncRigFovUI();
      requestRender(2);
    });
  }

  if (btnRigReset) {
    btnRigReset.addEventListener('click', () => {
      if (!activeHallDef) return;
      flyToPreset(currentPresetKey);
    });
  }

  // Global time-of-day (day/night) & independent blackout roller blinds toggle
  timeOfDayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tod = btn.getAttribute('data-time-of-day');
      if (tod !== 'day' && tod !== 'night') return;
      currentTimeOfDay = tod;
      syncEnvModeButtons();
      applySceneState({ rebuildShadows: true });
    });
  });

  if (btnBlindsToggle) {
    btnBlindsToggle.addEventListener('click', () => {
      blindsClosed = !blindsClosed;
      syncEnvModeButtons();
      applySceneState({ rebuildShadows: true });
    });
  }

  // DMX tab & slider listeners (Hall 2)
  dmxTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-dmx-tab');
      if (tab) setDmxTab(tab);
    });
  });

  if (sliderFrontDim) {
    sliderFrontDim.addEventListener('input', () => {
      setFrontPar(dmxState.frontTarget, Number(sliderFrontDim.value) / 100);
    });
  }

  const bindBackSlider = (el, key, scale) => {
    if (!el) return;
    el.addEventListener('input', () => {
      setBackLed(dmxState.backTarget, { [key]: Number(el.value) / scale });
    });
  };
  bindBackSlider(sliderBackDim, 'dimmer', 100);
  bindBackSlider(sliderBackR, 'r', 255);
  bindBackSlider(sliderBackG, 'g', 255);
  bindBackSlider(sliderBackB, 'b', 255);
  bindBackSlider(sliderBackW, 'w', 255);

  houseDimPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setHouseLight({ dimmer: parseFloat(btn.getAttribute('data-house-dim') || '0') });
    });
  });

  const bindHouseSlider = (el, key, scale) => {
    if (!el) return;
    el.addEventListener('input', () => {
      setHouseLight({ [key]: Number(el.value) / scale });
    });
  };
  bindHouseSlider(sliderHouseDim, 'dimmer', 100);
  bindHouseSlider(sliderHouseR, 'r', 255);
  bindHouseSlider(sliderHouseG, 'g', 255);
  bindHouseSlider(sliderHouseB, 'b', 255);

  // Chamber Hall 4-tab lighting console listeners
  chamberTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-chamber-tab');
      if (tab) setChamberTab(tab);
    });
  });

  chHouseDimBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setChamberHouse({ dimmer: parseFloat(btn.getAttribute('data-ch-house-dim') || '0') });
    });
  });
  if (sliderChHouseDim) {
    sliderChHouseDim.addEventListener('input', () => {
      setChamberHouse({ dimmer: Number(sliderChHouseDim.value) / 100 });
    });
  }

  chSoftboxDimBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setChamberSoftbox({ dimmer: parseFloat(btn.getAttribute('data-ch-softbox-dim') || '0') });
    });
  });
  if (sliderChSoftboxDim) {
    sliderChSoftboxDim.addEventListener('input', () => {
      setChamberSoftbox({ dimmer: Number(sliderChSoftboxDim.value) / 100 });
    });
  }
  chSoftboxCctBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setChamberSoftbox({ cct: parseFloat(btn.getAttribute('data-ch-softbox-cct') || '4500') });
    });
  });
  if (sliderChSoftboxCct) {
    sliderChSoftboxCct.addEventListener('input', () => {
      setChamberSoftbox({ cct: Number(sliderChSoftboxCct.value) });
    });
  }

  chCrossDimBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setChamberCross({ dimmer: parseFloat(btn.getAttribute('data-ch-cross-dim') || '0') });
    });
  });
  const bindChCrossSlider = (el, key, scale) => {
    if (!el) return;
    el.addEventListener('input', () => {
      setChamberCross({ [key]: Number(el.value) / scale });
    });
  };
  bindChCrossSlider(sliderChCrossDim, 'dimmer', 100);
  bindChCrossSlider(sliderChCrossR, 'r', 255);
  bindChCrossSlider(sliderChCrossG, 'g', 255);
  bindChCrossSlider(sliderChCrossB, 'b', 255);

  const bindChLedSlider = (el, key, scale) => {
    if (!el) return;
    el.addEventListener('input', () => {
      setChamberLed(chamberState.ledTarget, { [key]: Number(el.value) / scale });
    });
  };
  bindChLedSlider(sliderChLedDim, 'dimmer', 100);
  bindChLedSlider(sliderChLedR, 'r', 255);
  bindChLedSlider(sliderChLedG, 'g', 255);
  bindChLedSlider(sliderChLedB, 'b', 255);
  bindChLedSlider(sliderChLedW, 'w', 255);

  // LED screen power & YouTube URL controls
  screenPowerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOn = btn.getAttribute('data-screen-power') === 'on';
      if (screenEnabled === isOn) return;
      screenEnabled = isOn;
      if (!screenEnabled) {
        freeshowActive = false;
        setUrlStatus('');
      }
      applySceneState({ rebuildShadows: true });
    });
  });

  if (ledUrlForm) {
    ledUrlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = ledUrlInput?.value || '';
      const parsed = parseYouTubeVideoId(raw);
      if (!parsed) {
        setUrlStatus('Вставьте корректную ссылку YouTube или 11-символьный ID.', 'error');
        return;
      }
      screenEnabled = true;
      freeshowActive = false;
      screenVideoId = parsed.videoId;
      screenStartSeconds = parsed.startSeconds;
      setUrlStatus(`Воспроизводится: ${parsed.videoId}`, 'ok');
      applySceneState({ rebuildShadows: true });
    });
  }

  if (btnLedPlayPause) {
    btnLedPlayPause.addEventListener('click', () => {
      if (!css3dIframe) return;
      screenIsPlaying = !screenIsPlaying;
      postYouTubeCommand(screenIsPlaying ? 'playVideo' : 'pauseVideo');
      syncPlaybackButtons();
    });
  }

  if (btnLedMute) {
    btnLedMute.addEventListener('click', () => {
      if (!css3dIframe) return;
      screenIsMuted = !screenIsMuted;
      postYouTubeCommand(screenIsMuted ? 'mute' : 'unMute');
      syncPlaybackButtons();
    });
  }

  // Header Reset button
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (!activeHallDef) return;
      flyToPreset(activeHallDef.defaultPreset);
    });
  }

  // Control panel toggle
  if (btnTogglePanel && controlPanel) {
    btnTogglePanel.addEventListener('click', () => {
      const collapsed = controlPanel.classList.toggle('is-collapsed');
      btnTogglePanel.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  // Handle WebGL context loss gracefully
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    showError('Контекст WebGL был потерян. Попробуйте обновить страницу.');
  });

  // Resize handler
  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (css3dRenderer) {
      css3dRenderer.setSize(w, h);
    }
    if (reel.active && activeAnimBtn) {
      layoutAnimProgressRing();
    }
    requestRender(2);
  }
  window.addEventListener('resize', onResize);

  function tick(now) {
    rafId = null;

    if (firstFrameRendered && now - lastRenderTime < MIN_FRAME_MS) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    lastRenderTime = now;

    if (activeRigAction && viewportMode === 'camera' && !reel.active) {
      const dtSec = Math.min(0.08, Math.max(0.008, (now - lastRigTickTime) / 1000));
      lastRigTickTime = now;
      performRigAction(activeRigAction, dtSec);
    }

    if (reel.active) {
      if (!reel.frozen) applyReelFrame(now);
    } else if (anim) {
      const progress = Math.min(1, (now - anim.startTime) / anim.duration);
      const k = easeOutCubic(progress);
      camera.position.lerpVectors(anim.fromPos, anim.toPos, k);
      controls.target.lerpVectors(anim.fromTarget, anim.toTarget, k);
      const nextFov = anim.fromFov + (anim.toFov - anim.fromFov) * k;
      if (Math.abs(nextFov - camera.fov) > 1e-4) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
        syncRigFovUI();
      }
      if (viewportMode === 'camera') {
        syncYawPitchFromLook(camera.position, controls.target);
        applyCameraOrientationFromRig();
      }
      if (progress >= 1) {
        anim = null;
      }
    }

    const chaseActive = isChaseAnimating();
    if (chaseActive) {
      if (activeHallDef?.hasDmxConsole && dmxState.activeChase) {
        activeHall.applyChase(dmxState.activeChase, (now - dmxState.chaseStartTime) / 1000);
      } else if (activeHallDef?.hasChamberConsole && chamberState.activeChase) {
        activeHall.applyChase(chamberState.activeChase, (now - chamberState.chaseStartTime) / 1000);
      }
    }

    prevCamPos.copy(camera.position);
    prevTarget.copy(controls.target);

    if (reel.active) {
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    } else if (viewportMode === 'camera') {
      if (!anim) applyCameraOrientationFromRig();
    } else {
      controls.update();
    }

    applyVisibilityAndShadows();

    syncCss3dScreenVisibility();
    renderer.render(scene, camera);

    if (css3dRenderer && css3dScreenObj) {
      css3dCamera.position.copy(camera.position).multiplyScalar(CSS_SCALE);
      css3dCamera.quaternion.copy(camera.quaternion);
      css3dCamera.fov = camera.fov;
      css3dCamera.aspect = camera.aspect;
      css3dCamera.near = camera.near * CSS_SCALE;
      css3dCamera.far = camera.far * CSS_SCALE;
      css3dCamera.updateProjectionMatrix();
      css3dRenderer.render(css3dScene, css3dCamera);
    }

    if (!firstFrameRendered) {
      firstFrameRendered = true;
      const overlay = document.getElementById('loading-overlay');
      if (overlay) {
        overlay.classList.add('is-hidden');
      }
    }

    const moved =
      !reel.active &&
      viewportMode === 'orbit' &&
      (prevCamPos.distanceToSquared(camera.position) > 1e-7 ||
        prevTarget.distanceToSquared(controls.target) > 1e-7);

    if (pendingRenderFrames > 0) {
      pendingRenderFrames -= 1;
    }

    if (
      (reel.active && !reel.frozen) ||
      anim ||
      activeRigAction ||
      chaseActive ||
      moved ||
      pendingRenderFrames > 0
    ) {
      rafId = requestAnimationFrame(tick);
    }
  }

  requestRender(2);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
