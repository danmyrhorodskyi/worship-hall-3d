import * as THREE from 'three';

/**
 * Compact matte-black ribbed Free Color LED PAR drum fixture (Free Color P1810 / P543 silhouette).
 * Local convention: +Z = front 18-LED TIR lens faceplate.
 */
export function buildFreeColorLedParFixture(mat, faceMat) {
  const headPivot = new THREE.Group();

  // Compact matte-black ribbed drum (Free Color P1810 / P543 silhouette, local +Z = front LED face)
  const drum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.118, 0.125, 18),
    mat.darkMetal
  );
  drum.rotation.x = Math.PI / 2;
  drum.position.set(0, 0, 0);
  drum.castShadow = true;
  headPivot.add(drum);

  // 12 external radial heatsink cooling fins around barrel
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, 0.11), mat.darkMetal);
    fin.position.set(Math.cos(a) * 0.122, Math.sin(a) * 0.122, -0.004);
    fin.rotation.z = a;
    headPivot.add(fin);
  }

  // Slightly tapered rear driver housing cap
  const rearCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.116, 0.095, 0.04, 16),
    mat.darkMetal
  );
  rearCap.rotation.x = Math.PI / 2;
  rearCap.position.set(0, 0, -0.08);
  rearCap.castShadow = true;
  headPivot.add(rearCap);

  // Small white "Free COLOR" side badges on both flanks
  const badgeGeo = new THREE.PlaneGeometry(0.078, 0.04);
  for (const side of [-1, 1]) {
    const badge = new THREE.Mesh(badgeGeo, mat.freeColorBadge);
    badge.position.set(side * 0.128, 0.018, 0.004);
    badge.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    headPivot.add(badge);
  }

  // Front bezel collar + circular 18-LED TIR lens faceplate (unique material per fixture)
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.01, 8, 22), mat.darkMetal);
  bezel.position.set(0, 0, 0.062);
  headPivot.add(bezel);

  const ledFace = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), faceMat);
  ledFace.position.set(0, 0, 0.065);
  headPivot.add(ledFace);

  return headPivot;
}

/**
 * Mixes RGBW linear channels (0..1) into a normalized sRGB THREE.Color and returns energy multiplier.
 */
export function applyRgbwToColor(targetColor, r, g, b, w) {
  const cr = Math.max(0, r) + Math.max(0, w);
  const cg = Math.max(0, g) + Math.max(0, w) * 0.985;
  const cb = Math.max(0, b) + Math.max(0, w) * 0.95;
  const peak = Math.max(cr, cg, cb);
  if (peak <= 1e-4) {
    targetColor.setRGB(0, 0, 0, THREE.SRGBColorSpace);
    return 0;
  }
  const inv = peak > 1 ? 1 / peak : 1;
  targetColor.setRGB(cr * inv, cg * inv, cb * inv, THREE.SRGBColorSpace);
  return Math.min(1.45, Math.min(1, peak) + Math.max(0, peak - 1) * 0.22);
}

const CCT_ANCHORS = [
  { k: 2700, r: 1.0, g: 0.72, b: 0.44 },
  { k: 3200, r: 1.0, g: 0.8, b: 0.57 },
  { k: 4500, r: 1.0, g: 0.93, b: 0.84 },
  { k: 5600, r: 0.99, g: 0.99, b: 1.0 },
  { k: 6500, r: 0.84, g: 0.92, b: 1.0 },
];

/**
 * Smooth piecewise sRGB interpolation for bi-color CCT (2700K..6500K).
 */
export function kelvinToColor(kelvin, targetColor) {
  const k = Math.max(2700, Math.min(6500, Number.isFinite(kelvin) ? kelvin : 4500));
  let a = CCT_ANCHORS[0];
  let b = CCT_ANCHORS[CCT_ANCHORS.length - 1];
  for (let i = 0; i < CCT_ANCHORS.length - 1; i++) {
    if (k >= CCT_ANCHORS[i].k && k <= CCT_ANCHORS[i + 1].k) {
      a = CCT_ANCHORS[i];
      b = CCT_ANCHORS[i + 1];
      break;
    }
  }
  const span = Math.max(1, b.k - a.k);
  const t = (k - a.k) / span;
  const r = a.r + (b.r - a.r) * t;
  const g = a.g + (b.g - a.g) * t;
  const bl = a.b + (b.b - a.b) * t;
  targetColor.setRGB(r, g, bl, THREE.SRGBColorSpace);
  return targetColor;
}
