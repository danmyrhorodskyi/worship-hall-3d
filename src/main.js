import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HALLS, getHallById } from './halls/index.js';

function getHallIconSvg(iconType) {
  if (iconType === 'auditorium') {
    // Stepped fly-loft silhouette with proscenium arch and stairs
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
  // Chamber hall sloped-roof cutaway silhouette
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

function init() {
  const canvas = document.getElementById('scene-canvas');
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
      alpha: false,
      preserveDrawingBuffer: false,
    });
  } catch (err) {
    showError(`Ваш браузер не поддерживает WebGL: ${err?.message || err}`);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0c0d);
  scene.fog = new THREE.FogExp2(0x0b0c0d, 0.022);

  // Studio PMREM reflection environment for realistic metallic & varnished wood speculars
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
  controls.autoRotateSpeed = 0.55;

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
  const toggleListEl = document.getElementById('hall-toggle-list');
  const moodBtns = document.querySelectorAll('[data-mood]');
  const toggleAutoRotate = document.getElementById('toggle-autorotate');
  const btnReset = document.getElementById('btn-reset');
  const btnTogglePanel = document.getElementById('btn-toggle-panel');
  const controlPanel = document.getElementById('control-panel');

  // Shared controller state
  let activeHallDef = null;
  let activeHall = null;
  let currentMood = 'studio';
  let toggleState = {};
  let anim = null;
  let rafId = null;
  let isPointerInteracting = false;
  let pendingRenderFrames = 0;
  let lastRenderTime = 0;
  let firstFrameRendered = false;
  const MIN_FRAME_MS = 14;

  const prevCamPos = new THREE.Vector3();
  const prevTarget = new THREE.Vector3();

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

  function snapToPreset(presetKey) {
    if (!activeHallDef) return;
    const preset =
      activeHallDef.cameraPresets[presetKey] ||
      activeHallDef.cameraPresets[activeHallDef.defaultPreset];
    if (!preset) return;
    anim = null;
    camera.position.copy(preset.pos);
    controls.target.copy(preset.target);
    camera.fov = preset.fov ?? 33;
    camera.updateProjectionMatrix();
    controls.update();
    if (activeHall) activeHall.updateVisibility(camera.position);
    requestRender(3);
  }

  function flyToPreset(presetKey) {
    if (!activeHallDef) return;
    const preset = activeHallDef.cameraPresets[presetKey];
    if (!preset) return;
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

  function applyLighting() {
    if (!activeHallDef || !activeHall) return;
    const moodCfg = activeHallDef.moods[currentMood] || activeHallDef.moods.studio;
    renderer.toneMappingExposure = moodCfg.exposure;
    scene.environmentIntensity = moodCfg.envIntensity;
    activeHall.applyLighting(moodCfg, toggleState);
    renderer.shadowMap.needsUpdate = true;
    requestRender(2);
  }

  function syncMoodButtons() {
    moodBtns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mood') === currentMood);
    });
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
    for (const [key, preset] of Object.entries(activeHallDef.cameraPresets)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = key === activeKey ? 'chip active' : 'chip';
      btn.setAttribute('data-camera', key);
      if (preset.fullWidth) {
        btn.style.gridColumn = '1 / -1';
      }
      btn.textContent = preset.label;
      btn.addEventListener('click', () => {
        presetGrid.querySelectorAll('[data-camera]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        flyToPreset(key);
      });
      presetGrid.appendChild(btn);
    }
  }

  function renderToggleControls() {
    if (!toggleListEl || !activeHallDef) return;
    toggleListEl.innerHTML = '';
    toggleState = {};
    for (const t of activeHallDef.toggles) {
      toggleState[t.key] = Boolean(t.defaultValue);
      const label = document.createElement('label');
      label.className = 'toggle-row';
      const spanText = document.createElement('span');
      spanText.textContent = t.label;
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.id = `toggle-${t.key}`;
      input.checked = toggleState[t.key];
      input.addEventListener('change', (e) => {
        toggleState[t.key] = e.target.checked;
        applyLighting();
      });
      const sw = document.createElement('span');
      sw.className = 'switch';
      sw.setAttribute('aria-hidden', 'true');
      label.appendChild(spanText);
      label.appendChild(input);
      label.appendChild(sw);
      toggleListEl.appendChild(label);
    }
  }

  function loadHall(hallId, { camKey = null, moodKey = null, updateUrl = false } = {}) {
    const nextDef = getHallById(hallId);
    anim = null;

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

    const chosenCam =
      camKey && activeHallDef.cameraPresets[camKey] ? camKey : activeHallDef.defaultPreset;
    currentMood = moodKey && activeHallDef.moods[moodKey] ? moodKey : 'studio';

    renderPresetButtons(chosenCam);
    renderToggleControls();
    syncMoodButtons();
    applyLighting();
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
  });
  window.__LIST_HALLS__ = () => HALLS.map((h) => ({ id: h.id, name: h.name, shortName: h.shortName }));
  window.__SWITCH_HALL__ = (id, opts = {}) => loadHall(id, { updateUrl: false, ...opts });
  window.__SET_CAMERA__ = (pos, target, fov = 35) => {
    anim = null;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    controls.update();
    if (activeHall) activeHall.updateVisibility(camera.position);
    requestRender(3);
  };

  // Build menu and initialize from URL params
  renderHallMenu();

  const params = new URLSearchParams(window.location.search);
  const initialHallId = params.get('hall') || HALLS[0].id;
  const initialCam = params.get('cam');
  const initialMood = params.get('mood');

  loadHall(initialHallId, {
    camKey: initialCam,
    moodKey: initialMood,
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

  // Mood buttons
  moodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMood = btn.getAttribute('data-mood') || 'studio';
      syncMoodButtons();
      applyLighting();
    });
  });

  // Auto-rotate toggle
  if (toggleAutoRotate) {
    toggleAutoRotate.addEventListener('change', (e) => {
      controls.autoRotate = e.target.checked;
      if (controls.autoRotate) requestRender(2);
    });
  }

  // Reset button
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (!activeHallDef) return;
      const defaultKey = activeHallDef.defaultPreset;
      if (presetGrid) {
        presetGrid.querySelectorAll('[data-camera]').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-camera') === defaultKey);
        });
      }
      flyToPreset(defaultKey);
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
    requestRender(2);
  }
  window.addEventListener('resize', onResize);

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function tick(now) {
    rafId = null;

    if (firstFrameRendered && now - lastRenderTime < MIN_FRAME_MS) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    lastRenderTime = now;

    if (anim) {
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

    controls.update();

    if (activeHall) {
      activeHall.updateVisibility(camera.position);
    }

    renderer.render(scene, camera);

    if (!firstFrameRendered) {
      firstFrameRendered = true;
      const overlay = document.getElementById('loading-overlay');
      if (overlay) {
        overlay.classList.add('is-hidden');
      }
    }

    const moved =
      prevCamPos.distanceToSquared(camera.position) > 1e-7 ||
      prevTarget.distanceToSquared(controls.target) > 1e-7;

    if (pendingRenderFrames > 0) {
      pendingRenderFrames -= 1;
    }

    if (anim || controls.autoRotate || moved || pendingRenderFrames > 0) {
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
