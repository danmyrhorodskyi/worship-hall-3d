import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildWorshipHallScene, HALL } from './scene.js';

const CAMERA_PRESETS = {
  // Matches the exact 3/4 architectural studio cutaway angle of the reference photo
  hero: {
    pos: new THREE.Vector3(12.2, 3.05, 11.9),
    target: new THREE.Vector3(-0.2, 1.38, -0.25),
    fov: 33,
  },
  // Rear general broadcast camera capturing the full stage + overhead truss with minimal margin
  wide_rear: {
    pos: new THREE.Vector3(4.85, 1.86, 0.0),
    target: new THREE.Vector3(-3.4, 1.82, 0.0),
    fov: 38,
  },
  // Right-wall camera a few meters from the stage edge into the hall at stage performer eye level (~2.0m)
  right_wall: {
    pos: new THREE.Vector3(2.45, 1.98, -2.94),
    target: new THREE.Vector3(-3.65, 1.78, 0.12),
    fov: 45,
  },
  stage: {
    pos: new THREE.Vector3(2.8, 1.88, 2.55),
    target: new THREE.Vector3(-4.1, 1.65, 0.0),
    fov: 35,
  },
  truss: {
    pos: new THREE.Vector3(2.65, 2.88, 1.55),
    target: new THREE.Vector3(-1.15, 3.08, 0.0),
    fov: 38,
  },
  top: {
    pos: new THREE.Vector3(1.5, 13.0, 5.4),
    target: new THREE.Vector3(-0.3, 0.5, 0.0),
    fov: 33,
  },
  // Clean longitudinal architectural side cutaway of the entire hall from the open +Z side
  side_cutaway: {
    pos: new THREE.Vector3(0.0, 1.82, 18.0),
    target: new THREE.Vector3(0.0, 1.66, 0.0),
    fov: 28,
  },
};

