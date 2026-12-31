import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js';
import { HALLS, getHallById } from './halls/index.js';

const CSS_SCALE = 100;
const CUT_FADE_MS = 380;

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
  scene.background = null; // Keeps WebGL alpha=0 hole-punch functional over CSS3DRenderer
  scene.fog = new THREE.FogExp2(0x0b0c0d, 0.022);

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

  // Studio PMREM reflection environment for realistic metallic, glass & varnished wood speculars
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    33,
    window.innerWidth / window.innerHeight,
    0.1,
    180
  );

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.7;
  controls.maxPolarAngle = Math.PI * 0.495;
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
  const lightModeBtns = document.querySelectorAll('[data-light-mode]');
  const sectionWindows = document.getElementById('section-windows');
  const envModeBtns = document.querySelectorAll('[data-env-mode]');
  const sectionLedScreen = document.getElementById('section-led-screen');
  const screenPowerBtns = document.querySelectorAll('[data-screen-power]');
  const screenControls = document.getElementById('screen-controls');
  const ledUrlForm = document.getElementById('led-url-form');
  const ledUrlInput = document.getElementById('led-youtube-url');
  const ledPlaybackRow = document.getElementById('led-playback-row');
  const btnLedPlayPause = document.getElementById('btn-led-playpause');
  const btnLedMute = document.getElementById('btn-led-mute');
  const ledUrlStatus = document.getElementById('led-url-status');
  const animStatusPill = document.getElementById('anim-status-pill');
  const animStatusText = document.getElementById('anim-status-text');
  const btnReset = document.getElementById('btn-reset');
  const btnTogglePanel = document.getElementById('btn-toggle-panel');
  const controlPanel = document.getElementById('control-panel');

  // Shared controller state
  let activeHallDef = null;
  let activeHall = null;
  let currentPresetKey = 'hero';
  let currentLightMode = 'both';
  let currentEnvMode = 'day_open';
  let screenEnabled = false;
  let screenVideoId = null;
  let screenStartSeconds = 0;
  let screenIsPlaying = true;
  let screenIsMuted = true;
  let css3dScreenObj = null;
  let css3dIframe = null;
  let btnAnimation = null;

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

  function requestRender(frames = 2) {
    pendingRenderFrames = Math.max(pendingRenderFrames, frames);
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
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

  function syncCss3dScreenVisibility() {
    if (!css3dScreenObj) return;
    const ledMeta = activeHall?.ledMeta;
    const shouldShow =
      Boolean(screenEnabled && screenVideoId && ledMeta) &&
      camera.position.x > ledMeta.screenX + 0.05;
    css3dScreenObj.visible = shouldShow;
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
    obj.position.set((ledMeta.screenX + 0.058) * CSS_SCALE, ledMeta.screenCenterY * CSS_SCALE, 0);
    obj.rotation.y = Math.PI / 2;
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

  function syncLightModeButtons() {
    lightModeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-light-mode') === currentLightMode);
    });
  }

  function syncEnvModeButtons() {
    envModeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-env-mode') === currentEnvMode);
    });
  }

  function applySceneState() {
    if (!activeHallDef || !activeHall) return;
    const hasVideo = Boolean(screenEnabled && screenVideoId && activeHallDef.hasLedScreen);
    const out = activeHall.applyState({
      lightMode: currentLightMode,
      envMode: currentEnvMode,
      screenEnabled: Boolean(screenEnabled && activeHallDef.hasLedScreen),
      screenHasVideo: hasVideo,
    });
    if (out) {
      renderer.toneMappingExposure = out.exposure;
      scene.environmentIntensity = out.envIntensity;
    }
    ensureCss3dScreen();
    syncScreenControlsUI();
    renderer.shadowMap.needsUpdate = true;
    requestRender(3);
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

  function updateAnimStatusPill() {
    if (!animStatusPill || !animStatusText) return;
    const shots = activeHallDef?.animationShots || [];
    if (!reel.active || shots.length === 0) {
      animStatusPill.classList.add('is-hidden');
      return;
    }
    const shot = shots[reel.shotIndex % shots.length];
    animStatusText.textContent = `${shot.label} (${(reel.shotIndex % shots.length) + 1}/${shots.length})`;
    animStatusPill.classList.remove('is-hidden');
  }

  function stopReel({ clearVeil = true } = {}) {
    if (!reel.active) return;
    reel.active = false;
    reel.frozen = false;
    reel.fadeStartTime = -1;
    if (clearVeil) setVeilOpacity(0);
    updateAnimStatusPill();
    updatePresetActiveButtons();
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
      updateAnimStatusPill();
    }

    const activeDurMs = Math.max(1000, (shot.duration || 6) * 1000);
    const rawT = Math.min(1, Math.max(0, elapsed / activeDurMs));
    const k = shot.type === 'static' ? 0 : easeInOutSine(rawT);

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

    // Soft broadcast dip-to-dark veil around camera switch boundaries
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
    updateAnimStatusPill();
    updatePresetActiveButtons();
    requestRender(4);
  }

  function snapToPreset(presetKey) {
    if (!activeHallDef) return;
    const preset =
      activeHallDef.cameraPresets[presetKey] ||
      activeHallDef.cameraPresets[activeHallDef.defaultPreset];
    if (!preset) return;
    anim = null;
    currentPresetKey = activeHallDef.cameraPresets[presetKey] ? presetKey : activeHallDef.defaultPreset;
    camera.position.copy(preset.pos);
    controls.target.copy(preset.target);
    camera.fov = preset.fov ?? 33;
    camera.updateProjectionMatrix();
    controls.update();
    if (activeHall) activeHall.updateVisibility(camera.position);
    syncCss3dScreenVisibility();
    updatePresetActiveButtons();
    requestRender(3);
  }

  function flyToPreset(presetKey) {
    if (!activeHallDef) return;
    const preset = activeHallDef.cameraPresets[presetKey];
    if (!preset) return;
    stopReel();
    currentPresetKey = presetKey;
    updatePresetActiveButtons();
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
    presetGrid.innerHTML = '';
    btnAnimation = null;

    const entries = Object.entries(activeHallDef.cameraPresets);
    entries.forEach(([key, preset], index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = !reel.active && key === activeKey ? 'chip active' : 'chip';
      btn.setAttribute('data-camera', key);
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        flyToPreset(key);
      });
      presetGrid.appendChild(btn);

      // Place "Анимация" directly beside "3D-модель" in identical button style
      if (index === 0 && activeHallDef.animationShots?.length) {
        const animBtn = document.createElement('button');
        animBtn.type = 'button';
        animBtn.id = 'btn-animation';
        animBtn.className = reel.active ? 'chip chip-anim active' : 'chip chip-anim';
        animBtn.setAttribute('aria-pressed', String(reel.active));
        animBtn.textContent = 'Анимация';
        animBtn.addEventListener('click', () => {
          if (reel.active) {
            stopReel();
            requestRender(2);
          } else {
            startReel(0);
          }
        });
        presetGrid.appendChild(animBtn);
        btnAnimation = animBtn;
      }
    });
  }

  function mapLegacyMoodToLightMode(rawMood) {
    if (rawMood === 'worship') return 'stage';
    if (rawMood === 'inspect') return 'house';
    if (rawMood === 'studio') return 'both';
    return null;
  }

  function loadHall(
    hallId,
    { camKey = null, lightKey = null, envKey = null, updateUrl = false } = {}
  ) {
    const nextDef = getHallById(hallId);
    anim = null;
    stopReel();
    destroyCss3dScreen();

    if (activeHall) {
      activeHall.dispose();
      activeHall = null;
    }

    activeHallDef = nextDef;
    activeHall = activeHallDef.build(scene);
    scene.add(activeHall.root);

    scene.fog.density = activeHallDef.fogDensity ?? 0.02;
    controls.minDistance = activeHallDef.controls?.minDistance ?? 1.6;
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

    // Show/hide hall-specific global sections cleanly
    if (sectionWindows) {
      sectionWindows.classList.toggle('is-hidden', !activeHallDef.hasWindows);
    }
    if (sectionLedScreen) {
      sectionLedScreen.classList.toggle('is-hidden', !activeHallDef.hasLedScreen);
    }

    // Reset dynamic screen state to OFF by default on hall load
    screenEnabled = false;
    screenVideoId = null;
    screenStartSeconds = 0;
    screenIsPlaying = true;
    screenIsMuted = true;
    if (ledUrlInput) ledUrlInput.value = '';
    setUrlStatus('');

    const chosenCam =
      camKey && activeHallDef.cameraPresets[camKey] ? camKey : activeHallDef.defaultPreset;
    currentPresetKey = chosenCam;
    currentLightMode =
      lightKey && ['both', 'stage', 'house'].includes(lightKey) ? lightKey : 'both';
    currentEnvMode =
      envKey && ['day_open', 'day_blackout', 'night'].includes(envKey) ? envKey : 'day_open';

    renderPresetButtons(chosenCam);
    syncLightModeButtons();
    syncEnvModeButtons();
    applySceneState();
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
  window.__SET_CAMERA__ = (pos, target, fov = 35) => {
    stopReel();
    anim = null;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    controls.update();
    if (activeHall) activeHall.updateVisibility(camera.position);
    syncCss3dScreenVisibility();
    requestRender(3);
  };
  window.__SET_LIGHT_MODE__ = (mode) => {
    if (!['both', 'stage', 'house'].includes(mode)) return;
    currentLightMode = mode;
    syncLightModeButtons();
    applySceneState();
  };
  window.__SET_ENV_MODE__ = (mode) => {
    if (!['day_open', 'day_blackout', 'night'].includes(mode)) return;
    currentEnvMode = mode;
    syncEnvModeButtons();
    applySceneState();
  };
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
    applySceneState();
  };
  window.__SET_ANIMATION__ = (active, shotIndex = 0, progress = 0.5, freeze = false) => {
    if (!active) {
      stopReel();
      requestRender(2);
      return;
    }
    startReel(shotIndex, progress, freeze);
  };
  window.__GET_CAM_POS__ = () => camera.position.toArray();

  // Build hall menu & initialize from URL params
  renderHallMenu();

  const params = new URLSearchParams(window.location.search);
  const initialHallId = params.get('hall') || HALLS[0].id;
  const initialCam = params.get('cam');
  const initialLight = params.get('light') || mapLegacyMoodToLightMode(params.get('mood'));
  const initialEnv = params.get('env');

  loadHall(initialHallId, {
    camKey: initialCam,
    lightKey: initialLight,
    envKey: initialEnv,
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
      setMenuOpen(false);
    }
  });

  // OrbitControls & pointer listeners
  controls.addEventListener('start', () => {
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
    requestRender(2);
  });

  canvas.addEventListener(
    'pointermove',
    () => {
      if (isPointerInteracting) requestRender(1);
    },
    { passive: true }
  );

  canvas.addEventListener('wheel', () => requestRender(1), { passive: true });

  // Global lighting mode buttons
  lightModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-light-mode');
      if (!mode) return;
      currentLightMode = mode;
      syncLightModeButtons();
      applySceneState();
    });
  });

  // Global window environment & blackout blind buttons
  envModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-env-mode');
      if (!mode) return;
      currentEnvMode = mode;
      syncEnvModeButtons();
      applySceneState();
    });
  });

  // LED screen power & YouTube URL controls
  screenPowerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isOn = btn.getAttribute('data-screen-power') === 'on';
      if (screenEnabled === isOn) return;
      screenEnabled = isOn;
      if (!screenEnabled) {
        setUrlStatus('');
      }
      applySceneState();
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
      screenVideoId = parsed.videoId;
      screenStartSeconds = parsed.startSeconds;
      setUrlStatus(`Воспроизводится: ${parsed.videoId}`, 'ok');
      applySceneState();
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

  // Reset button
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
      }
      if (progress >= 1) {
        anim = null;
      }
    }

    prevCamPos.copy(camera.position);
    prevTarget.copy(controls.target);

    if (!reel.active) {
      controls.update();
    } else {
      camera.lookAt(controls.target);
      camera.updateMatrixWorld();
    }

    if (activeHall) {
      activeHall.updateVisibility(camera.position);
    }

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
      (prevCamPos.distanceToSquared(camera.position) > 1e-7 ||
        prevTarget.distanceToSquared(controls.target) > 1e-7);

    if (pendingRenderFrames > 0) {
      pendingRenderFrames -= 1;
    }

    if ((reel.active && !reel.frozen) || anim || moved || pendingRenderFrames > 0) {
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
