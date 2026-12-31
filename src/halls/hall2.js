import * as THREE from 'three';
import {
  createAgedCeilingTexture,
  createBirchPlywoodTextures,
  createGreenTimberCeilingTexture,
  createMintPlasterTexture,
  createRawConcreteTexture,
  createStudioFloorTexture,
  createWoodFloorboardsTexture,
} from '../textures.js';
import { disposeObject3D, optimizeStaticMeshes } from '../utils/optimize.js';

/**
 * Hall 2 ("Актовый зал") interior dimensions (meters)
 * X-axis: -9.60 (backstage back wall) -> -3.40 (proscenium back) -> -2.85 (proscenium front) -> +9.60 (rear auditorium wall)
 * Z-axis: -4.50 (solid right long wall) -> +4.50 (open cutaway left side)
 * Y-axis: 0 (auditorium floor) -> 1.05 (stage deck) -> 5.20 (auditorium ceiling) -> 6.70 (backstage green timber ceiling)
 */
export const HALL2 = {
  length: 19.2,
  width: 9.0,
  backstageEndX: -3.4,
  prosceniumFrontX: -2.85,
  stageApronEndX: -0.85,
  auditoriumHeight: 5.2,
  backstageHeight: 6.7,
  stageHeight: 1.05,
  wallThick: 0.36,
  plinthHeight: 0.32,
  plinthOverhang: 0.32,
};

function makeWindowHole(cx, yBottom, yTop, width) {
  const hw = width / 2;
  const hole = new THREE.Path();
  hole.moveTo(cx - hw, yBottom);
  hole.lineTo(cx - hw, yTop);
  hole.lineTo(cx + hw, yTop);
  hole.lineTo(cx + hw, yBottom);
  hole.closePath();
  return hole;
}

function normalizeShapeUVs(geo, xMin, xSpan, yMin, ySpan) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - xMin) / xSpan, (pos.getY(i) - yMin) / ySpan);
  }
  uv.needsUpdate = true;
}

function addArchPoints(path, halfSpan, jambY, crownY, segments = 28, reverse = false) {
  const h = crownY - jambY;
  const R = (halfSpan * halfSpan + h * h) / (2 * h);
  const cy = crownY - R;
  for (let i = 0; i <= segments; i++) {
    const t = reverse ? 1 - i / segments : i / segments;
    const x = -halfSpan + t * (2 * halfSpan);
    const y = cy + Math.sqrt(Math.max(0, R * R - x * x));
    path.lineTo(x, y);
  }
}

function buildAuditoriumHallScene() {
  const root = new THREE.Group();
  root.name = 'AuditoriumHallDiorama';

  // Generate procedural textures
  const birchTex = createBirchPlywoodTextures();
  const studioFloorTex = createStudioFloorTexture();
  const mintTex = createMintPlasterTexture();
  const concreteTex = createRawConcreteTexture();
  const agedCeilingTex = createAgedCeilingTexture();
  const greenTimberTex = createGreenTimberCeilingTexture();
  const floorboardsTex = createWoodFloorboardsTexture();

  // Stage worn timber reuses floorboards texture with slightly cooler muted repeat
  const stageWoodTex = createWoodFloorboardsTexture();
  stageWoodTex.repeat.set(3, 2);

  // Shared PBR materials
  const materials = {
    birch: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0xdccbb8,
      roughness: 0.72,
      metalness: 0.02,
    }),
    birchDarker: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0xc2af9a,
      roughness: 0.78,
      metalness: 0.02,
    }),
    exteriorShell: new THREE.MeshStandardMaterial({
      color: 0x161819,
      roughness: 0.88,
      metalness: 0.05,
    }),
    mintWall: new THREE.MeshStandardMaterial({
      map: mintTex,
      color: 0xeaf4ec,
      roughness: 0.92,
      metalness: 0.02,
    }),
    creamPlaster: new THREE.MeshStandardMaterial({
      map: agedCeilingTex,
      color: 0xebe6d6,
      roughness: 0.94,
      metalness: 0.01,
    }),
    rawConcrete: new THREE.MeshStandardMaterial({
      map: concreteTex,
      color: 0xdfdbd2,
      roughness: 0.95,
      metalness: 0.02,
    }),
    agedCeiling: new THREE.MeshStandardMaterial({
      map: agedCeilingTex,
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0.01,
    }),
    greenTimberCeiling: new THREE.MeshStandardMaterial({
      map: greenTimberTex,
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.04,
    }),
    floorboards: new THREE.MeshStandardMaterial({
      map: floorboardsTex,
      color: 0xf4eee5,
      roughness: 0.78,
      metalness: 0.03,
    }),
    stageWood: new THREE.MeshStandardMaterial({
      map: stageWoodTex,
      color: 0xd6cfc2,
      roughness: 0.86,
      metalness: 0.02,
    }),
    stageFrontWood: new THREE.MeshStandardMaterial({
      map: stageWoodTex,
      color: 0xc2b8a8,
      roughness: 0.88,
      metalness: 0.02,
    }),
    stageEdgeTrim: new THREE.MeshStandardMaterial({
      color: 0x726452,
      roughness: 0.72,
      metalness: 0.05,
    }),
    windowFrame: new THREE.MeshStandardMaterial({
      color: 0x62503e,
      roughness: 0.82,
      metalness: 0.04,
    }),
    creamDoor: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0xd8cdb8,
      roughness: 0.74,
      metalness: 0.03,
    }),
    windowLight: new THREE.MeshStandardMaterial({
      color: 0xfff8ea,
      emissive: 0xffefd4,
      emissiveIntensity: 2.35,
      roughness: 0.2,
      side: THREE.DoubleSide,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x1b1e21,
      roughness: 0.46,
      metalness: 0.72,
    }),
    whitePlastic: new THREE.MeshStandardMaterial({
      color: 0xebeae6,
      roughness: 0.55,
      metalness: 0.05,
    }),
    festoonBulb: new THREE.MeshStandardMaterial({
      color: 0xfffdf6,
      emissive: 0xffe8c2,
      emissiveIntensity: 2.6,
      roughness: 0.2,
    }),
    studioFloor: new THREE.MeshStandardMaterial({
      map: studioFloorTex,
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.04,
    }),
  };

  // 1. Studio backdrop floor plane
  const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(65, 64), materials.studioFloor);
  studioFloor.rotation.x = -Math.PI / 2;
  studioFloor.position.y = -(HALL2.plinthHeight + 0.1);
  studioFloor.receiveShadow = true;
  root.add(studioFloor);

  // 2. Stepped Birch Plinth, Cutaway Masonry Shell & Auto-Showing Interior Walls
  const { leftWallGroup, rearWallGroup, roofGroup } = buildHall2Shell(root, materials);

  // 3. Unified Wooden Stage Deck, Apron & Symmetrical 6-Step Stairs
  buildHall2Stage(root, materials);

  // 4. Ceiling Festoon Wires (4 x 5 bulbs)
  const ceilingMeta = buildHall2CeilingFixtures(root, materials);

  optimizeStaticMeshes(roofGroup, []);

  // Merge remaining static meshes (excluding dynamic visibility groups)
  optimizeStaticMeshes(root, [leftWallGroup, rearWallGroup, roofGroup]);

  // 5. Studio, Daylight & Interior Lighting Rig
  const lights = buildHall2LightingRig(root, ceilingMeta);

  return {
    root,
    lights,
    materials,
    leftWallGroup,
    rearWallGroup,
    roofGroup,
  };
}