const LIGHTING_MOODS = {
  studio: {
    exposure: 1.08,
    envIntensity: 0.34,
    hemi: 0.44,
    studioKey: 1.38,
    studioRim: 0.38,
    softboxMult: 1.0,
    ceilingMult: 1.0,
    crossMult: 1.0,
  },
  worship: {
    exposure: 0.98,
    envIntensity: 0.18,
    hemi: 0.2,
    studioKey: 0.58,
    studioRim: 0.24,
    softboxMult: 1.45,
    ceilingMult: 0.28,
    crossMult: 1.8,
  },
  inspect: {
    exposure: 1.28,
    envIntensity: 0.62,
    hemi: 0.82,
    studioKey: 1.95,
    studioRim: 0.72,
    softboxMult: 1.15,
    ceilingMult: 1.35,
    crossMult: 1.1,
  },
};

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
  renderer.toneMappingExposure = LIGHTING_MOODS.studio.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Geometry is static: compute crisp shadow maps once and on lighting updates only
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0c0d);
  scene.fog = new THREE.FogExp2(0x0b0c0d, 0.022);

  // Studio PMREM reflection environment for realistic metallic truss, TV, and varnished wood speculars
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = LIGHTING_MOODS.studio.envIntensity;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    33,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.copy(CAMERA_PRESETS.hero.pos);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(CAMERA_PRESETS.hero.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.7;
  controls.minDistance = 1.6;
  controls.maxDistance = 28;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.55;
  controls.update();

  // Build the architectural 3D diorama
  const hall = buildWorshipHallScene(scene);

  // State
  let currentMood = 'studio';
  let ceilingEnabled = false;
  let softboxesEnabled = true;
  let crossGlowEnabled = true;
  let anim = null;
  let rafId = null;
  let isPointerInteracting = false;
  let pendingRenderFrames = 0;
  let lastRenderTime = 0;
  const MIN_FRAME_MS = 14;

  window.__HALL_STATS__ = () => ({
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    programs: renderer.info.programs ? renderer.info.programs.length : 0,
    pixelRatio: renderer.getPixelRatio(),
  });

  const prevCamPos = new THREE.Vector3();
  const prevTarget = new THREE.Vector3();

  function requestRender(frames = 2) {
    pendingRenderFrames = Math.max(pendingRenderFrames, frames);
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function flyToPreset(presetKey) {
    const preset = CAMERA_PRESETS[presetKey];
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
    const cfg = LIGHTING_MOODS[currentMood] || LIGHTING_MOODS.studio;
    renderer.toneMappingExposure = cfg.exposure;
    scene.environmentIntensity = cfg.envIntensity;

    hall.lights.hemiLight.intensity = cfg.hemi;
    hall.lights.studioKey.intensity = cfg.studioKey;
    hall.lights.studioRim.intensity = cfg.studioRim;

    // Softboxes
    hall.lights.softboxLights.forEach((spot) => {
      const base = spot.userData.baseIntensity || 44;
      spot.visible = softboxesEnabled;
      spot.intensity = softboxesEnabled ? base * cfg.softboxMult : 0;
    });
    hall.materials.softboxDiffuser.emissiveIntensity = softboxesEnabled
      ? 2.2 * cfg.softboxMult
      : 0.04;

    // Ceiling LEDs
    hall.lights.ceilingLights.forEach((pt) => {
      pt.visible = ceilingEnabled;
      pt.intensity = ceilingEnabled ? pt.userData.baseIntensity * cfg.ceilingMult : 0;
    });
    hall.materials.ledTube.emissiveIntensity = ceilingEnabled
      ? 3.4 * Math.max(0.45, cfg.ceilingMult)
      : 0.06;

    // Cross accent glow
    hall.lights.crossLight.visible = crossGlowEnabled;
    hall.lights.crossLight.intensity = crossGlowEnabled ? 2.8 * cfg.crossMult : 0;
    hall.materials.crossGlow.emissiveIntensity = crossGlowEnabled ? 0.9 * cfg.crossMult : 0.0;

    renderer.shadowMap.needsUpdate = true;
    requestRender(2);
  }

  // Optional URL params for clean frameless cinematic renders (?cam=wide_rear&mood=worship&clean=1)
  const params = new URLSearchParams(window.location.search);
  const initialMood = params.get('mood');
  if (initialMood && LIGHTING_MOODS[initialMood]) {
    currentMood = initialMood;
  }

  applyLighting();

  const initialCam = params.get('cam');
  if (initialCam && CAMERA_PRESETS[initialCam]) {
    const p = CAMERA_PRESETS[initialCam];
    camera.position.copy(p.pos);
    controls.target.copy(p.target);
    camera.fov = p.fov ?? 33;
    camera.updateProjectionMatrix();
    controls.update();
    requestRender(3);
  }
  if (params.get('clean') === '1') {
    for (const id of ['hud-header', 'control-panel', 'hud-footer']) {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    }
  }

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

  // UI Bindings
  const presetBtns = document.querySelectorAll('[data-camera]');
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-camera');
      presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
      flyToPreset(key);
    });
  });

  const moodBtns = document.querySelectorAll('[data-mood]');
  moodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentMood = btn.getAttribute('data-mood') || 'studio';
      moodBtns.forEach((b) => b.classList.toggle('active', b === btn));
      applyLighting();
    });
  });

  const toggleCeiling = document.getElementById('toggle-ceiling');
  if (toggleCeiling) {
    toggleCeiling.addEventListener('change', (e) => {
      ceilingEnabled = e.target.checked;
      applyLighting();
    });
  }

  const toggleSoftboxes = document.getElementById('toggle-softboxes');
  if (toggleSoftboxes) {
    toggleSoftboxes.addEventListener('change', (e) => {
      softboxesEnabled = e.target.checked;
      applyLighting();
    });
  }

  const toggleCrossGlow = document.getElementById('toggle-cross-glow');
  if (toggleCrossGlow) {
    toggleCrossGlow.addEventListener('change', (e) => {
      crossGlowEnabled = e.target.checked;
      applyLighting();
    });
  }

  const toggleAutoRotate = document.getElementById('toggle-autorotate');
  if (toggleAutoRotate) {
    toggleAutoRotate.addEventListener('change', (e) => {
      controls.autoRotate = e.target.checked;
      if (controls.autoRotate) requestRender(2);
    });
  }

  const btnReset = document.getElementById('btn-reset');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      presetBtns.forEach((b) =>
        b.classList.toggle('active', b.getAttribute('data-camera') === 'hero')
      );
      flyToPreset('hero');
    });
  }

  const btnTogglePanel = document.getElementById('btn-toggle-panel');
  const controlPanel = document.getElementById('control-panel');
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

  let firstFrameRendered = false;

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

    if (hall.leftWallGroup) {
      const p = camera.position;
      hall.leftWallGroup.visible =
        p.z < HALL.width / 2 - 0.02 &&
        p.x < HALL.length / 2 + 0.15 &&
        p.y < HALL.height + 0.1;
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

  // Initial render
  requestRender(2);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
