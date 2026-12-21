import * as THREE from 'three';

function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function configureTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Rich varnished honey-chestnut wood planks for the pew backrests
 */
export function createPewWoodTextures() {
  const w = 1024;
  const h = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rctx = roughCanvas.getContext('2d');

  const rand = createRng(4021);

  // Warm amber/chestnut base gradient
  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#9c5227');
  baseGrad.addColorStop(0.28, '#be6b35');
  baseGrad.addColorStop(0.55, '#8e451e');
  baseGrad.addColorStop(0.82, '#c57239');
  baseGrad.addColorStop(1, '#984d23');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  rctx.fillStyle = '#4c4c4c';
  rctx.fillRect(0, 0, w, h);

  // Subtle plank variation bands
  for (let i = 0; i < 4; i++) {
    const py = (i * h) / 4;
    const ph = h / 4;
    const shade = (rand() - 0.5) * 26;
    ctx.fillStyle = shade > 0 ? `rgba(255,180,105,${shade / 255})` : `rgba(38,14,4,${-shade / 255})`;
    ctx.fillRect(0, py, w, ph);
  }

  // Flowing wood grain fibers
  for (let y = 0; y < h; y += 2) {
    const waveFreq = 0.005 + rand() * 0.004;
    const waveAmp = 2 + rand() * 6;
    const phase = rand() * Math.PI * 2;
    const dark = rand() > 0.42;
    const alpha = 0.05 + rand() * 0.16;

    ctx.strokeStyle = dark
      ? `rgba(42, 16, 6, ${alpha})`
      : `rgba(240, 158, 86, ${alpha * 0.85})`;
    ctx.lineWidth = 1 + rand() * 2.2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 24) {
      const yy = y + Math.sin(x * waveFreq + phase) * waveAmp;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();

    rctx.strokeStyle = dark ? 'rgba(95,95,95,0.22)' : 'rgba(55,55,55,0.18)';
    rctx.lineWidth = 1.5;
    rctx.beginPath();
    for (let x = 0; x <= w; x += 32) {
      const yy = y + Math.sin(x * waveFreq + phase) * waveAmp;
      if (x === 0) rctx.moveTo(x, yy);
      else rctx.lineTo(x, yy);
    }
    rctx.stroke();
  }

  // Natural wood knots
  for (let k = 0; k < 7; k++) {
    const kx = 80 + rand() * (w - 160);
    const ky = 40 + rand() * (h - 80);
    const rx = 18 + rand() * 34;
    const ry = 7 + rand() * 13;
    const kGrad = ctx.createRadialGradient(kx, ky, 1, kx, ky, rx);
    kGrad.addColorStop(0, 'rgba(34, 12, 4, 0.72)');
    kGrad.addColorStop(0.55, 'rgba(66, 26, 9, 0.35)');
    kGrad.addColorStop(1, 'rgba(66, 26, 9, 0)');
    ctx.save();
    ctx.translate(kx, ky);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = kGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    map: configureTexture(colorCanvas, 1, 1, true),
    roughnessMap: configureTexture(roughCanvas, 1, 1, false),
  };
}

/**
 * Pale natural birch plywood for the architectural cutaway edges & plinth
 */
export function createBirchPlywoodTextures() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const rand = createRng(8842);

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#c8b6a2');
  grad.addColorStop(0.5, '#d5c4b0');
  grad.addColorStop(1, '#bda893');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine birch grain streaks
  for (let i = 0; i < 240; i++) {
    const y = rand() * h;
    const alpha = 0.04 + rand() * 0.1;
    ctx.strokeStyle = rand() > 0.45 ? `rgba(115, 92, 70, ${alpha})` : `rgba(248, 238, 224, ${alpha})`;
    ctx.lineWidth = 0.8 + rand() * 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.33, y + (rand() - 0.5) * 14, w * 0.66, y + (rand() - 0.5) * 14, w, y + (rand() - 0.5) * 6);
    ctx.stroke();
  }

  // Subtle paper/wood micro-speckle (direct ImageData blending)
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  for (let i = 0; i < 2800; i++) {
    const x = Math.floor(rand() * (w - 1));
    const y = Math.floor(rand() * (h - 1));
    const bright = rand() > 0.5;
    const sr = bright ? 255 : 95;
    const sg = bright ? 248 : 78;
    const sb = bright ? 238 : 62;
    const a = bright ? 0.05 : 0.06;
    const invA = 1 - a;
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * w + (x + dx)) * 4;
        data[idx] = data[idx] * invA + sr * a;
        data[idx + 1] = data[idx + 1] * invA + sg * a;
        data[idx + 2] = data[idx + 2] * invA + sb * a;
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  return {
    map: configureTexture(canvas, 2, 2, true),
  };
}

/**
 * Deep muted forest/sage-green textured carpet for floor & stage
 */