function buildHall2Shell(root, mat) {
  const {
    length: L,
    width: W,
    backstageEndX: BSX,
    prosceniumFrontX: PFX,
    auditoriumHeight: AH,
    backstageHeight: BH,
    stageHeight: SH,
    wallThick: T,
    plinthHeight: PH,
    plinthOverhang: PO,
  } = HALL2;
  const halfL = L / 2;
  const halfW = W / 2;

  const shellGroup = new THREE.Group();
  shellGroup.name = 'Hall2Shell';
  root.add(shellGroup);

  // Stepped pale-birch plywood plinth
  const basePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * (T + PO), PH, W + 2 * (T + PO)),
    mat.birch
  );
  basePlinth.position.set(0, -PH / 2 - 0.1, 0);
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;
  shellGroup.add(basePlinth);

  const floorTray = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, 0.12, W + 2 * T),
    mat.birchDarker
  );
  floorTray.position.set(0, -0.06, 0);
  floorTray.castShadow = true;
  floorTray.receiveShadow = true;
  shellGroup.add(floorTray);

  // Auditorium wooden floorboards (X in [-2.85, +9.60])
  const audLen = halfL - PFX;
  const floorPlane = new THREE.Mesh(new THREE.PlaneGeometry(audLen, W), mat.floorboards);
  floorPlane.rotation.x = -Math.PI / 2;
  floorPlane.position.set((PFX + halfL) / 2, 0.003, 0);
  floorPlane.receiveShadow = true;
  shellGroup.add(floorPlane);

  // Cutaway birch curbs along open +Z and +X edges
  const frontCutCurb = new THREE.Mesh(new THREE.BoxGeometry(L + T, 0.09, T), mat.birch);
  frontCutCurb.position.set(-T / 2, 0.045, halfW + T / 2);
  frontCutCurb.castShadow = true;
  frontCutCurb.receiveShadow = true;
  shellGroup.add(frontCutCurb);

  const rearCutCurb = new THREE.Mesh(new THREE.BoxGeometry(T, 0.09, W + 2 * T), mat.birch);
  rearCutCurb.position.set(halfL + T / 2, 0.045, 0);
  rearCutCurb.castShadow = true;
  rearCutCurb.receiveShadow = true;
  shellGroup.add(rearCutCurb);

  // A. Backstage Back Wall (X = -9.60, thick T outward toward -X)
  const backWallOut = new THREE.Mesh(
    new THREE.BoxGeometry(T, BH + T, W + 2 * T),
    mat.exteriorShell
  );
  backWallOut.position.set(-halfL - T / 2, (BH + T) / 2, 0);
  backWallOut.castShadow = true;
  backWallOut.receiveShadow = true;
  shellGroup.add(backWallOut);

  const backWallInner = new THREE.Mesh(
    new THREE.PlaneGeometry(W, BH - SH),
    mat.rawConcrete
  );
  backWallInner.rotation.y = Math.PI / 2;
  backWallInner.position.set(-halfL + 0.006, SH + (BH - SH) / 2, 0);
  backWallInner.receiveShadow = true;
  shellGroup.add(backWallInner);

  // Birch cutaway cap on the left front corner of backstage back wall (+Z face & +X lip)
  const leftPillarCutZ = new THREE.Mesh(
    new THREE.BoxGeometry(T + 0.01, BH + T, 0.04),
    mat.birch
  );
  leftPillarCutZ.position.set(-halfL - T / 2, (BH + T) / 2, halfW + T - 0.015);
  leftPillarCutZ.castShadow = true;
  leftPillarCutZ.receiveShadow = true;
  shellGroup.add(leftPillarCutZ);

  const leftPillarCutX = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, BH + T, T + 0.01),
    mat.birch
  );
  leftPillarCutX.position.set(-halfL - 0.015, (BH + T) / 2, halfW + T / 2);
  leftPillarCutX.castShadow = true;
  leftPillarCutX.receiveShadow = true;
  shellGroup.add(leftPillarCutX);

  // B. Solid Right Long Wall (Z = -4.50, thick T outward to -4.86)
  // Extruded in XY along +Z; bottom routed around tall double-door portal X in [0.80, 2.90], Y in [0, 3.95]
  const winXs = [-8.25, -6.5, -4.75];
  const winW = 0.98;
  const winY0 = 2.05;
  const winY1 = 4.2;

  const rightWallShape = new THREE.Shape();
  rightWallShape.moveTo(-halfL - T, 0);
  rightWallShape.lineTo(0.8, 0);
  rightWallShape.lineTo(0.8, 3.95);
  rightWallShape.lineTo(2.9, 3.95);
  rightWallShape.lineTo(2.9, 0);
  rightWallShape.lineTo(halfL, 0);
  rightWallShape.lineTo(halfL, AH + T);
  rightWallShape.lineTo(PFX, AH + T);
  rightWallShape.lineTo(PFX, BH + T);
  rightWallShape.lineTo(-halfL - T, BH + T);
  rightWallShape.closePath();

  for (const wx of winXs) {
    rightWallShape.holes.push(makeWindowHole(wx, winY0, winY1, winW));
  }

  const rightWallGeo = new THREE.ExtrudeGeometry(rightWallShape, {
    depth: T,
    bevelEnabled: false,
  });
  const rightWallMesh = new THREE.Mesh(rightWallGeo, mat.exteriorShell);
  rightWallMesh.position.set(0, 0, -halfW - T);
  rightWallMesh.castShadow = true;
  rightWallMesh.receiveShadow = true;
  shellGroup.add(rightWallMesh);

  // Backstage right interior concrete face (X in [-9.60, -3.40])
  const bsRightInnerShape = new THREE.Shape();
  bsRightInnerShape.moveTo(-halfL, SH);
  bsRightInnerShape.lineTo(BSX, SH);
  bsRightInnerShape.lineTo(BSX, BH);
  bsRightInnerShape.lineTo(-halfL, BH);
  bsRightInnerShape.closePath();
  for (const wx of winXs) {
    bsRightInnerShape.holes.push(makeWindowHole(wx, winY0, winY1, winW));
  }
  const bsRightInnerGeo = new THREE.ShapeGeometry(bsRightInnerShape);
  normalizeShapeUVs(bsRightInnerGeo, -halfL, BSX - -halfL, SH, BH - SH);
  const bsRightInner = new THREE.Mesh(bsRightInnerGeo, mat.rawConcrete);
  bsRightInner.position.set(0, 0, -halfW + 0.006);
  bsRightInner.receiveShadow = true;
  shellGroup.add(bsRightInner);

  // Auditorium right interior mint-green plaster face (X in [-2.85, +9.60])
  const audRightInnerShape = new THREE.Shape();
  audRightInnerShape.moveTo(PFX, 0);
  audRightInnerShape.lineTo(0.8, 0);
  audRightInnerShape.lineTo(0.8, 3.95);
  audRightInnerShape.lineTo(2.9, 3.95);
  audRightInnerShape.lineTo(2.9, 0);
  audRightInnerShape.lineTo(halfL, 0);
  audRightInnerShape.lineTo(halfL, AH);
  audRightInnerShape.lineTo(PFX, AH);
  audRightInnerShape.closePath();
  const audRightInnerGeo = new THREE.ShapeGeometry(audRightInnerShape);
  normalizeShapeUVs(audRightInnerGeo, PFX, audLen, 0, AH);
  const audRightInner = new THREE.Mesh(audRightInnerGeo, mat.mintWall);
  audRightInner.position.set(0, 0, -halfW + 0.006);
  audRightInner.receiveShadow = true;
  shellGroup.add(audRightInner);

  // Build 3 recessed backstage windows on the right solid wall
  function addBackstageWindow(targetGroup, wx, wallInnerZ, outwardSign) {
    const winH = winY1 - winY0;
    const winMidY = (winY0 + winY1) / 2;
    const depth = T - 0.02;
    const revealCenterZ = wallInnerZ + outwardSign * (depth / 2);

    // Concrete reveals (sill, head, left, right)
    const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.02, 0.04, depth), mat.rawConcrete);
    sill.position.set(wx, winY0 + 0.015, revealCenterZ);
    sill.receiveShadow = true;
    targetGroup.add(sill);

    const head = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.02, 0.04, depth), mat.rawConcrete);
    head.position.set(wx, winY1 - 0.015, revealCenterZ);
    targetGroup.add(head);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.04, winH, depth), mat.rawConcrete);
      jamb.position.set(wx + side * (winW / 2 - 0.015), winMidY, revealCenterZ);
      jamb.receiveShadow = true;
      targetGroup.add(jamb);
    }

    // Wooden casement frame
    const frameZ = wallInnerZ + outwardSign * (T - 0.1);
    const frameThick = 0.055;
    const fTop = new THREE.Mesh(new THREE.BoxGeometry(winW, frameThick, 0.07), mat.windowFrame);
    fTop.position.set(wx, winY1 - frameThick / 2, frameZ);
    targetGroup.add(fTop);

    const fBot = new THREE.Mesh(new THREE.BoxGeometry(winW, frameThick, 0.07), mat.windowFrame);
    fBot.position.set(wx, winY0 + frameThick / 2, frameZ);
    targetGroup.add(fBot);

    for (const side of [-1, 1]) {
      const fSide = new THREE.Mesh(new THREE.BoxGeometry(frameThick, winH, 0.07), mat.windowFrame);
      fSide.position.set(wx + side * (winW / 2 - frameThick / 2), winMidY, frameZ);
      targetGroup.add(fSide);
    }

    // Transom bar + vertical mullion + horizontal muntin
    const transomY = 3.55;
    const transom = new THREE.Mesh(new THREE.BoxGeometry(winW - 0.08, 0.05, 0.06), mat.windowFrame);
    transom.position.set(wx, transomY, frameZ);
    targetGroup.add(transom);

    const lowerH = transomY - winY0;
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.045, lowerH, 0.055), mat.windowFrame);
    mullion.position.set(wx, winY0 + lowerH / 2, frameZ);
    targetGroup.add(mullion);

    const muntin = new THREE.Mesh(new THREE.BoxGeometry(winW - 0.08, 0.032, 0.045), mat.windowFrame);
    muntin.position.set(wx, 2.8, frameZ);
    targetGroup.add(muntin);

    // Emissive bright daylight backing pane
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.02, winH - 0.02), mat.windowLight);
    pane.position.set(wx, winMidY, wallInnerZ + outwardSign * (T - 0.03));
    if (outwardSign > 0) pane.rotation.y = Math.PI;
    targetGroup.add(pane);
  }

  for (const wx of winXs) {
    addBackstageWindow(shellGroup, wx, -halfW, -1);
  }

  // Tall right-wall auditorium double-door portal (X in [0.80, 2.90], Y in [0, 3.95])
  const pX0 = 0.8;
  const pX1 = 2.9;
  const pW = pX1 - pX0;
  const pMidX = (pX0 + pX1) / 2;
  const portalH = 3.95;
  const doorH = 2.45;
  const revealDepth = T;

  // Mint-green side & top reveals
  for (const px of [pX0 + 0.015, pX1 - 0.015]) {
    const rev = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, portalH, revealDepth),
      mat.mintWall
    );
    rev.position.set(px, portalH / 2, -halfW - revealDepth / 2);
    rev.receiveShadow = true;
    shellGroup.add(rev);
  }
  const topRev = new THREE.Mesh(
    new THREE.BoxGeometry(pW, 0.03, revealDepth),
    mat.mintWall
  );
  topRev.position.set(pMidX, portalH - 0.015, -halfW - revealDepth / 2);
  shellGroup.add(topRev);

  // Recessed mint-green upper panel above doors (Y in [2.45, 3.95])
  const upperPortalPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(pW, portalH - doorH),
    mat.mintWall
  );
  upperPortalPanel.position.set(pMidX, doorH + (portalH - doorH) / 2, -halfW - 0.28);
  upperPortalPanel.receiveShadow = true;
  shellGroup.add(upperPortalPanel);

  // Solid backing behind closed double doors so no background leaks through seams
  const doorBacking = new THREE.Mesh(
    new THREE.PlaneGeometry(pW - 0.04, doorH - 0.02),
    mat.exteriorShell
  );
  doorBacking.position.set(pMidX, doorH / 2, -halfW - T + 0.01);
  shellGroup.add(doorBacking);

  // Wooden door frame
  const doorZ = -halfW - 0.28;
  const doorLintel = new THREE.Mesh(new THREE.BoxGeometry(pW, 0.07, 0.09), mat.windowFrame);
  doorLintel.position.set(pMidX, doorH, doorZ);
  shellGroup.add(doorLintel);

  for (const px of [pX0 + 0.04, pX1 - 0.04]) {
    const dJamb = new THREE.Mesh(new THREE.BoxGeometry(0.06, doorH, 0.09), mat.windowFrame);
    dJamb.position.set(px, doorH / 2, doorZ);
    shellGroup.add(dJamb);
  }

  // Left closed paneled wooden door leaf
  const leafW = (pW - 0.14) / 2;
  const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.05, 0.05), mat.creamDoor);
  leftLeaf.position.set(pX0 + 0.07 + leafW / 2, (doorH - 0.05) / 2, doorZ + 0.01);
  leftLeaf.castShadow = true;
  leftLeaf.receiveShadow = true;
  shellGroup.add(leftLeaf);

  // Subtle raised horizontal rails on closed left door leaf
  for (const ry of [0.55, 1.35, 2.05]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.birchDarker);
    rail.position.set(pX0 + 0.07 + leafW / 2, ry, doorZ + 0.036);
    shellGroup.add(rail);
  }

  // Right closed paneled wooden door leaf flush with left leaf
  const rightLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(leafW, doorH - 0.05, 0.05),
    mat.creamDoor
  );
  rightLeaf.position.set(pX1 - 0.07 - leafW / 2, (doorH - 0.05) / 2, doorZ + 0.01);
  rightLeaf.castShadow = true;
  rightLeaf.receiveShadow = true;
  shellGroup.add(rightLeaf);

  for (const ry of [0.55, 1.35, 2.05]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.birchDarker);
    rail.position.set(pX1 - 0.07 - leafW / 2, ry, doorZ + 0.036);
    shellGroup.add(rail);
  }

  // Vertical dark metal handles near center seam
  for (const hx of [pMidX - 0.07, pMidX + 0.07]) {
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.22, 0.04), mat.darkMetal);
    handle.position.set(hx, 1.08, doorZ + 0.05);
    shellGroup.add(handle);
  }

  // C. Proscenium Masonry Arch Wall (X in [-3.40, -2.85], depth 0.55)
  // Shape uses sx = -worldZ so rotateY(+PI/2) maps (sx, sy, sz) -> (sz, sy, -sx)
  const prosDepth = PFX - BSX;
  const archHalfSpan = 2.95;
  const archJambY = 4.02;
  const archCrownY = 4.58;

  const prosShape = new THREE.Shape();
  prosShape.moveTo(-halfW, SH);
  prosShape.lineTo(halfW, SH);
  prosShape.lineTo(halfW, BH);
  prosShape.lineTo(-halfW, BH);
  prosShape.closePath();

  const archHole = new THREE.Path();
  archHole.moveTo(-archHalfSpan, SH);
  archHole.lineTo(-archHalfSpan, archJambY);
  addArchPoints(archHole, archHalfSpan, archJambY, archCrownY, 28, false);
  archHole.lineTo(archHalfSpan, SH);
  archHole.closePath();
  prosShape.holes.push(archHole);

  const prosGeo = new THREE.ExtrudeGeometry(prosShape, {
    depth: prosDepth,
    bevelEnabled: false,
  });
  prosGeo.rotateY(Math.PI / 2);
  // Normalize UVs smoothly across the wall and arch reveal
  const pPos = prosGeo.attributes.position;
  const pUv = prosGeo.attributes.uv;
  for (let i = 0; i < pPos.count; i++) {
    pUv.setXY(i, (pPos.getZ(i) + halfW) / W, (pPos.getY(i) - SH) / (BH - SH));
  }
  pUv.needsUpdate = true;

  const prosWall = new THREE.Mesh(prosGeo, mat.rawConcrete);
  prosWall.position.set(BSX, 0, 0);
  prosWall.castShadow = true;
  prosWall.receiveShadow = true;
  shellGroup.add(prosWall);

  // Auditorium two-tone front facade of proscenium wall (at X = PFX + 0.006, normal +X)
  // Left & right mint-green piers (|Z| in [2.95, 4.50], Y in [1.05, 5.20])
  for (const sxStart of [-halfW, archHalfSpan]) {
    const pierW = halfW - archHalfSpan;
    const pierShape = new THREE.Shape();
    pierShape.moveTo(sxStart, SH);
    pierShape.lineTo(sxStart + pierW, SH);
    pierShape.lineTo(sxStart + pierW, AH);
    pierShape.lineTo(sxStart, AH);
    pierShape.closePath();
    const pierGeo = new THREE.ShapeGeometry(pierShape);
    normalizeShapeUVs(pierGeo, -halfW, W, SH, AH - SH);
    pierGeo.rotateY(Math.PI / 2);
    const pierMesh = new THREE.Mesh(pierGeo, mat.mintWall);
    pierMesh.position.set(PFX + 0.006, 0, 0);
    pierMesh.receiveShadow = true;
    shellGroup.add(pierMesh);
  }

  // Cream plaster spandrel header above the arch (Z in [-2.95, +2.95], arch -> Y = 5.20)
  const spandrelShape = new THREE.Shape();
  spandrelShape.moveTo(-archHalfSpan, archJambY);
  addArchPoints(spandrelShape, archHalfSpan, archJambY, archCrownY, 28, false);
  spandrelShape.lineTo(archHalfSpan, AH);
  spandrelShape.lineTo(-archHalfSpan, AH);
  spandrelShape.closePath();
  const spandrelGeo = new THREE.ShapeGeometry(spandrelShape);
  normalizeShapeUVs(spandrelGeo, -archHalfSpan, archHalfSpan * 2, archJambY, AH - archJambY);
  spandrelGeo.rotateY(Math.PI / 2);
  const spandrelMesh = new THREE.Mesh(spandrelGeo, mat.creamPlaster);
  spandrelMesh.position.set(PFX + 0.006, 0, 0);
  spandrelMesh.receiveShadow = true;
  shellGroup.add(spandrelMesh);

  // Exterior upper fly-loft step wall above auditorium roof (X = PFX, Y in [5.20, 7.06])
  const flyLoftFace = new THREE.Mesh(
    new THREE.PlaneGeometry(W + 2 * T, BH + T - AH),
    mat.exteriorShell
  );
  flyLoftFace.rotation.y = Math.PI / 2;
  flyLoftFace.position.set(PFX + 0.004, AH + (BH + T - AH) / 2, 0);
  flyLoftFace.castShadow = true;
  flyLoftFace.receiveShadow = true;
  shellGroup.add(flyLoftFace);

  // Birch cutaway edge strip along the +Z exposed thickness of the proscenium wall
  const prosCutCap = new THREE.Mesh(
    new THREE.BoxGeometry(prosDepth, BH - SH + T, T),
    mat.birch
  );
  prosCutCap.position.set((BSX + PFX) / 2, SH + (BH - SH + T) / 2, halfW + T / 2);
  prosCutCap.castShadow = true;
  prosCutCap.receiveShadow = true;
  shellGroup.add(prosCutCap);

  // D. Stepped Roof Slabs & Ceilings (grouped so high overhead views can show a clean floorplan cutaway)
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Hall2RoofCutaway';
  shellGroup.add(roofGroup);

  // Backstage roof slab (X in [-9.96, -2.85], Y in [6.70, 7.06])
  const bsRoofLen = PFX - (-halfL - T);
  const bsRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(bsRoofLen, T, W + 2 * T),
    mat.exteriorShell
  );
  bsRoofSlab.position.set((-halfL - T + PFX) / 2, BH + T / 2, 0);
  bsRoofSlab.castShadow = true;
  bsRoofSlab.receiveShadow = true;
  roofGroup.add(bsRoofSlab);

  // Dark teal painted timber ceiling underside in backstage
  const bsInnerLen = BSX - -halfL;
  const bsCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(bsInnerLen, W),
    mat.greenTimberCeiling
  );
  bsCeilingInner.rotation.x = Math.PI / 2;
  bsCeilingInner.position.set((-halfL + BSX) / 2, BH - 0.005, 0);
  bsCeilingInner.receiveShadow = true;
  roofGroup.add(bsCeilingInner);

  // Two horizontal dark steel rigging pipes along backstage upper side walls
  for (const side of [-1, 1]) {
    const pipeLen = BSX - -halfL - 0.25;
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, pipeLen, 12),
      mat.darkMetal
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set((-halfL + BSX) / 2, 5.75, side * 4.28);
    pipe.castShadow = true;
    shellGroup.add(pipe);

    for (const bx of [-8.8, -6.5, -4.1]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.24), mat.darkMetal);
      bracket.position.set(bx, 5.75, side * 4.38);
      shellGroup.add(bracket);
    }
  }

  // Auditorium roof slab (X in [-2.85, +9.60], Y in [5.20, 5.56])
  const audRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(audLen, T, W + 2 * T),
    mat.exteriorShell
  );
  audRoofSlab.position.set((PFX + halfL) / 2, AH + T / 2, 0);
  audRoofSlab.castShadow = true;
  audRoofSlab.receiveShadow = true;
  roofGroup.add(audRoofSlab);

  // Aged off-white plaster ceiling underside in auditorium
  const audCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(audLen, W),
    mat.agedCeiling
  );
  audCeilingInner.rotation.x = Math.PI / 2;
  audCeilingInner.position.set((PFX + halfL) / 2, AH - 0.005, 0);
  audCeilingInner.receiveShadow = true;
  roofGroup.add(audCeilingInner);

  // E. Crisp Pale-Birch Stepped Cutaway Frame Edges along Z = +4.50 + T
  const bsTopCut = new THREE.Mesh(
    new THREE.BoxGeometry(bsRoofLen + 0.012, T + 0.008, 0.04),
    mat.birch
  );
  bsTopCut.position.set((-halfL - T + PFX) / 2, BH + T / 2, halfW + T - 0.014);
  bsTopCut.castShadow = true;
  bsTopCut.receiveShadow = true;
  roofGroup.add(bsTopCut);

  const stepVertCut = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, BH - AH + T + 0.008, 0.04),
    mat.birch
  );
  stepVertCut.position.set(PFX - 0.014, AH + (BH - AH + T) / 2, halfW + T - 0.014);
  stepVertCut.castShadow = true;
  stepVertCut.receiveShadow = true;
  roofGroup.add(stepVertCut);

  const audTopCut = new THREE.Mesh(
    new THREE.BoxGeometry(audLen + 0.012, T + 0.008, 0.04),
    mat.birch
  );
  audTopCut.position.set((PFX + halfL) / 2, AH + T / 2, halfW + T - 0.014);
  audTopCut.castShadow = true;
  audTopCut.receiveShadow = true;
  roofGroup.add(audTopCut);

  // Subtle underside birch lip along open auditorium roof cutaway
  const audUnderLip = new THREE.Mesh(
    new THREE.BoxGeometry(audLen, 0.03, T),
    mat.birchDarker
  );
  audUnderLip.position.set((PFX + halfL) / 2, AH + 0.005, halfW + T / 2);
  roofGroup.add(audUnderLip);

  // Rear-right cutaway cross-section cap at X = +9.60 (roof + right wall profile)
  const capTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, T + 0.008, W + 2 * T + 0.012),
    mat.birch
  );
  capTop.position.set(halfL - 0.012, AH + T / 2, 0);
  capTop.castShadow = true;
  capTop.receiveShadow = true;
  roofGroup.add(capTop);

  const capRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, AH + T, T + 0.008),
    mat.birch
  );
  capRightWall.position.set(halfL - 0.012, (AH + T) / 2, -halfW - T / 2);
  capRightWall.castShadow = true;
  capRightWall.receiveShadow = true;
  shellGroup.add(capRightWall);

  // F. Auto-showing interior left wall (Z = +4.492) — kept unrotated at group level to prevent sign confusion
  const leftWallGroup = new THREE.Group();
  leftWallGroup.name = 'Hall2SymmetricLeftWall';
  leftWallGroup.visible = false;
  shellGroup.add(leftWallGroup);

  // Backstage left concrete wall (rotateY(PI) maps sx -> -worldX)
  const bsLeftShape = new THREE.Shape();
  bsLeftShape.moveTo(-BSX, SH);
  bsLeftShape.lineTo(halfL, SH);
  bsLeftShape.lineTo(halfL, BH);
  bsLeftShape.lineTo(-BSX, BH);
  bsLeftShape.closePath();
  for (const wx of winXs) {
    bsLeftShape.holes.push(makeWindowHole(-wx, winY0, winY1, winW));
  }
  const bsLeftGeo = new THREE.ShapeGeometry(bsLeftShape);
  normalizeShapeUVs(bsLeftGeo, -BSX, halfL - -BSX, SH, BH - SH);
  bsLeftGeo.rotateY(Math.PI);
  const bsLeftMesh = new THREE.Mesh(bsLeftGeo, mat.rawConcrete);
  bsLeftMesh.position.set(0, 0, halfW - 0.008);
  bsLeftMesh.receiveShadow = true;
  leftWallGroup.add(bsLeftMesh);

  for (const wx of winXs) {
    addBackstageWindow(leftWallGroup, wx, halfW - 0.008, 1);
  }

  // Auditorium left mint-green wall routed around exit doorway X in [3.65, 4.75], Y in [0, 2.15]
  const audLeftShape = new THREE.Shape();
  audLeftShape.moveTo(-halfL, 0);
  audLeftShape.lineTo(-4.75, 0);
  audLeftShape.lineTo(-4.75, 2.15);
  audLeftShape.lineTo(-3.65, 2.15);
  audLeftShape.lineTo(-3.65, 0);
  audLeftShape.lineTo(-PFX, 0);
  audLeftShape.lineTo(-PFX, AH);
  audLeftShape.lineTo(-halfL, AH);
  audLeftShape.closePath();
  const audLeftGeo = new THREE.ShapeGeometry(audLeftShape);
  normalizeShapeUVs(audLeftGeo, -halfL, audLen, 0, AH);
  audLeftGeo.rotateY(Math.PI);
  const audLeftMesh = new THREE.Mesh(audLeftGeo, mat.mintWall);
  audLeftMesh.position.set(0, 0, halfW - 0.008);
  audLeftMesh.receiveShadow = true;
  leftWallGroup.add(audLeftMesh);

  // Left exit doorway reveal, wooden frame, and closed paneled door (no glow/drapes)
  for (const dx of [3.65, 4.75]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.15, 0.2), mat.creamPlaster);
    rev.position.set(dx, 1.075, halfW + 0.08);
    leftWallGroup.add(rev);
  }
  const exitTopRev = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.04, 0.2), mat.creamPlaster);
  exitTopRev.position.set(4.2, 2.15, halfW + 0.08);
  leftWallGroup.add(exitTopRev);

  const exitFrameZ = halfW + 0.1;
  const exitLintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.08), mat.windowFrame);
  exitLintel.position.set(4.2, 2.12, exitFrameZ);
  leftWallGroup.add(exitLintel);
  for (const dx of [3.69, 4.71]) {
    const ejamb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.12, 0.08), mat.windowFrame);
    ejamb.position.set(dx, 1.06, exitFrameZ);
    leftWallGroup.add(ejamb);
  }

  const exitDoorW = 0.96;
  const exitDoorH = 2.09;
  const exitDoor = new THREE.Mesh(
    new THREE.BoxGeometry(exitDoorW, exitDoorH, 0.05),
    mat.creamDoor
  );
  exitDoor.position.set(4.2, exitDoorH / 2, exitFrameZ);
  exitDoor.receiveShadow = true;
  leftWallGroup.add(exitDoor);

  for (const ry of [0.48, 1.18, 1.78]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(exitDoorW - 0.14, 0.08, 0.024),
      mat.birchDarker
    );
    rail.position.set(4.2, ry, exitFrameZ - 0.028);
    leftWallGroup.add(rail);
  }
  const exitHandle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.2, 0.04), mat.darkMetal);
  exitHandle.position.set(3.84, 1.02, exitFrameZ - 0.04);
  leftWallGroup.add(exitHandle);

  // G. Auto-showing interior rear wall (X = +9.592)
  const rearWallGroup = new THREE.Group();
  rearWallGroup.name = 'Hall2SymmetricRearWall';
  rearWallGroup.visible = false;
  shellGroup.add(rearWallGroup);

  // rotateY(-PI/2) maps (sx, sy, sz) -> (-sz, sy, sx), so sx = worldZ and normal +sz points -X into hall
  const rearShape = new THREE.Shape();
  rearShape.moveTo(-halfW, 0);
  rearShape.lineTo(-0.85, 0);
  rearShape.lineTo(-0.85, 2.25);
  rearShape.lineTo(0.65, 2.25);
  rearShape.lineTo(0.65, 0);
  rearShape.lineTo(halfW, 0);
  rearShape.lineTo(halfW, AH);
  rearShape.lineTo(-halfW, AH);
  rearShape.closePath();
  const rearGeo = new THREE.ShapeGeometry(rearShape);
  normalizeShapeUVs(rearGeo, -halfW, W, 0, AH);
  rearGeo.rotateY(-Math.PI / 2);
  const rearMesh = new THREE.Mesh(rearGeo, mat.mintWall);
  rearMesh.position.set(halfL - 0.008, 0, 0);
  rearMesh.receiveShadow = true;
  rearWallGroup.add(rearMesh);

  // Closed recessed rear double doors (Z in [-0.85, +0.65], Y in [0, 2.25])
  const rZ0 = -0.85;
  const rZ1 = 0.65;
  const rMidZ = (rZ0 + rZ1) / 2;
  const rW = rZ1 - rZ0;
  const rH = 2.25;

  for (const rz of [rZ0, rZ1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.15, rH, 0.04), mat.creamPlaster);
    rev.position.set(halfL + 0.065, rH / 2, rz);
    rearWallGroup.add(rev);
  }
  const rearTopRev = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.04, rW + 0.04), mat.creamPlaster);
  rearTopRev.position.set(halfL + 0.065, rH, rMidZ);
  rearWallGroup.add(rearTopRev);

  const rearDoorX = halfL + 0.08;
  const rearLintel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, rW), mat.windowFrame);
  rearLintel.position.set(rearDoorX, rH - 0.03, rMidZ);
  rearWallGroup.add(rearLintel);
  for (const rz of [rZ0 + 0.04, rZ1 - 0.04]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, rH, 0.06), mat.windowFrame);
    jamb.position.set(rearDoorX, rH / 2, rz);
    rearWallGroup.add(jamb);
  }

  const rearLeafW = (rW - 0.14) / 2;
  const rearLeafH = rH - 0.06;
  for (const side of [-1, 1]) {
    const leafZ = rMidZ + side * (rearLeafW / 2 + 0.005);
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, rearLeafH, rearLeafW),
      mat.creamDoor
    );
    leaf.position.set(rearDoorX, rearLeafH / 2, leafZ);
    leaf.receiveShadow = true;
    rearWallGroup.add(leaf);

    for (const ry of [0.5, 1.24, 1.88]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.08, rearLeafW - 0.12),
        mat.birchDarker
      );
      rail.position.set(rearDoorX - 0.028, ry, leafZ);
      rearWallGroup.add(rail);
    }

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.022), mat.darkMetal);
    handle.position.set(rearDoorX - 0.042, 1.04, rMidZ + side * 0.065);
    rearWallGroup.add(handle);
  }

  // Subtle horizontal dark conduit across rear wall
  const rearConduit = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, W - 0.3), mat.darkMetal);
  rearConduit.position.set(halfL - 0.03, 2.65, 0);
  rearWallGroup.add(rearConduit);

  return { leftWallGroup, rearWallGroup, roofGroup };
}

