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

/**
 * Aged pastel mint-green interior plaster for Hall 2 auditorium walls
 */
export function createMintPlasterTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(12041);

  ctx.fillStyle = '#8ec3a6';
  ctx.fillRect(0, 0, size, size);

  // Seamless organic mottled sage/cream/damp patina patches
  for (let i = 0; i < 110; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 34 + rand() * 110;
    const pick = rand();
    const innerColor =
      pick < 0.36
        ? 'rgba(164, 206, 180, 0.22)'
        : pick < 0.68
          ? 'rgba(104, 152, 128, 0.20)'
          : pick < 0.88
            ? 'rgba(196, 198, 176, 0.16)'
            : 'rgba(128, 124, 108, 0.14)';

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const g = ctx.createRadialGradient(x, y, 4, x, y, r);
        g.addColorStop(0, innerColor);
        g.addColorStop(1, 'rgba(142, 195, 166, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Subtle horizontal old paint roller/seam lines
  for (let y = 128; y < size; y += 128) {
    ctx.fillStyle = 'rgba(72, 106, 86, 0.08)';
    ctx.fillRect(0, y, size, 2);
  }

  // Fine plaster speckle (direct ImageData blending)
  const img = ctx.getImageData(0, 0, size, size);
  const arr = img.data;
  for (let i = 0; i < 16000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.48;
    const sr = bright ? 236 : 58;
    const sg = bright ? 242 : 76;
    const sb = bright ? 228 : 64;
    const a = bright ? 0.045 : 0.055;
    const invA = 1 - a;
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * size + (x + dx)) * 4;
        arr[idx] = arr[idx] * invA + sr * a;
        arr[idx + 1] = arr[idx + 1] * invA + sg * a;
        arr[idx + 2] = arr[idx + 2] * invA + sb * a;
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Weathered backstage grey-beige raw lime/concrete plaster with subtle cracks & pockmarks
 */
export function createRawConcreteTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(22317);

  ctx.fillStyle = '#8c8982';
  ctx.fillRect(0, 0, size, size);

  // Seamless damp/aged lime plaster mottling
  for (let i = 0; i < 120; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 30 + rand() * 120;
    const pick = rand();
    const innerColor =
      pick < 0.35
        ? 'rgba(176, 170, 158, 0.22)'
        : pick < 0.68
          ? 'rgba(84, 80, 72, 0.24)'
          : pick < 0.88
            ? 'rgba(136, 122, 102, 0.18)'
            : 'rgba(54, 52, 48, 0.22)';

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const g = ctx.createRadialGradient(x, y, 4, x, y, r);
        g.addColorStop(0, innerColor);
        g.addColorStop(1, 'rgba(140, 137, 130, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Single subtle irregular hairline crack so tiled backstage walls do not look striped
  {
    let x = 185 + rand() * 140;
    let y = rand() * 70;
    ctx.strokeStyle = 'rgba(54, 50, 46, 0.24)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    while (y < size - 60) {
      y += 16 + rand() * 22;
      x += (rand() - 0.5) * 14;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Subtle masonry pits / anchor marks
  for (let p = 0; p < 18; p++) {
    const px = rand() * size;
    const py = rand() * size;
    const pr = 1.2 + rand() * 2.6;
    ctx.fillStyle = rand() > 0.35 ? 'rgba(58, 54, 48, 0.28)' : 'rgba(168, 160, 144, 0.22)';
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rough grain speckle
  const img = ctx.getImageData(0, 0, size, size);
  const arr = img.data;
  for (let i = 0; i < 20000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const sr = bright ? 218 : 42;
    const sg = bright ? 214 : 40;
    const sb = bright ? 204 : 36;
    const a = bright ? 0.055 : 0.075;
    const invA = 1 - a;
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * size + (x + dx)) * 4;
        arr[idx] = arr[idx] * invA + sr * a;
        arr[idx + 1] = arr[idx + 1] * invA + sg * a;
        arr[idx + 2] = arr[idx + 2] * invA + sb * a;
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Off-white aged auditorium plaster ceiling with subtle water-stain patina & panel seams
 */
export function createAgedCeilingTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(33109);

  ctx.fillStyle = '#dcdad2';
  ctx.fillRect(0, 0, size, size);

  // Subtle sheet/panel joints
  ctx.strokeStyle = 'rgba(130, 124, 112, 0.22)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 4; i++) {
    const pos = (i * size) / 4;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();
  }

  // Faint warm tan water-stain rings & aged patches
  for (let i = 0; i < 42; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 24 + rand() * 88;
    const pick = rand();
    const color =
      pick < 0.45
        ? 'rgba(176, 154, 122, 0.16)'
        : pick < 0.78
          ? 'rgba(154, 146, 134, 0.12)'
          : 'rgba(242, 240, 232, 0.18)';
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(220, 218, 210, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine matte plaster grain
  const img = ctx.getImageData(0, 0, size, size);
  const arr = img.data;
  for (let i = 0; i < 12000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const sr = bright ? 250 : 140;
    const sg = bright ? 248 : 134;
    const sb = bright ? 240 : 124;
    const a = bright ? 0.04 : 0.05;
    const invA = 1 - a;
    for (let dy = 0; dy < 2; dy++) {
      for (let dx = 0; dx < 2; dx++) {
        const idx = ((y + dy) * size + (x + dx)) * 4;
        arr[idx] = arr[idx] * invA + sr * a;
        arr[idx + 1] = arr[idx + 1] * invA + sg * a;
        arr[idx + 2] = arr[idx + 2] * invA + sb * a;
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  return configureTexture(canvas, 2, 2, true);
}

/**
 * Dark teal/pine-green painted tongue-and-groove timber boards for Hall 2 backstage ceiling
 */
export function createGreenTimberCeilingTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(44921);

  ctx.fillStyle = '#1d453b';
  ctx.fillRect(0, 0, size, size);

  const plankH = 24;
  for (let y = 0; y < size; y += plankH) {
    const delta = (rand() - 0.5) * 18;
    const r = Math.max(12, Math.min(48, Math.round(29 + delta * 0.6)));
    const g = Math.max(38, Math.min(92, Math.round(69 + delta)));
    const b = Math.max(32, Math.min(82, Math.round(59 + delta * 0.85)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, size, plankH - 2);

    // Subtle wood grain along each board
    for (let s = 0; s < 5; s++) {
      const sy = y + 2 + rand() * (plankH - 6);
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(10, 26, 22, 0.28)' : 'rgba(64, 118, 102, 0.16)';
      ctx.lineWidth = 0.8 + rand() * 1.1;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(size, sy + (rand() - 0.5) * 2);
      ctx.stroke();
    }

    // Dark tongue-and-groove recessed seam
    ctx.fillStyle = 'rgba(8, 18, 15, 0.78)';
    ctx.fillRect(0, y + plankH - 2, size, 2);
    ctx.fillStyle = 'rgba(82, 134, 118, 0.16)';
    ctx.fillRect(0, y, size, 1);
  }

  return configureTexture(canvas, 3, 2, true);
}

/**
 * Weathered natural brown-grey longitudinal wooden floorboards for Hall 2 auditorium floor
 */
export function createWoodFloorboardsTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(55081);

  ctx.fillStyle = '#7b6a56';
  ctx.fillRect(0, 0, size, size);

  const boardCount = 16;
  const boardW = size / boardCount;
  for (let i = 0; i < boardCount; i++) {
    const bx = i * boardW;
    const tone = (rand() - 0.5) * 28;
    const r = Math.max(76, Math.min(162, Math.round(123 + tone)));
    const g = Math.max(66, Math.min(144, Math.round(106 + tone * 0.88)));
    const b = Math.max(52, Math.min(122, Math.round(86 + tone * 0.72)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(bx, 0, boardW - 1.5, size);

    // Subtle transverse plank butt joint
    const jointY = Math.floor(rand() * size);
    ctx.fillStyle = 'rgba(34, 26, 20, 0.5)';
    ctx.fillRect(bx, jointY, boardW, 1.5);

    // Longitudinal grain streaks
    for (let s = 0; s < 10; s++) {
      const sx = bx + 2 + rand() * (boardW - 5);
      ctx.strokeStyle = rand() > 0.45 ? 'rgba(48, 38, 28, 0.2)' : 'rgba(182, 162, 134, 0.14)';
      ctx.lineWidth = 0.8 + rand() * 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.bezierCurveTo(
        sx + (rand() - 0.5) * 4,
        size * 0.33,
        sx + (rand() - 0.5) * 4,
        size * 0.66,
        sx + (rand() - 0.5) * 3,
        size
      );
      ctx.stroke();
    }

    // Dark vertical board seam
    ctx.fillStyle = 'rgba(30, 24, 18, 0.65)';
    ctx.fillRect(bx + boardW - 1.5, 0, 1.5, size);
  }

  return configureTexture(canvas, 4, 3, true);
}

/**
 * Matte dark charcoal-black stage felt/carpet so apron & 6 steps catch soft light cleanly
 */
export function createBlackCarpetTexture() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(66103);

  ctx.fillStyle = '#171819';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 48; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 80;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(42, 44, 46, 0.16)' : 'rgba(8, 9, 10, 0.22)');
    g.addColorStop(1, 'rgba(23, 24, 25, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const colorData = ctx.getImageData(0, 0, size, size);
  const bumpData = bctx.getImageData(0, 0, size, size);
  const cArr = colorData.data;
  const bArr = bumpData.data;
  for (let i = 0; i < 20000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const v = rand();
    const lighter = v > 0.5;
    const sr = lighter ? 48 : 8;
    const sg = lighter ? 50 : 9;
    const sb = lighter ? 52 : 10;
    const a = lighter ? 0.18 : 0.22;
    const invA = 1 - a;
    const bv = Math.floor(88 + v * 84);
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
 * Dense dark-olive / forest-green foliage hedge texture for the freestanding stage backdrop
 */
export function createFoliageTexture() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(77419);

  ctx.fillStyle = '#162210';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, size, size);

  const palette = ['#24391a', '#334d23', '#43612b', '#1c2d14'];
  for (let i = 0; i < 1800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rx = 4 + rand() * 11;
    const ry = 2.2 + rand() * 5.2;
    const angle = rand() * Math.PI * 2;
    const col = palette[Math.floor(rand() * palette.length)];
    const bv = Math.floor(110 + rand() * 135);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    bctx.save();
    bctx.translate(x, y);
    bctx.rotate(angle);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.beginPath();
    bctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    bctx.fill();
    bctx.restore();
  }

  return {
    map: configureTexture(colorCanvas, 1, 1, true),
    bumpMap: configureTexture(bumpCanvas, 1, 1, false),
  };
}

/**
 * Rich varnished dark walnut/mahogany wood for the upright piano, booth paneling, and benches
 */
export function createDarkWoodTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(88771);

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#4d2a18');
  grad.addColorStop(0.5, '#5e341e');
  grad.addColorStop(1, '#3e2012');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    const waveFreq = 0.006 + rand() * 0.004;
    const waveAmp = 1.5 + rand() * 4;
    const phase = rand() * Math.PI * 2;
    const dark = rand() > 0.45;
    const alpha = 0.07 + rand() * 0.14;
    ctx.strokeStyle = dark ? `rgba(22, 9, 4, ${alpha})` : `rgba(132, 76, 40, ${alpha})`;
    ctx.lineWidth = 1 + rand() * 1.8;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 24) {
      const yy = y + Math.sin(x * waveFreq + phase) * waveAmp;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Circular 18-LED TIR lens faceplate matching Free Color P1810 / budget static LED PAR fixtures
 */
export function createFreeColorLedFaceTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#111315';
  ctx.fillRect(0, 0, size, size);

  // Subtle recessed bezel ring
  const rimGrad = ctx.createRadialGradient(cx, cy, size * 0.41, cx, cy, size * 0.49);
  rimGrad.addColorStop(0, '#181a1d');
  rimGrad.addColorStop(0.7, '#262a2e');
  rimGrad.addColorStop(1, '#0c0d0e');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
  ctx.fill();

  // Inner matte black PCB disc
  ctx.fillStyle = '#121417';
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
  ctx.fill();

  // 18 TIR optics: 1 center + 6 inner ring + 11 outer ring (pure neutral white optics)
  const leds = [{ x: cx, y: cy, tint: 'rgba(255, 253, 247, 0.96)' }];
  const innerTints = [
    'rgba(255, 252, 244, 0.95)',
    'rgba(248, 250, 255, 0.95)',
    'rgba(255, 253, 247, 0.96)',
  ];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    leds.push({
      x: cx + Math.cos(a) * 44,
      y: cy + Math.sin(a) * 44,
      tint: innerTints[i % innerTints.length],
    });
  }
  for (let i = 0; i < 11; i++) {
    const a = (i * Math.PI * 2) / 11 + 0.14;
    leds.push({
      x: cx + Math.cos(a) * 84,
      y: cy + Math.sin(a) * 84,
      tint: i % 3 === 0 ? 'rgba(255, 252, 244, 0.95)' : 'rgba(248, 250, 255, 0.95)',
    });
  }

  for (const led of leds) {
    // Chrome outer lens rim
    ctx.fillStyle = '#9aa0a6';
    ctx.beginPath();
    ctx.arc(led.x, led.y, 17, 0, Math.PI * 2);
    ctx.fill();

    // Recessed dark collar
    ctx.fillStyle = '#242629';
    ctx.beginPath();
    ctx.arc(led.x, led.y, 15, 0, Math.PI * 2);
    ctx.fill();

    // Faceted TIR optic glow
    const lg = ctx.createRadialGradient(led.x, led.y, 1.5, led.x, led.y, 14.5);
    lg.addColorStop(0, '#ffffff');
    lg.addColorStop(0.32, led.tint);
    lg.addColorStop(0.72, 'rgba(148, 150, 154, 0.85)');
    lg.addColorStop(1, '#242629');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(led.x, led.y, 14.2, 0, Math.PI * 2);
    ctx.fill();

    // Subtle concentric TIR ring specular
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(led.x, led.y, 8.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Four small corner housing screws
  ctx.fillStyle = '#4f5458';
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 104, cy + Math.sin(a) * 104, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Small white side sticker badge matching Free Color P543/P1810 budget LED PAR fixtures
 */
export function createFreeColorBadgeTexture() {
  const w = 128;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f2f4f7';
  ctx.fillRect(0, 0, w, h);

  // Subtle blue gear/sunburst emblem on left side
  const gx = 28;
  const gy = h / 2;
  ctx.fillStyle = '#2563c9';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.save();
    ctx.translate(gx + Math.cos(a) * 11, gy + Math.sin(a) * 11);
    ctx.rotate(a);
    ctx.fillRect(-3, -2.5, 6, 5);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(gx, gy, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2f4f7';
  ctx.beginPath();
  ctx.arc(gx, gy, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181a1d';
  ctx.font = 'bold 15px sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Free', 48, 22);
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('COLOR', 48, 42);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 16:9 modular LED video wall texture with subtle architectural gradient, tile seams, and pixel pitch grid
 */
export function createLedScreenTexture() {
  const w = 1024;
  const h = 576;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep slate-navy to subtle warm-horizon stage backdrop gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0a1526');
  bg.addColorStop(0.55, '#132844');
  bg.addColorStop(0.84, '#1f3b5c');
  bg.addColorStop(1, '#2b323b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft radial center stage glow & warm horizon accent
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.62, 24, w * 0.5, h * 0.62, w * 0.46);
  glow.addColorStop(0, 'rgba(130, 178, 224, 0.34)');
  glow.addColorStop(0.55, 'rgba(72, 122, 176, 0.16)');
  glow.addColorStop(1, 'rgba(10, 21, 38, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const horizon = ctx.createRadialGradient(w * 0.5, h * 0.96, 12, w * 0.5, h * 0.96, w * 0.38);
  horizon.addColorStop(0, 'rgba(232, 168, 108, 0.32)');
  horizon.addColorStop(0.5, 'rgba(200, 130, 76, 0.1)');
  horizon.addColorStop(1, 'rgba(200, 130, 76, 0)');
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 0, w, h);

  // Fine micro-pixel scanlines for authentic LED pitch look
  ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
  for (let y = 0; y < h; y += 6) {
    ctx.fillRect(0, y, w, 1.5);
  }
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  for (let x = 0; x < w; x += 6) {
    ctx.fillRect(x, 0, 1, h);
  }

  // Modular LED cabinet seam lines (8 columns x 5 rows)
  const cols = 8;
  const rows = 5;
  ctx.strokeStyle = 'rgba(6, 10, 16, 0.42)';
  ctx.lineWidth = 2;
  for (let c = 1; c < cols; c++) {
    const x = Math.round((c * w) / cols);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const y = Math.round((r * h) / rows);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Very subtle inner edge vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, h * 0.32, w * 0.5, h * 0.5, w * 0.62);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(4, 8, 14, 0.45)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  const tex = configureTexture(canvas, 1, 1, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Warm stone-greige / taupe heathered commercial loop carpet inspired by Cathedral Church & UPPERROOM
 */
export function createHeatheredCarpetTexture() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(91427);

  ctx.fillStyle = '#8b867e';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle organic tonal clouding matching commercial heathered carpet tiles
  for (let i = 0; i < 64; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 36 + rand() * 96;
    const pick = rand();
    const col =
      pick < 0.36
        ? 'rgba(156, 150, 141, 0.14)'
        : pick < 0.72
          ? 'rgba(120, 115, 107, 0.14)'
          : 'rgba(163, 157, 147, 0.12)';
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const g = ctx.createRadialGradient(x, y, 4, x, y, r);
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(139, 134, 126, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine woven loop-pile micro-tuft grain in both color and bump maps
  const colorData = ctx.getImageData(0, 0, size, size);
  const bumpData = bctx.getImageData(0, 0, size, size);
  const cArr = colorData.data;
  const bArr = bumpData.data;

  for (let y = 0; y < size; y++) {
    const rowWeave = (y % 4 === 0 ? -5 : y % 2 === 0 ? 3 : 0);
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const colWeave = (x % 3 === 0 ? -4 : 2);
      const tuft = (rand() - 0.5) * 18;
      const delta = tuft + rowWeave + colWeave;
      cArr[idx] = Math.max(85, Math.min(182, cArr[idx] + delta));
      cArr[idx + 1] = Math.max(82, Math.min(176, cArr[idx + 1] + delta * 0.98));
      cArr[idx + 2] = Math.max(76, Math.min(168, cArr[idx + 2] + delta * 0.94));
      const bv = Math.max(60, Math.min(200, Math.round(128 + delta * 2.2)));
      bArr[idx] = bv;
      bArr[idx + 1] = bv;
      bArr[idx + 2] = bv;
    }
  }
  ctx.putImageData(colorData, 0, 0);
  bctx.putImageData(bumpData, 0, 0);

  return {
    map: configureTexture(colorCanvas, 5, 4, true),
    bumpMap: configureTexture(bumpCanvas, 8, 6, false),
  };
}

/**
 * Wide satin-oiled smoked walnut stage & stair planks (12 vertical planks along canvas Y -> world Z)
 */
export function createWalnutPlankTexture() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(73519);

  ctx.fillStyle = '#67452a';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);

  const plankCount = 12;
  const plankW = size / plankCount;

  for (let i = 0; i < plankCount; i++) {
    const px = i * plankW;
    const tone = (rand() - 0.5) * 34; // Spans rich walnut #563820 - #7b5435
    const r = Math.max(82, Math.min(128, Math.round(103 + tone)));
    const g = Math.max(52, Math.min(90, Math.round(69 + tone * 0.72)));
    const b = Math.max(28, Math.min(60, Math.round(42 + tone * 0.52)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(px, 0, plankW - 1.2, size);

    // Subtle board-to-board height variation in bump map
    const bBase = Math.round(126 + (rand() - 0.5) * 20);
    bctx.fillStyle = `rgb(${bBase},${bBase},${bBase})`;
    bctx.fillRect(px, 0, plankW - 1.2, size);

    // Soft wavy dark-espresso & warm-amber cathedral wood grain streaks
    for (let s = 0; s < 16; s++) {
      const sx = px + 2 + rand() * (plankW - 5);
      const isDark = rand() > 0.42;
      const alpha = isDark ? 0.12 + rand() * 0.16 : 0.08 + rand() * 0.12;
      ctx.strokeStyle = isDark
        ? `rgba(34, 19, 10, ${alpha})`
        : `rgba(164, 118, 72, ${alpha})`;
      ctx.lineWidth = 0.7 + rand() * 1.6;
      const sway1 = (rand() - 0.5) * 7;
      const sway2 = (rand() - 0.5) * 7;
      const endX = sx + (rand() - 0.5) * 3;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.bezierCurveTo(sx + sway1, size * 0.34, sx + sway2, size * 0.68, endX, size);
      ctx.stroke();

      bctx.strokeStyle = isDark ? 'rgba(92, 92, 92, 0.38)' : 'rgba(154, 154, 154, 0.25)';
      bctx.lineWidth = 0.8 + rand() * 1.1;
      bctx.beginPath();
      bctx.moveTo(sx, 0);
      bctx.bezierCurveTo(sx + sway1, size * 0.34, sx + sway2, size * 0.68, endX, size);
      bctx.stroke();
    }

    // Staggered transverse butt joint
    const jointY = Math.floor(((i * 0.37 + rand() * 0.25) % 1) * size);
    ctx.fillStyle = 'rgba(24, 14, 8, 0.62)';
    ctx.fillRect(px, jointY, plankW, 1.3);
    bctx.fillStyle = '#383838';
    bctx.fillRect(px, jointY, plankW, 1.5);

    // Crisp dark micro-bevel longitudinal seam
    ctx.fillStyle = 'rgba(24, 14, 8, 0.65)';
    ctx.fillRect(px + plankW - 1.2, 0, 1.2, size);
    bctx.fillStyle = '#303030';
    bctx.fillRect(px + plankW - 1.2, 0, 1.4, size);
  }

  return {
    map: configureTexture(colorCanvas, 3, 3, true),
    bumpMap: configureTexture(bumpCanvas, 3, 3, false),
  };
}

/**
 * Vertical-grain stained walnut paneling for stage vertical fascia & stair risers
 */
export function createWalnutPanelTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(82163);

  ctx.fillStyle = '#54361f';
  ctx.fillRect(0, 0, size, size);

  // Subtle vertical veneer strips / grain bands
  const strips = 8;
  const stripW = size / strips;
  for (let i = 0; i < strips; i++) {
    const sx = i * stripW;
    const tone = (rand() - 0.5) * 20;
    const r = Math.max(66, Math.min(104, Math.round(84 + tone)));
    const g = Math.max(42, Math.min(72, Math.round(54 + tone * 0.72)));
    const b = Math.max(22, Math.min(44, Math.round(31 + tone * 0.5)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(sx, 0, stripW, size);

    for (let s = 0; s < 18; s++) {
      const gx = sx + rand() * stripW;
      const isDark = rand() > 0.44;
      const alpha = 0.08 + rand() * 0.14;
      ctx.strokeStyle = isDark
        ? `rgba(26, 15, 8, ${alpha})`
        : `rgba(138, 96, 58, ${alpha * 0.85})`;
      ctx.lineWidth = 0.8 + rand() * 1.6;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(
        gx + (rand() - 0.5) * 6,
        size * 0.33,
        gx + (rand() - 0.5) * 6,
        size * 0.67,
        gx + (rand() - 0.5) * 3,
        size
      );
      ctx.stroke();
    }

    // Very faint veneer join line
    ctx.fillStyle = 'rgba(22, 12, 6, 0.25)';
    ctx.fillRect(sx + stripW - 1, 0, 1, size);
  }

  return configureTexture(canvas, 2, 1, true);
}

/**
 * Vertical night-sky gradient visible through hall windows in night mode
 */
export function createNightSkyWindowTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const rand = createRng(91247);

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#0a1326');
  grad.addColorStop(0.58, '#13213b');
  grad.addColorStop(0.84, '#1a2b48');
  grad.addColorStop(1.0, '#253048');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle soft horizon haze glow
  const haze = ctx.createRadialGradient(w * 0.5, h * 0.94, 8, w * 0.5, h * 0.94, w * 0.72);
  haze.addColorStop(0, 'rgba(130, 148, 184, 0.20)');
  haze.addColorStop(1, 'rgba(10, 19, 38, 0.0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, w, h);

  // Very subtle distant pinpoint stars in upper half
  for (let i = 0; i < 42; i++) {
    const sx = rand() * w;
    const sy = rand() * h * 0.58;
    const sr = 0.5 + rand() * 1.1;
    const alpha = 0.22 + rand() * 0.45;
    ctx.fillStyle = `rgba(220, 232, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Architectural charcoal-slate blackout roller blind fabric with tight horizontal micro-ribs
 */
export function createBlackoutBlindTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(92319);

  ctx.fillStyle = '#2d3138';
  ctx.fillRect(0, 0, size, size);

  // Horizontal micro-woven roller fabric ribs
  for (let y = 0; y < size; y += 2) {
    const shade = (rand() - 0.5) * 6;
    const light = y % 4 === 0 ? 5 : -4;
    const baseR = Math.round(45 + light + shade);
    const baseG = Math.round(49 + light + shade);
    const baseB = Math.round(56 + light + shade);
    ctx.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
    ctx.fillRect(0, y, size, 1.5);
  }

  // Faint vertical warp threads for matte textile depth
  for (let x = 0; x < size; x += 6) {
    const alpha = 0.04 + rand() * 0.05;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha * 1.3})`;
    ctx.fillRect(x, 0, 1, size);
  }

  return configureTexture(canvas, 2, 4, true);
}

/**
 * Subtle foyer/corridor architectural backdrop behind tall glass double doors
 */
export function createGlassVestibuleTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Neutral corridor depth gradient
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, '#7c828a');
  bg.addColorStop(0.28, '#a4a7aa');
  bg.addColorStop(0.68, '#b4b1aa');
  bg.addColorStop(0.72, '#867e74');
  bg.addColorStop(1.0, '#625b52');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Faint recessed hallway ceiling soffit & side wall perspective lines
  ctx.strokeStyle = 'rgba(55, 58, 64, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.14);
  ctx.lineTo(w * 0.22, h * 0.25);
  ctx.lineTo(w * 0.78, h * 0.25);
  ctx.lineTo(w, h * 0.14);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.25);
  ctx.lineTo(w * 0.22, h * 0.69);
  ctx.moveTo(w * 0.78, h * 0.25);
  ctx.lineTo(w * 0.78, h * 0.69);
  ctx.stroke();

  // Soft distant corridor ceiling light wash
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.24, 6, w * 0.5, h * 0.28, w * 0.44);
  glow.addColorStop(0, 'rgba(255, 248, 232, 0.36)');
  glow.addColorStop(1, 'rgba(255, 248, 232, 0.0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h * 0.72);

  // Subtle diagonal glass reflection streak
  ctx.save();
  const streak = ctx.createLinearGradient(0, h * 0.15, w * 0.9, h * 0.65);
  streak.addColorStop(0.0, 'rgba(255,255,255,0.0)');
  streak.addColorStop(0.45, 'rgba(255,255,255,0.14)');
  streak.addColorStop(0.55, 'rgba(255,255,255,0.06)');
  streak.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = streak;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  return configureTexture(canvas, 1, 1, true);
}

/**
 * 16:9 dark LED video wall standby screen displayed when powered ON without a YouTube URL
 */
export function createLedStandbyTexture() {
  const w = 1024;
  const h = 576;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep matte-charcoal LED cabinet base
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.62);
  grad.addColorStop(0, '#181e28');
  grad.addColorStop(1, '#0f1319');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle modular 8 x 5 LED cabinet seam grid
  const cols = 8;
  const rows = 5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.055)';
  ctx.lineWidth = 1.5;
  for (let c = 1; c < cols; c++) {
    const x = (c * w) / cols;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const y = (r * h) / rows;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Minimalist centered icon + standby label
  ctx.strokeStyle = 'rgba(214, 152, 92, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(w / 2 - 42, h / 2 - 76, 84, 52);

  ctx.fillStyle = 'rgba(232, 186, 138, 0.85)';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 10, h / 2 - 61);
  ctx.lineTo(w / 2 + 15, h / 2 - 50);
  ctx.lineTo(w / 2 - 10, h / 2 - 39);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(235, 232, 226, 0.88)';
  ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LED 16:9 · Вставьте ссылку YouTube', w / 2, h / 2 + 18);

  ctx.fillStyle = 'rgba(167, 161, 150, 0.65)';
  ctx.font = '400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif';
  ctx.fillText('Управление в панели справа', w / 2, h / 2 + 54);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Seamless organic desaturated meadow grass & soil PBR textures for exterior 3D terrain
 */
export function createGroundTerrainTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(91207);

  ctx.fillStyle = '#4b5c34';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Tile-friendly mottled meadow grass / dry soil / clover patches (wrap across edges)
  const patchPalette = [
    [62, 77, 44, 0.24], // #3e4d2c deep grass
    [90, 103, 60, 0.22], // #5a673c sun-warmed meadow
    [72, 86, 48, 0.2],
    [82, 78, 52, 0.14], // subtle dry earth tone
  ];
  for (let i = 0; i < 85; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 28 + rand() * 88;
    const [pr, pg, pb, pa] = patchPalette[Math.floor(rand() * patchPalette.length)];
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const px = cx + ox;
        const py = cy + oy;
        if (px < -r || px > size + r || py < -r || py > size + r) continue;
        const g = ctx.createRadialGradient(px, py, 4, px, py, r);
        g.addColorStop(0, `rgba(${pr},${pg},${pb},${pa})`);
        g.addColorStop(1, `rgba(${pr},${pg},${pb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine organic blade/grain speckle in both albedo & bump
  const cImg = ctx.getImageData(0, 0, size, size);
  const bImg = bctx.getImageData(0, 0, size, size);
  const cArr = cImg.data;
  const bArr = bImg.data;
  for (let i = 0; i < 24000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.48;
    const sr = bright ? 116 : 44;
    const sg = bright ? 132 : 52;
    const sb = bright ? 74 : 28;
    const a = 0.08 + rand() * 0.12;
    const invA = 1 - a;
    const bv = Math.floor(bright ? 140 + rand() * 85 : 55 + rand() * 65);
    const idx = (y * size + x) * 4;
    cArr[idx] = cArr[idx] * invA + sr * a;
    cArr[idx + 1] = cArr[idx + 1] * invA + sg * a;
    cArr[idx + 2] = cArr[idx + 2] * invA + sb * a;
    bArr[idx] = bv;
    bArr[idx + 1] = bv;
    bArr[idx + 2] = bv;
    const idx2 = idx + 4;
    cArr[idx2] = cArr[idx2] * invA + sr * a * 0.6;
    cArr[idx2 + 1] = cArr[idx2 + 1] * invA + sg * a * 0.6;
    cArr[idx2 + 2] = cArr[idx2 + 2] * invA + sb * a * 0.6;
  }
  ctx.putImageData(cImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, 26, 26, true),
    bumpMap: configureTexture(bumpCanvas, 26, 26, false),
  };
}

/**
 * Warm light-neutral architectural concrete paver slab grid for exterior courtyard apron
 */
export function createCourtyardPavingTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const rand = createRng(73411);

  ctx.fillStyle = '#a8a49b';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#929292';
  bctx.fillRect(0, 0, size, size);

  const cols = 4;
  const rows = 4;
  const cw = size / cols;
  const ch = size / rows;
  const gap = 3;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 1 ? cw * 0.5 : 0;
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * ch;
      const d = (rand() - 0.5) * 18;
      const cr = Math.round(168 + d);
      const cg = Math.round(164 + d * 0.96);
      const cb = Math.round(155 + d * 0.92);
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.fillRect(x + gap * 0.5, y + gap * 0.5, cw - gap, ch - gap);

      const bd = Math.round(146 + (rand() - 0.5) * 18);
      bctx.fillStyle = `rgb(${bd},${bd},${bd})`;
      bctx.fillRect(x + gap * 0.5, y + gap * 0.5, cw - gap, ch - gap);
    }
  }

  // Crisp recessed mortar joints
  ctx.fillStyle = 'rgba(72, 68, 62, 0.52)';
  bctx.fillStyle = '#2e2e2e';
  for (let r = 0; r < rows; r++) {
    const y = r * ch;
    ctx.fillRect(0, y - 1, size, 2.5);
    bctx.fillRect(0, y - 1, size, 3);
    const offset = r % 2 === 1 ? cw * 0.5 : 0;
    for (let c = 0; c <= cols; c++) {
      const x = (c * cw + offset) % size;
      ctx.fillRect(x - 1, y, 2.5, ch);
      bctx.fillRect(x - 1, y, 3, ch);
    }
  }

  // Subtle concrete aggregate micro-speckle
  const cImg = ctx.getImageData(0, 0, size, size);
  const bImg = bctx.getImageData(0, 0, size, size);
  const cArr = cImg.data;
  const bArr = bImg.data;
  for (let i = 0; i < 16000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const v = bright ? 212 : 98;
    const a = 0.06;
    const invA = 1 - a;
    const idx = (y * size + x) * 4;
    cArr[idx] = cArr[idx] * invA + v * a;
    cArr[idx + 1] = cArr[idx + 1] * invA + v * a;
    cArr[idx + 2] = cArr[idx + 2] * invA + (v - 4) * a;
    bArr[idx] = bright ? 168 : 112;
    bArr[idx + 1] = bArr[idx];
    bArr[idx + 2] = bArr[idx];
  }
  ctx.putImageData(cImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, 7, 5, true),
    bumpMap: configureTexture(bumpCanvas, 7, 5, false),
  };
}

/**
 * Smooth radial cosine fade alpha map (opaque inside r=0.48, fades to black by r=0.98)
 * used to blend the outer 3D meadow ring seamlessly into the 360° HDRI horizon.
 */
export function createHorizonFadeAlphaMap() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x + 0.5 - half) / half;
      const dy = (y + 0.5 - half) / half;
      const r = Math.hypot(dx, dy);
      let alpha = 1;
      if (r >= 0.98) {
        alpha = 0;
      } else if (r > 0.48) {
        const t = (r - 0.48) / (0.98 - 0.48);
        alpha = 0.5 * (1 + Math.cos(Math.PI * t));
      }
      const v = Math.round(alpha * 255);
      const idx = (y * size + x) * 4;
      data[idx] = v;
      data[idx + 1] = v;
      data[idx + 2] = v;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Baked minimalist off-white plaster wall texture for the stencil-portal foyer interior
 */
export function createFoyerWallTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(61423);

  // Soft vertical illumination gradient (brighter under ceiling LED, gentler near floor)
  const vGrad = ctx.createLinearGradient(0, 0, 0, size);
  vGrad.addColorStop(0.0, '#d8d5ce');
  vGrad.addColorStop(0.16, '#f2f0eb');
  vGrad.addColorStop(0.62, '#ebe8e1');
  vGrad.addColorStop(0.92, '#d5d0c7');
  vGrad.addColorStop(1.0, '#b9b3a8');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, size, size);

  // Soft ceiling-fixture glow wash centered in upper third
  const glow = ctx.createRadialGradient(size * 0.5, size * 0.24, 14, size * 0.5, size * 0.28, size * 0.56);
  glow.addColorStop(0.0, 'rgba(255, 251, 240, 0.34)');
  glow.addColorStop(0.55, 'rgba(255, 248, 232, 0.10)');
  glow.addColorStop(1.0, 'rgba(255, 248, 232, 0.0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // Corner ambient occlusion shading along left, right, and top edges
  const leftAO = ctx.createLinearGradient(0, 0, size * 0.22, 0);
  leftAO.addColorStop(0.0, 'rgba(54, 48, 42, 0.28)');
  leftAO.addColorStop(1.0, 'rgba(54, 48, 42, 0.0)');
  ctx.fillStyle = leftAO;
  ctx.fillRect(0, 0, size * 0.22, size);

  const rightAO = ctx.createLinearGradient(size, 0, size * 0.78, 0);
  rightAO.addColorStop(0.0, 'rgba(54, 48, 42, 0.28)');
  rightAO.addColorStop(1.0, 'rgba(54, 48, 42, 0.0)');
  ctx.fillStyle = rightAO;
  ctx.fillRect(size * 0.78, 0, size * 0.22, size);

  const topAO = ctx.createLinearGradient(0, 0, 0, size * 0.14);
  topAO.addColorStop(0.0, 'rgba(58, 52, 46, 0.24)');
  topAO.addColorStop(1.0, 'rgba(58, 52, 46, 0.0)');
  ctx.fillStyle = topAO;
  ctx.fillRect(0, 0, size, size * 0.14);

  // Fine matte plaster micro-speckle
  const img = ctx.getImageData(0, 0, size, size);
  const arr = img.data;
  for (let i = 0; i < 10000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const v = bright ? 250 : 168;
    const a = 0.04;
    const invA = 1 - a;
    const idx = (y * size + x) * 4;
    arr[idx] = arr[idx] * invA + v * a;
    arr[idx + 1] = arr[idx + 1] * invA + v * a;
    arr[idx + 2] = arr[idx + 2] * invA + (v - 4) * a;
  }
  ctx.putImageData(img, 0, 0);

  // Crisp muted architectural baseboard band along bottom 4%
  const baseH = Math.round(size * 0.04);
  ctx.fillStyle = '#8b857c';
  ctx.fillRect(0, size - baseH, size, baseH);
  ctx.fillStyle = 'rgba(255, 252, 245, 0.22)';
  ctx.fillRect(0, size - baseH, size, 2);

  const tex = configureTexture(canvas, 1, 1, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Baked warm-stone large-tile floor texture (4x4 grid + perimeter AO) for the stencil-portal foyer
 */
export function createFoyerFloorTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(62819);

  ctx.fillStyle = '#a8a196';
  ctx.fillRect(0, 0, size, size);

  const cols = 4;
  const rows = 4;
  const tw = size / cols;
  const th = size / rows;
  const gap = 4;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * tw;
      const y = r * th;
      const d = (rand() - 0.5) * 18;
      const cr = Math.round(203 + d);
      const cg = Math.round(197 + d * 0.96);
      const cb = Math.round(188 + d * 0.92);
      ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctx.fillRect(x + gap * 0.5, y + gap * 0.5, tw - gap, th - gap);

      // Subtle stone/terrazzo sheen gradient per tile
      const tg = ctx.createLinearGradient(x, y, x + tw, y + th);
      tg.addColorStop(0.0, 'rgba(255, 252, 245, 0.08)');
      tg.addColorStop(1.0, 'rgba(72, 66, 58, 0.06)');
      ctx.fillStyle = tg;
      ctx.fillRect(x + gap * 0.5, y + gap * 0.5, tw - gap, th - gap);
    }
  }

  // Fine terrazzo aggregate flecks
  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const bright = rand() > 0.52;
    const r = 0.7 + rand() * 1.6;
    ctx.fillStyle = bright
      ? `rgba(242, 238, 230, ${0.14 + rand() * 0.16})`
      : `rgba(116, 108, 98, ${0.12 + rand() * 0.16})`;
    ctx.fillRect(x, y, r, r);
  }

  // Crisp subtle grout lines
  ctx.fillStyle = 'rgba(92, 86, 78, 0.55)';
  for (let i = 1; i < cols; i++) {
    ctx.fillRect(i * tw - 1.5, 0, 3, size);
  }
  for (let i = 1; i < rows; i++) {
    ctx.fillRect(0, i * th - 1.5, size, 3);
  }

  // Soft overhead lobby light pool in center
  const pool = ctx.createRadialGradient(size * 0.5, size * 0.5, 18, size * 0.5, size * 0.5, size * 0.52);
  pool.addColorStop(0.0, 'rgba(255, 250, 238, 0.24)');
  pool.addColorStop(1.0, 'rgba(255, 250, 238, 0.0)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, size, size);

  // Soft perimeter wall AO around all 4 edges
  const aoSpan = size * 0.18;
  const aoStops = [
    ctx.createLinearGradient(0, 0, aoSpan, 0),
    ctx.createLinearGradient(size, 0, size - aoSpan, 0),
    ctx.createLinearGradient(0, 0, 0, aoSpan),
    ctx.createLinearGradient(0, size, 0, size - aoSpan),
  ];
  for (const g of aoStops) {
    g.addColorStop(0.0, 'rgba(42, 38, 32, 0.34)');
    g.addColorStop(1.0, 'rgba(42, 38, 32, 0.0)');
  }
  ctx.fillStyle = aoStops[0];
  ctx.fillRect(0, 0, aoSpan, size);
  ctx.fillStyle = aoStops[1];
  ctx.fillRect(size - aoSpan, 0, aoSpan, size);
  ctx.fillStyle = aoStops[2];
  ctx.fillRect(0, 0, size, aoSpan);
  ctx.fillStyle = aoStops[3];
  ctx.fillRect(0, size - aoSpan, size, aoSpan);

  const tex = configureTexture(canvas, 1, 1, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Baked matte off-white ceiling texture with soft central LED wash for the stencil-portal foyer
 */
export function createFoyerCeilingTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createRng(63907);

  ctx.fillStyle = '#eceae4';
  ctx.fillRect(0, 0, size, size);

  // Subtle soft perimeter ceiling AO
  const ao = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.18, size * 0.5, size * 0.5, size * 0.72);
  ao.addColorStop(0.0, 'rgba(255, 251, 242, 0.34)');
  ao.addColorStop(0.55, 'rgba(232, 228, 220, 0.05)');
  ao.addColorStop(1.0, 'rgba(92, 86, 78, 0.28)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, 0, size, size);

  // Fine matte plaster grain
  const img = ctx.getImageData(0, 0, size, size);
  const arr = img.data;
  for (let i = 0; i < 6000; i++) {
    const x = Math.floor(rand() * (size - 1));
    const y = Math.floor(rand() * (size - 1));
    const bright = rand() > 0.5;
    const v = bright ? 250 : 184;
    const a = 0.035;
    const invA = 1 - a;
    const idx = (y * size + x) * 4;
    arr[idx] = arr[idx] * invA + v * a;
    arr[idx + 1] = arr[idx + 1] * invA + v * a;
    arr[idx + 2] = arr[idx + 2] * invA + (v - 2) * a;
  }
  ctx.putImageData(img, 0, 0);

  const tex = configureTexture(canvas, 1, 1, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Seamless acoustic velvet / molton stage backdrop drapery PBR textures (map, bumpMap, roughnessMap)
 */
export function createStageCurtainTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const rand = createRng(91823);

  // Base deep charcoal acoustic velvet/molton
  ctx.fillStyle = '#1d2023';
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  rctx.fillStyle = 'rgb(224,224,224)';
  rctx.fillRect(0, 0, size, size);

  // Gentle organic tonal mottling (#171a1d - #262a2f) wrapped seamlessly across edges
  for (let i = 0; i < 85; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 36 + rand() * 96;
    const lighter = rand() > 0.48;
    const col = lighter ? 'rgba(38, 42, 47, 0.22)' : 'rgba(20, 23, 26, 0.24)';
    const rVal = lighter ? 'rgba(204, 204, 204, 0.16)' : 'rgba(242, 242, 242, 0.18)';

    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const g = ctx.createRadialGradient(x, y, 2, x, y, r);
        g.addColorStop(0, col);
        g.addColorStop(1, 'rgba(29, 32, 35, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        const rg = rctx.createRadialGradient(x, y, 2, x, y, r);
        rg.addColorStop(0, rVal);
        rg.addColorStop(1, 'rgba(224, 224, 224, 0)');
        rctx.fillStyle = rg;
        rctx.beginPath();
        rctx.arc(x, y, r, 0, Math.PI * 2);
        rctx.fill();
      }
    }
  }

  // Subtle vertical woven yarn striations & vertical micro-creases
  for (let x = 0; x < size; x += 2) {
    const wave = Math.sin(x * 0.14) * 0.35 + (rand() - 0.5) * 0.85;
    const bright = wave > 0;
    ctx.fillStyle = bright
      ? `rgba(48, 53, 59, ${(0.04 + Math.abs(wave) * 0.08).toFixed(3)})`
      : `rgba(14, 16, 19, ${(0.05 + Math.abs(wave) * 0.09).toFixed(3)})`;
    ctx.fillRect(x, 0, 1.5, size);

    const bVal = Math.round(128 + wave * 28);
    bctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bctx.fillRect(x, 0, 1.5, size);
  }

  // Fine high-frequency warp/weft & diagonal twill nap grain
  const cImg = ctx.getImageData(0, 0, size, size);
  const bImg = bctx.getImageData(0, 0, size, size);
  const rImg = rctx.getImageData(0, 0, size, size);
  const cData = cImg.data;
  const bData = bImg.data;
  const rData = rImg.data;

  for (let y = 0; y < size; y++) {
    const weftRow = (y % 4 === 0 ? 1 : -0.6) * 0.5;
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const warpCol = (x % 4 === 0 ? 1 : -0.5) * 0.5;
      const twill = Math.sin(((x + y) * Math.PI * 2) / 8) * 0.45;
      const grain = (rand() - 0.5) * 0.9;
      const weave = warpCol + weftRow + twill * 0.65 + grain * 0.45;

      cData[idx] = Math.max(12, Math.min(54, cData[idx] + weave * 5.2));
      cData[idx + 1] = Math.max(14, Math.min(58, cData[idx + 1] + weave * 5.5));
      cData[idx + 2] = Math.max(16, Math.min(62, cData[idx + 2] + weave * 5.8));

      const bv = Math.max(20, Math.min(240, bData[idx] + weave * 34));
      bData[idx] = bv;
      bData[idx + 1] = bv;
      bData[idx + 2] = bv;

      const rv = Math.max(200, Math.min(245, rData[idx] - weave * 14 + grain * 8));
      rData[idx] = rv;
      rData[idx + 1] = rv;
      rData[idx + 2] = rv;
    }
  }
  ctx.putImageData(cImg, 0, 0);
  bctx.putImageData(bImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, 6, 3, true),
    bumpMap: configureTexture(bumpCanvas, 6, 3, false),
    roughnessMap: configureTexture(roughCanvas, 6, 3, false),
  };
}

/**
 * Sleek 16:9 dark matte-charcoal TV standby texture (no modular LED grid)
 */
export function createTvStandbyTexture() {
  const w = 1024;
  const h = 576;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep matte-charcoal OLED-like standby screen
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.48, 36, w * 0.5, h * 0.5, w * 0.64);
  grad.addColorStop(0, '#1a2029');
  grad.addColorStop(0.65, '#11151b');
  grad.addColorStop(1, '#090b0f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient warm center glow behind play icon
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.42, 220);
  glow.addColorStop(0, 'rgba(214, 152, 92, 0.14)');
  glow.addColorStop(1, 'rgba(214, 152, 92, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Minimalist rounded play-frame icon
  const fx = w / 2 - 46;
  const fy = h / 2 - 82;
  const fw = 92;
  const fh = 58;
  const fr = 12;
  ctx.strokeStyle = 'rgba(214, 152, 92, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(fx + fr, fy);
  ctx.lineTo(fx + fw - fr, fy);
  ctx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + fr);
  ctx.lineTo(fx + fw, fy + fh - fr);
  ctx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - fr, fy + fh);
  ctx.lineTo(fx + fr, fy + fh);
  ctx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - fr);
  ctx.lineTo(fx, fy + fr);
  ctx.quadraticCurveTo(fx, fy, fx + fr, fy);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = 'rgba(232, 186, 138, 0.9)';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 11, fy + 16);
  ctx.lineTo(w / 2 + 16, fy + fh / 2);
  ctx.lineTo(w / 2 - 11, fy + fh - 16);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(240, 236, 230, 0.92)';
  ctx.font = '600 29px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ТВ 16:9 · Вставьте ссылку YouTube', w / 2, h / 2 + 20);

  ctx.fillStyle = 'rgba(170, 164, 154, 0.72)';
  ctx.font = '400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif';
  ctx.fillText('Управление в панели справа', w / 2, h / 2 + 56);

  const tex = configureTexture(canvas, 1, 1, true);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * Procedural 3D booth screen & console deck textures for Chamber Hall FOH booth:
 * freeshow, lighting, atem, multiview, ytmusic (512x288) and x32 (768x512).
 */
export function createBoothScreenTextures() {
  function makeTex(w, h, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    draw(ctx, w, h);
    const tex = configureTexture(canvas, 1, 1, true);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  // 1. FreeShow
  const freeshow = makeTex(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#191923';
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = '#12121a';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillStyle = '#f0008c';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('FreeShow', 10, 16);
    ['Проект', 'Песни', 'Фоны', 'Вывод'].forEach((lbl, i) => {
      ctx.fillStyle = i === 1 ? '#ffffff' : '#8a8aa0';
      ctx.font = '10px sans-serif';
      ctx.fillText(lbl, 86 + i * 48, 15);
    });

    // Left show list
    ctx.fillStyle = '#20202d';
    ctx.fillRect(0, 24, 108, h - 24);
    const shows = ['Добро пожаловать', 'Ты — наш Господь', 'Благодать Твоя', 'Псалом 22', 'Фоны'];
    shows.forEach((s, i) => {
      ctx.fillStyle = i === 1 ? '#362140' : 'transparent';
      ctx.fillRect(4, 34 + i * 28, 100, 22);
      if (i === 1) {
        ctx.fillStyle = '#f0008c';
        ctx.fillRect(4, 34 + i * 28, 3, 22);
      }
      ctx.fillStyle = i === 1 ? '#fff' : '#b4b4c8';
      ctx.font = '9px sans-serif';
      ctx.fillText(s, 12, 48 + i * 28);
    });

    // Center lyric slide grid
    const colors = ['#2b3b55', '#4b2545', '#2a4a43', '#493622', '#263052', '#3d2554'];
    const labels = ['ТИТУЛ', 'КУПЛЕТ 1', 'ПРИПЕВ', 'КУПЛЕТ 2', 'БРИДЖ', 'ФИНАЛ'];
    for (let i = 0; i < 6; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const sx = 120 + col * 116;
      const sy = 36 + row * 78;
      ctx.fillStyle = colors[i];
      roundRect(ctx, sx, sy, 108, 66, 5);
      ctx.fill();
      if (i === 2) {
        ctx.strokeStyle = '#f0008c';
        ctx.lineWidth = 3;
        roundRect(ctx, sx, sy, 108, 66, 5);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(sx, sy, 108, 14);
      ctx.fillStyle = '#ffd1ea';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText(labels[i], sx + 6, sy + 10);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '9px sans-serif';
      ctx.fillText('Ты достоин славы', sx + 10, sy + 36);
      ctx.fillText('и хвалы вовек', sx + 10, sy + 49);
    }

    // Right live output
    ctx.fillStyle = '#12121a';
    ctx.fillRect(356, 24, 156, h - 24);
    ctx.fillStyle = '#ff4eb3';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('LIVE OUTPUT', 368, 42);
    const outG = ctx.createLinearGradient(366, 50, 502, 128);
    outG.addColorStop(0, '#301438');
    outG.addColorStop(1, '#123047');
    ctx.fillStyle = outG;
    roundRect(ctx, 366, 50, 136, 78, 4);
    ctx.fill();
    ctx.strokeStyle = '#f0008c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ТЫ ДОСТОИН', 434, 86);
    ctx.fillText('СЛАВЫ И ХВАЛЫ', 434, 101);
    ctx.textAlign = 'left';

    // Clear buttons
    ['ВСЁ', 'ФОН', 'ТЕКСТ'].forEach((lbl, i) => {
      ctx.fillStyle = i === 0 ? '#7c2348' : '#2a2a3b';
      roundRect(ctx, 366 + i * 47, 140, 42, 22, 4);
      ctx.fill();
      ctx.fillStyle = '#f5d7e8';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText(lbl, 376 + i * 47, 154);
    });
  });

  // 2. Lighting & Softboxes controller
  const lighting = makeTex(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#13161c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1c202a';
    ctx.fillRect(0, 0, w, 24);
    ctx.fillStyle = '#ffb870';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('LIGHTKEY · DMX CONSOLE', 10, 16);

    // Top scene cue pads
    const pads = [
      ['ЗАЛ', '#6b7280'],
      ['ПОКЛОН.', '#6d28d9'],
      ['ПРОПОВ.', '#d97706'],
      ['ЗАКАТ', '#c2410c'],
      ['ВОЛНА', '#0284c7'],
      ['BLACKOUT', '#991b1b'],
    ];
    pads.forEach(([lbl, col], i) => {
      const px = 12 + i * 54;
      ctx.fillStyle = col;
      roundRect(ctx, px, 34, 48, 34, 5);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText(lbl, px + 5, 54);
    });

    // Stage visualizer box top-right
    ctx.fillStyle = '#0d1016';
    roundRect(ctx, 346, 34, 154, 74, 5);
    ctx.fill();
    ctx.strokeStyle = '#2d3545';
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    [372, 412, 452, 482].forEach((cx) => {
      ctx.beginPath();
      ctx.arc(cx, 54, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    const ledCols = ['#3b82f6', '#a855f7', '#a855f7', '#3b82f6'];
    [368, 396, 444, 472].forEach((cx, i) => {
      ctx.fillStyle = ledCols[i];
      ctx.beginPath();
      ctx.arc(cx, 84, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(417, 74, 6, 20);
    ctx.fillRect(411, 80, 18, 5);

    // Fader bank
    const faders = [
      { lbl: 'ДЕЖ', lvl: 0.9, col: '#f8fafc' },
      { lbl: 'СЦЕН', lvl: 0.72, col: '#ffcf91' },
      { lbl: 'СТЕН', lvl: 0.55, col: '#bfe0ff' },
      { lbl: 'КРЕСТ', lvl: 0.8, col: '#ffb870' },
      { lbl: 'ВЛ', lvl: 0.88, col: '#3b82f6' },
      { lbl: 'ВП', lvl: 0.88, col: '#a855f7' },
      { lbl: 'НЛ', lvl: 0.76, col: '#a855f7' },
      { lbl: 'НП', lvl: 0.76, col: '#3b82f6' },
    ];
    faders.forEach((f, i) => {
      const fx = 22 + i * 58;
      ctx.fillStyle = '#1b202b';
      roundRect(ctx, fx, 118, 48, 154, 5);
      ctx.fill();
      ctx.fillStyle = '#0c0f14';
      ctx.fillRect(fx + 21, 132, 6, 108);
      const fillH = Math.round(f.lvl * 108);
      ctx.fillStyle = f.col;
      ctx.fillRect(fx + 21, 240 - fillH, 6, fillH);
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(fx + 11, 234 - fillH, 26, 12);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 8.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(f.lbl, fx + 24, 260);
      ctx.textAlign = 'left';
    });
  });

  // 3. ATEM Software Control + OBS Split
  const atem = makeTex(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#1a1c20';
    ctx.fillRect(0, 0, w, h);

    // Left half: ATEM Software Control
    ctx.fillStyle = '#25282e';
    ctx.fillRect(0, 0, 262, h);
    ctx.fillStyle = '#121417';
    ctx.fillRect(0, 0, 262, 22);
    ctx.fillStyle = '#e5e7eb';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('ATEM Software Control', 8, 15);

    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 8.5px sans-serif';
    ctx.fillText('PROGRAM', 10, 42);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 0 ? '#dc2626' : '#3a3e46';
      roundRect(ctx, 10 + i * 32, 50, 28, 30, 3);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(String(i + 1), 21 + i * 32, 68);
    }

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 8.5px sans-serif';
    ctx.fillText('PREVIEW', 10, 104);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 1 ? '#16a34a' : '#3a3e46';
      roundRect(ctx, 10 + i * 32, 112, 28, 30, 3);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(String(i + 1), 21 + i * 32, 130);
    }

    // CUT / AUTO + T-Bar
    ctx.fillStyle = '#52525b';
    roundRect(ctx, 10, 168, 72, 36, 4);
    ctx.fill();
    roundRect(ctx, 90, 168, 72, 36, 4);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('CUT', 33, 190);
    ctx.fillText('AUTO', 108, 190);

    // T-Bar slot
    ctx.fillStyle = '#111216';
    roundRect(ctx, 212, 46, 28, 174, 4);
    ctx.fill();
    ctx.fillStyle = '#d4d4d8';
    roundRect(ctx, 206, 152, 40, 18, 3);
    ctx.fill();

    // Right half: OBS Studio
    ctx.fillStyle = '#1c1f26';
    ctx.fillRect(264, 0, 248, h);
    ctx.fillStyle = '#111318';
    ctx.fillRect(264, 0, 248, 22);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('OBS Studio · Stream / Rec', 274, 15);

    // Mini OBS preview
    ctx.fillStyle = '#0c0d10';
    ctx.fillRect(274, 30, 226, 114);
    ctx.fillStyle = '#334155';
    ctx.fillRect(298, 52, 178, 70);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(383, 62, 8, 42);
    ctx.fillRect(374, 72, 26, 7);

    // Audio mixer bars
    ctx.fillStyle = '#252932';
    ctx.fillRect(274, 154, 128, 122);
    [0.72, 0.45, 0.6].forEach((lvl, i) => {
      const y = 172 + i * 32;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '8px sans-serif';
      ctx.fillText(['X32 Main', 'YT Music', 'Mic Hall'][i], 282, y);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(282, y + 6, 108, 8);
      ctx.fillStyle = i === 0 ? '#22c55e' : '#10b981';
      ctx.fillRect(282, y + 6, Math.round(lvl * 108), 8);
    });

    // Stream / Record buttons
    ctx.fillStyle = '#dc2626';
    roundRect(ctx, 412, 158, 90, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#991b1b';
    roundRect(ctx, 412, 194, 90, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('● LIVE 00:42', 420, 175);
    ctx.fillText('● REC  00:42', 420, 211);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '8px sans-serif';
    ctx.fillText('6000 kbps · 60fps', 414, 240);
  });

  // 4. ATEM Multiview 2+8 grid
  const multiview = makeTex(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#0b0c0e';
    ctx.fillRect(0, 0, w, h);

    // Top PREVIEW (green border) & PROGRAM (red border)
    const drawTile = (x, y, tw, th, label, borderCol, bgA, bgB, hasMeters = true) => {
      const g = ctx.createLinearGradient(x, y, x + tw, y + th);
      g.addColorStop(0, bgA);
      g.addColorStop(1, bgB);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, tw, th);
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = borderCol === '#3f3f46' ? 1.5 : 3;
      ctx.strokeRect(x + 1, y + 1, tw - 2, th - 2);
      ctx.fillStyle = 'rgba(0,0,0,0.68)';
      ctx.fillRect(x + tw * 0.25, y + th - 20, tw * 0.5, 16);
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${th > 90 ? 11 : 8}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x + tw / 2, y + th - 8);
      ctx.textAlign = 'left';
      if (hasMeters) {
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(x + 6, y + th * 0.45, 4, th * 0.35);
        ctx.fillStyle = '#eab308';
        ctx.fillRect(x + 6, y + th * 0.32, 4, th * 0.13);
      }
    };

    drawTile(6, 6, 246, 134, 'PREVIEW · CAM 2', '#22c55e', '#1e293b', '#0f172a');
    drawTile(260, 6, 246, 134, 'PROGRAM · CAM 1', '#ef4444', '#2e241b', '#14171a');

    // Bottom 2x4 tiles
    const tiles = [
      ['CAM 1', '#ef4444', '#2e241b', '#14171a'],
      ['CAM 2', '#22c55e', '#1e293b', '#0f172a'],
      ['CAM 3', '#3f3f46', '#1f2933', '#111827'],
      ['CAM 4', '#3f3f46', '#281f2d', '#14101a'],
      ['FREESHOW', '#3f3f46', '#3d153e', '#162447'],
      ['YT MUSIC', '#3f3f46', '#3d1212', '#171717'],
      ['BARS', '#3f3f46', '#1d4ed8', '#be185d'],
      ['BLACK', '#3f3f46', '#050505', '#000000'],
    ];
    tiles.forEach(([lbl, brd, c1, c2], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const tx = 6 + col * 126;
      const ty = 148 + row * 68;
      drawTile(tx, ty, 122, 62, lbl, brd, c1, c2, i < 6);
    });
  });

  // 5. YouTube Music
  const ytmusic = makeTex(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#070707';
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = '#ff0000';
    ctx.beginPath();
    ctx.arc(20, 18, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('Music', 34, 22);
    ctx.fillStyle = '#1f1f1f';
    roundRect(ctx, 130, 8, 220, 20, 10);
    ctx.fill();
    ctx.fillStyle = '#737373';
    ctx.font = '9px sans-serif';
    ctx.fillText('Поиск треков и плейлистов…', 144, 21);

    // Album artwork left
    const artG = ctx.createLinearGradient(28, 46, 226, 226);
    artG.addColorStop(0, '#991b1b');
    artG.addColorStop(0.5, '#7e22ce');
    artG.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = artG;
    roundRect(ctx, 28, 46, 186, 182, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WORSHIP', 121, 130);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.font = '11px sans-serif';
    ctx.fillText('AMBIENT PAD', 121, 150);
    ctx.textAlign = 'left';

    // Queue right
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('ДАЛЕЕ В ОЧЕРЕДИ', 240, 58);
    const tracks = [
      '01 · Warm Pad (Key C)',
      '02 · Свет Твоей Любви',
      '03 · Тихий Вечер · Piano',
      '04 · Благодать (Acoustic)',
      '05 · Молитва · Ambient',
    ];
    tracks.forEach((t, i) => {
      ctx.fillStyle = i === 0 ? '#1f1f1f' : 'transparent';
      roundRect(ctx, 236, 68 + i * 32, 254, 26, 4);
      ctx.fill();
      ctx.fillStyle = i === 0 ? '#ffffff' : '#a3a3a3';
      ctx.font = '10px sans-serif';
      ctx.fillText(t, 246, 85 + i * 32);
    });

    // Bottom player bar
    ctx.fillStyle = '#181818';
    ctx.fillRect(0, 242, w, 46);
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 242, 184, 3);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(256, 266, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.fillRect(252, 260, 3, 12);
    ctx.fillRect(257, 260, 3, 12);
    ctx.fillStyle = '#d4d4d4';
    ctx.font = '10px sans-serif';
    ctx.fillText('Warm Pad (Key C) · Worship Instrumental', 16, 268);
  });

  // 6. Behringer X32 Top Control Deck
  const x32 = makeTex(768, 512, (ctx, w, h) => {
    ctx.fillStyle = '#252930';
    ctx.fillRect(0, 0, w, h);

    // Subtle upper control section background
    ctx.fillStyle = '#1d2026';
    ctx.fillRect(10, 10, w - 20, 210);

    // Center 7" TFT display
    ctx.fillStyle = '#0a0f18';
    roundRect(ctx, 290, 24, 188, 134, 6);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(298, 32, 172, 16);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('BEHRINGER X32 · CH 01 LEAD', 304, 43);
    // EQ grid + curve
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1;
    for (let gx = 304; gx <= 464; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, 56);
      ctx.lineTo(gx, 142);
      ctx.stroke();
    }
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(302, 118);
    ctx.quadraticCurveTo(335, 110, 368, 92);
    ctx.quadraticCurveTo(405, 76, 438, 100);
    ctx.quadraticCurveTo(454, 108, 468, 86);
    ctx.stroke();

    // Left EQ / Dynamics rotary encoder matrix
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = '#3f4550';
        ctx.beginPath();
        ctx.arc(38 + c * 40, 48 + r * 48, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(38 + c * 40, 48 + r * 48, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Right meter bridge / scenes
    for (let m = 0; m < 8; m++) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(500 + m * 30, 36, 10, 96);
      const mh = 26 + ((m * 17) % 58);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(500 + m * 30, 132 - mh, 10, mh);
      if (mh > 60) {
        ctx.fillStyle = '#eab308';
        ctx.fillRect(500 + m * 30, 132 - mh, 10, mh - 56);
      }
    }

    // Bottom fader deck: 16 input channels (left) + 9 bus/master (right)
    const scribbleCols = [
      '#0284c7', '#0284c7', '#0891b2', '#059669',
      '#d97706', '#d97706', '#ca8a04', '#dc2626',
    ];
    for (let i = 0; i < 16; i++) {
      const cx = 14 + i * 28;
      // LCD scribble strip
      ctx.fillStyle = scribbleCols[i % scribbleCols.length];
      roundRect(ctx, cx, 240, 24, 24, 3);
      ctx.fill();
      ctx.fillStyle = i % 5 === 0 ? '#ef4444' : '#334155';
      ctx.fillRect(cx + 3, 272, 18, 12);
      // Fader track
      ctx.fillStyle = '#0f1115';
      ctx.fillRect(cx + 10, 294, 4, 184);
      // Tick marks
      ctx.fillStyle = '#64748b';
      for (let t = 0; t < 10; t++) {
        ctx.fillRect(cx + 3, 304 + t * 18, 5, 1.5);
      }
    }

    for (let i = 0; i < 9; i++) {
      const cx = 486 + i * 30;
      ctx.fillStyle = i === 8 ? '#eab308' : '#0ea5e9';
      roundRect(ctx, cx, 240, 25, 24, 3);
      ctx.fill();
      ctx.fillStyle = i === 8 ? '#f59e0b' : '#334155';
      ctx.fillRect(cx + 3, 272, 19, 12);
      ctx.fillStyle = '#0f1115';
      ctx.fillRect(cx + 10, 294, 5, 184);
      ctx.fillStyle = '#64748b';
      for (let t = 0; t < 10; t++) {
        ctx.fillRect(cx + 3, 304 + t * 18, 5, 1.5);
      }
    }

    // Center divider strip label
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('X32', 460, 224);
  });

  return { freeshow, lighting, atem, multiview, ytmusic, x32 };
}