export function createCarpetTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(5190);

  ctx.fillStyle = '#365140';
  ctx.fillRect(0, 0, size, size);

  // Soft velvet/pile color mottling (like worn carpet sheen in the reference photo)
  for (let i = 0; i < 60; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 36 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const lighter = rand() > 0.45;
    g.addColorStop(0, lighter ? 'rgba(94, 128, 104, 0.14)' : 'rgba(20, 34, 26, 0.16)');
    g.addColorStop(1, 'rgba(42, 64, 51, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Fine woven carpet pile dots (direct ImageData blending)
  const colorData = ctx.getImageData(0, 0, size, size);
  const bumpData = bctx.getImageData(0, 0, size, size);
  const cArr = colorData.data;
  const bArr = bumpData.data;
  for (let i = 0; i < 24000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const v = rand();
    const lighter = v > 0.52;
    const sr = lighter ? 116 : 16;
    const sg = lighter ? 148 : 28;
    const sb = lighter ? 126 : 20;
    const a = lighter ? 0.12 : 0.16;
    const invA = 1 - a;
    const bv = Math.floor(95 + v * 75);
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * size + (x + dx)) * 4;
        cArr[idx] = cArr[idx] * invA + sr * a;
        cArr[idx + 1] = cArr[idx + 1] * invA + sg * a;
        cArr[idx + 2] = cArr[idx + 2] * invA + sb * a;
        bArr[idx] = bv;
        bArr[idx + 1] = bv;
        bArr[idx + 2] = bv;
      }
    }
  }
  ctx.putImageData(colorData, 0, 0);
  bctx.putImageData(bumpData, 0, 0);

  return {
    map: configureTexture(colorCanvas, 4, 3, true),
    bumpMap: configureTexture(bumpCanvas, 6, 4, false),
  };
}

/**
 * Matte dark olive-charcoal mottled plaster interior walls
 */
export function createDarkWallTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(7712);

  ctx.fillStyle = '#151916';
  ctx.fillRect(0, 0, size, size);

  // Subtle organic dark olive / warm charcoal plaster clouds (wrapped seamlessly across edges)
  for (let i = 0; i < 90; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 45 + rand() * 120;
    const pick = rand();
    const innerColor =
      pick < 0.42
        ? 'rgba(38, 46, 36, 0.19)'
        : pick < 0.72
          ? 'rgba(48, 36, 28, 0.16)'
          : 'rgba(8, 11, 9, 0.24)';

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const g = ctx.createRadialGradient(x, y, 4, x, y, r);
        g.addColorStop(0, innerColor);
        g.addColorStop(1, 'rgba(20, 24, 20, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine matte plaster grain (direct ImageData blending)
  const wallImg = ctx.getImageData(0, 0, size, size);
  const wArr = wallImg.data;
  for (let i = 0; i < 14000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const sr = bright ? 255 : 0;
    const sg = bright ? 255 : 0;
    const sb = bright ? 245 : 0;
    const a = bright ? 0.022 : 0.05;
    const invA = 1 - a;
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * size + (x + dx)) * 4;
        wArr[idx] = wArr[idx] * invA + sr * a;
        wArr[idx + 1] = wArr[idx + 1] * invA + sg * a;
        wArr[idx + 2] = wArr[idx + 2] * invA + sb * a;
      }
    }
  }
  ctx.putImageData(wallImg, 0, 0);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Perforated black speaker grille texture
 */
export function createSpeakerGrilleTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1a1c1d';
  ctx.fillRect(0, 0, size, size);

  const step = 8;
  for (let y = 0; y < size; y += step) {
    const offset = (y / step) % 2 === 0 ? 0 : step / 2;
    for (let x = 0; x < size; x += step) {
      ctx.fillStyle = '#070809';
      ctx.beginPath();
      ctx.arc(x + offset, y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return configureTexture(canvas, 3, 2, true);
}

/**
 * Dark studio floor subtle radial falloff texture
 */
export function createStudioFloorTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(9921);

  const g = ctx.createRadialGradient(size / 2, size / 2, 40, size / 2, size / 2, size / 2);
  g.addColorStop(0, '#222526');
  g.addColorStop(0.45, '#151718');
  g.addColorStop(0.85, '#0d0e10');
  g.addColorStop(1, '#090a0b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 40 + rand() * 140;
    const sg = ctx.createRadialGradient(x, y, 2, x, y, r);
    sg.addColorStop(0, rand() > 0.5 ? 'rgba(54, 58, 56, 0.08)' : 'rgba(6, 7, 8, 0.12)');
    sg.addColorStop(1, 'rgba(18, 20, 21, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Softbox hood outer texture with subtle studio branding mark
 */
export function createSoftboxHoodTexture() {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141618';
  ctx.fillRect(0, 0, w, h);

  // Fine ripstop nylon crosshatch
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Subtle silver studio label near bottom edge like the photo
  ctx.fillStyle = 'rgba(210, 214, 218, 0.55)';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STUDIO PRO', w / 2, h - 34);
  ctx.fillStyle = 'rgba(180, 184, 188, 0.35)';
  ctx.font = '11px sans-serif';
  ctx.fillText('SOFTBOX 90×60', w / 2, h - 18);

  return configureTexture(canvas, 1, 1, true);
}