function buildHall2Stage(root, mat) {
  const {
    length: L,
    width: W,
    prosceniumFrontX: PFX,
    stageApronEndX: AX,
    stageHeight: SH,
    wallThick: T,
  } = HALL2;
  const halfL = L / 2;
  const halfW = W / 2;

  const stageGroup = new THREE.Group();
  stageGroup.name = 'Hall2Stage';
  root.add(stageGroup);

  // Solid backstage deck base (X in [-9.60, -2.85], Y in [0, 1.05])
  const bsStageLen = PFX - -halfL;
  const bsDeck = new THREE.Mesh(
    new THREE.BoxGeometry(bsStageLen, SH, W),
    mat.exteriorShell
  );
  bsDeck.position.set((-halfL + PFX) / 2, SH / 2, 0);
  bsDeck.castShadow = true;
  bsDeck.receiveShadow = true;
  stageGroup.add(bsDeck);

  // Uniform worn stage timber top floor across entire backstage & stage deck
  const stageTop = new THREE.Mesh(new THREE.PlaneGeometry(bsStageLen, W), mat.stageWood);
  stageTop.rotation.x = -Math.PI / 2;
  stageTop.position.set((-halfL + PFX) / 2, SH + 0.003, 0);
  stageTop.receiveShadow = true;
  stageGroup.add(stageTop);

  // Helper creating horizontal wood plank overlay with UV scale matching backstage deck
  function makeStageTopPlane(lenX, widZ, centerX, centerZ, yTop) {
    const geo = new THREE.PlaneGeometry(lenX, widZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const wx = centerX + pos.getX(i);
      const wz = centerZ + pos.getZ(i);
      uv.setXY(i, (wx + halfL) / bsStageLen, (wz + halfW) / W);
    }
    uv.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, mat.stageWood);
    mesh.position.set(centerX, yTop + 0.003, centerZ);
    mesh.receiveShadow = true;
    return mesh;
  }

  // Birch cutaway cap on the exposed +Z edge of the stage base
  const stageCutCap = new THREE.Mesh(
    new THREE.BoxGeometry(bsStageLen, SH, T),
    mat.birchDarker
  );
  stageCutCap.position.set((-halfL + PFX) / 2, SH / 2, halfW + T / 2);
  stageCutCap.castShadow = true;
  stageCutCap.receiveShadow = true;
  stageGroup.add(stageCutCap);

  // Central wooden stage apron projecting into auditorium (X in [-2.85, -0.85], Z in [-3.02, +3.02])
  const apronLen = AX - PFX;
  const apronW = 6.04;
  const apronCenterX = (PFX + AX) / 2;
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(apronLen, SH, apronW),
    mat.stageFrontWood
  );
  apron.position.set(apronCenterX, SH / 2, 0);
  apron.castShadow = true;
  apron.receiveShadow = true;
  stageGroup.add(apron);

  stageGroup.add(makeStageTopPlane(apronLen, apronW, apronCenterX, 0, SH));

  // Subtle front nosing on apron edge so silhouette stays crisp
  const apronEdge = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.032, apronW + 0.01),
    mat.stageEdgeTrim
  );
  apronEdge.position.set(AX - 0.005, SH - 0.012, 0);
  stageGroup.add(apronEdge);

  // Symmetrical 6-step wooden staircases flanking left (+Z) and right (-Z)
  const stepCount = 6;
  const riser = SH / stepCount; // 0.175m
  const tread = 0.28;
  const stairW = halfW - 3.02; // 1.48m

  for (const side of [-1, 1]) {
    const stairZ = side * (3.02 + stairW / 2);
    for (let i = 0; i < stepCount; i++) {
      const yTop = (i + 1) * riser;
      const xFront = AX - i * tread;
      const sLen = xFront - PFX;
      const stepBox = new THREE.Mesh(
        new THREE.BoxGeometry(sLen, yTop, stairW),
        mat.stageFrontWood
      );
      stepBox.position.set(PFX + sLen / 2, yTop / 2, stairZ);
      stepBox.castShadow = true;
      stepBox.receiveShadow = true;
      stageGroup.add(stepBox);

      stageGroup.add(makeStageTopPlane(sLen, stairW, PFX + sLen / 2, stairZ, yTop));

      const nosing = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.02, stairW),
        mat.stageEdgeTrim
      );
      nosing.position.set(xFront - 0.008, yTop - 0.008, stairZ);
      stageGroup.add(nosing);
    }
  }
}

function buildHall2CeilingFixtures(root, mat) {
  const { width: W, auditoriumHeight: AH } = HALL2;
  const halfW = W / 2;

  const ceilGroup = new THREE.Group();
  ceilGroup.name = 'Hall2CeilingFixtures';
  root.add(ceilGroup);

  const wireXs = [-2.1, 1.2, 4.5, 7.8];
  const bulbZs = [-3.4, -1.7, 0.0, 1.7, 3.4];
  const baseWireY = AH - 0.28;
  const sag = 0.08;

  const bulbGeo = new THREE.SphereGeometry(0.055, 10, 8);
  const socketGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.075, 10);
  const cordGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.14, 6);

  for (const wx of wireXs) {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const z = -halfW + t * W;
      const y = baseWireY - sag * Math.sin(t * Math.PI);
      pts.push(new THREE.Vector3(wx, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.008, 6, false), mat.darkMetal);
    ceilGroup.add(wire);

    for (const bz of bulbZs) {
      const norm = (bz + halfW) / W;
      const wy = baseWireY - sag * Math.sin(norm * Math.PI);

      const cord = new THREE.Mesh(cordGeo, mat.darkMetal);
      cord.position.set(wx, wy - 0.07, bz);
      ceilGroup.add(cord);

      const socket = new THREE.Mesh(socketGeo, mat.whitePlastic);
      socket.position.set(wx, wy - 0.155, bz);
      ceilGroup.add(socket);

      const bulb = new THREE.Mesh(bulbGeo, mat.festoonBulb);
      bulb.position.set(wx, wy - 0.23, bz);
      bulb.scale.set(0.92, 1.15, 0.92);
      ceilGroup.add(bulb);
    }
  }

  return { wireXs, bulbY: baseWireY - 0.34 };
}

function buildHall2LightingRig(root, ceilingMeta) {
  const hemiLight = new THREE.HemisphereLight(0xe4ece8, 0x262420, 0.52);
  root.add(hemiLight);

  // Studio key directional light illuminating the stepped birch cutaway silhouette
  const studioKey = new THREE.DirectionalLight(0xfff5e8, 1.38);
  studioKey.position.set(16.0, 19.0, 17.5);
  studioKey.castShadow = true;
  studioKey.shadow.mapSize.set(2048, 2048);
  studioKey.shadow.camera.near = 2;
  studioKey.shadow.camera.far = 56;
  studioKey.shadow.camera.left = -14;
  studioKey.shadow.camera.right = 14;
  studioKey.shadow.camera.top = 14;
  studioKey.shadow.camera.bottom = -14;
  studioKey.shadow.bias = -0.0005;
  studioKey.shadow.normalBias = 0.03;
  root.add(studioKey);

  // Cool rim directional light separating dark shell from dark studio backdrop
  const studioRim = new THREE.DirectionalLight(0xc8d8e6, 0.42);
  studioRim.position.set(-14.0, 11.0, -15.0);
  root.add(studioRim);

  // Daylight SpotLight pouring through backstage windows
  const daylightLights = [];

  const bsSun = new THREE.SpotLight(0xfff0d4, 145, 22, Math.PI / 2.6, 0.55, 1.3);
  bsSun.position.set(-6.5, 4.1, -4.35);
  bsSun.target.position.set(-6.6, 1.05, 0.6);
  bsSun.castShadow = true;
  bsSun.shadow.mapSize.set(1024, 1024);
  bsSun.shadow.bias = -0.0006;
  bsSun.shadow.normalBias = 0.025;
  bsSun.userData.baseIntensity = 145;
  root.add(bsSun);
  root.add(bsSun.target);
  daylightLights.push(bsSun);

  // 4 warm-white PointLights aligned beneath the 4 festoon rows
  const festoonLights = [];
  for (const wx of ceilingMeta.wireXs) {
    const pt = new THREE.PointLight(0xffebc8, 22, 16, 1.55);
    pt.position.set(wx, ceilingMeta.bulbY - 0.15, 0);
    pt.userData.baseIntensity = 22;
    root.add(pt);
    festoonLights.push(pt);
  }

  // Subtle warm accent SpotLight inside backstage illuminating the stage
  const stageSpot = new THREE.SpotLight(0xffe7c2, 65, 16, Math.PI / 3.0, 0.62, 1.4);
  stageSpot.position.set(-3.9, 5.1, 0.3);
  stageSpot.target.position.set(-7.8, 1.6, -0.5);
  stageSpot.userData.baseIntensity = 65;
  root.add(stageSpot);
  root.add(stageSpot.target);

  return {
    hemiLight,
    studioKey,
    studioRim,
    daylightLights,
    festoonLights,
    stageSpot,
  };
}

export const hall2Definition = {
  id: 'hall-2',
  name: 'Актовый зал',
  shortName: 'Зал 2',
  subtitle: 'Архитектурный разрез · по видеообзору',
  meta: '19.2×9.0×6.7 м · арка, сцена, окна',
  badge: '02',
  iconType: 'auditorium',
  fogDensity: 0.012,
  controls: {
    minDistance: 2.2,
    maxDistance: 52,
  },
  defaultPreset: 'hero',
  cameraPresets: {
    hero: {
      label: 'Общий разрез',
      pos: new THREE.Vector3(22.5, 7.8, 21.8),
      target: new THREE.Vector3(1.1, 2.35, -0.4),
      fov: 35,
    },
    entrance: {
      label: 'Вход в зал',
      pos: new THREE.Vector3(7.6, 2.05, 0.35),
      target: new THREE.Vector3(-5.5, 2.45, -0.1),
      fov: 46,
    },
    from_stage: {
      label: 'Вид со сцены',
      pos: new THREE.Vector3(-2.2, 2.75, 0.0),
      target: new THREE.Vector3(8.8, 2.25, -0.4),
      fov: 48,
    },
    stage_front: {
      label: 'Сцена и арка',
      pos: new THREE.Vector3(3.6, 2.15, 0.0),
      target: new THREE.Vector3(-5.6, 2.45, 0.0),
      fov: 44,
    },
    backstage: {
      label: 'Закулисье',
      pos: new THREE.Vector3(-2.5, 2.55, 2.15),
      target: new THREE.Vector3(-7.8, 2.55, -2.2),
      fov: 48,
    },
    top: {
      label: 'Вид сверху',
      pos: new THREE.Vector3(2.2, 27.5, 9.2),
      target: new THREE.Vector3(1.4, 0.8, 0.0),
      fov: 35,
    },
    side_cutaway: {
      label: 'Разрез сбоку',
      fullWidth: true,
      pos: new THREE.Vector3(2.1, 3.1, 32.5),
      target: new THREE.Vector3(2.1, 2.85, 0.0),
      fov: 30,
    },
  },
  moods: {
    studio: {
      exposure: 1.06,
      envIntensity: 0.36,
      hemi: 0.52,
      studioKey: 1.38,
      studioRim: 0.42,
      festoonMult: 1.0,
      daylightMult: 1.0,
      stageSpotMult: 0.55,
    },
    worship: {
      exposure: 0.92,
      envIntensity: 0.1,
      hemi: 0.12,
      studioKey: 0.24,
      studioRim: 0.14,
      festoonMult: 0.16,
      daylightMult: 0.08,
      stageSpotMult: 2.9,
    },
    inspect: {
      exposure: 1.24,
      envIntensity: 0.62,
      hemi: 0.88,
      studioKey: 1.85,
      studioRim: 0.72,
      festoonMult: 1.3,
      daylightMult: 1.25,
      stageSpotMult: 0.95,
    },
  },
  toggles: [
    { key: 'festoon', label: 'Гирлянды ламп', defaultValue: true },
    { key: 'daylight', label: 'Дневной свет (окна)', defaultValue: true },
  ],
  build() {
    const built = buildAuditoriumHallScene();
    const { root, lights, materials, leftWallGroup, rearWallGroup, roofGroup } = built;

    return {
      root,
      lights,
      materials,
      applyLighting(moodCfg, toggleState) {
        const festoonEnabled = Boolean(toggleState.festoon);
        const daylightEnabled = Boolean(toggleState.daylight);

        lights.hemiLight.intensity = moodCfg.hemi;
        lights.studioKey.intensity = moodCfg.studioKey;
        lights.studioRim.intensity = moodCfg.studioRim;

        lights.festoonLights.forEach((pt) => {
          pt.visible = festoonEnabled;
          pt.intensity = festoonEnabled ? pt.userData.baseIntensity * moodCfg.festoonMult : 0;
        });
        materials.festoonBulb.emissiveIntensity = festoonEnabled
          ? 2.6 * Math.max(0.28, moodCfg.festoonMult)
          : 0.05;

        lights.daylightLights.forEach((spot) => {
          spot.visible = daylightEnabled;
          spot.intensity = daylightEnabled ? spot.userData.baseIntensity * moodCfg.daylightMult : 0;
        });
        materials.windowLight.emissiveIntensity = daylightEnabled
          ? 2.35 * Math.max(0.18, moodCfg.daylightMult)
          : 0.08;

        lights.stageSpot.visible = moodCfg.stageSpotMult > 0;
        lights.stageSpot.intensity = lights.stageSpot.userData.baseIntensity * moodCfg.stageSpotMult;

      },
      updateVisibility(camPos) {
        const halfL = HALL2.length / 2;
        const halfW = HALL2.width / 2;
        if (leftWallGroup) {
          leftWallGroup.visible =
            camPos.z < halfW - 0.05 &&
            camPos.x < halfL + 0.25 &&
            camPos.y < HALL2.backstageHeight + 0.05;
        }
        if (rearWallGroup) {
          rearWallGroup.visible =
            camPos.x < halfL - 0.15 &&
            camPos.z < halfW - 0.05 &&
            camPos.z > -halfW + 0.05 &&
            camPos.y < HALL2.auditoriumHeight + 0.05;
        }
        if (roofGroup) {
          // Reveal interior floorplan when looking from high overhead (top view)
          roofGroup.visible = camPos.y < 10.5;
        }
      },
      dispose() {
        disposeObject3D(root);
      },
    };
  },
};
