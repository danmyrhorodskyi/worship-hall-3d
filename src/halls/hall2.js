import * as THREE from 'three';
import {
  createAgedCeilingTexture,
  createBirchPlywoodTextures,
  createBlackCarpetTexture,
  createDarkWoodTexture,
  createFoliageTexture,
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
  const blackCarpetTex = createBlackCarpetTexture();
  const foliageTex = createFoliageTexture();
  const darkWoodTex = createDarkWoodTexture();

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
    blackCarpet: new THREE.MeshStandardMaterial({
      map: blackCarpetTex.map,
      bumpMap: blackCarpetTex.bumpMap,
      bumpScale: 0.014,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
    }),
    stepTrim: new THREE.MeshStandardMaterial({
      color: 0x26292b,
      roughness: 0.62,
      metalness: 0.18,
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
    doorLight: new THREE.MeshStandardMaterial({
      color: 0xfffaf0,
      emissive: 0xffe9c4,
      emissiveIntensity: 2.6,
      roughness: 0.2,
      side: THREE.DoubleSide,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x1b1e21,
      roughness: 0.46,
      metalness: 0.72,
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xc8cdd2,
      roughness: 0.3,
      metalness: 0.84,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      map: darkWoodTex,
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.05,
    }),
    lightTimber: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0xc8ae8d,
      roughness: 0.72,
      metalness: 0.02,
    }),
    boothGlass: new THREE.MeshStandardMaterial({
      color: 0x162226,
      roughness: 0.12,
      metalness: 0.35,
      transparent: true,
      opacity: 0.42,
    }),
    foliage: new THREE.MeshStandardMaterial({
      map: foliageTex.map,
      bumpMap: foliageTex.bumpMap,
      bumpScale: 0.035,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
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
    curtainValance: new THREE.MeshStandardMaterial({
      color: 0x2f2926,
      roughness: 0.94,
      metalness: 0.0,
    }),
    foyerDark: new THREE.MeshStandardMaterial({
      color: 0x141312,
      roughness: 0.95,
      metalness: 0.0,
    }),
    yellowStand: new THREE.MeshStandardMaterial({
      color: 0xcba12e,
      roughness: 0.48,
      metalness: 0.35,
    }),
    diffuserWhite: new THREE.MeshStandardMaterial({
      color: 0xd8dce0,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
    pianoKeyWhite: new THREE.MeshStandardMaterial({
      color: 0xf2efe8,
      roughness: 0.25,
      metalness: 0.02,
    }),
    pianoKeyBlack: new THREE.MeshStandardMaterial({
      color: 0x1b1917,
      roughness: 0.35,
      metalness: 0.08,
    }),
    utilityBin: new THREE.MeshStandardMaterial({
      color: 0x908e84,
      roughness: 0.68,
      metalness: 0.04,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc9a654,
      roughness: 0.32,
      metalness: 0.85,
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

  // 3. Stage Deck, Black Apron & Symmetrical 6-Step Stairs
  buildHall2Stage(root, materials);

  // 4. Ceiling Festoon Wires (4 x 5 bulbs) & Projector Drop Pole
  const ceilingMeta = buildHall2CeilingFixtures(root, materials);

  // 5. Glazed Wooden Sound / Operator Booth + Ladder
  buildHall2Booth(root, materials);

  // 6. Toggleable Stage & Hall Props
  const propsGroup = buildHall2Props(root, materials);
  optimizeStaticMeshes(propsGroup, []);
  optimizeStaticMeshes(roofGroup, []);

  // Merge remaining static meshes (excluding dynamic visibility groups & toggleable props)
  optimizeStaticMeshes(root, [leftWallGroup, rearWallGroup, roofGroup, propsGroup]);

  // 7. Studio, Daylight & Interior Lighting Rig
  const lights = buildHall2LightingRig(root, ceilingMeta);

  return {
    root,
    lights,
    materials,
    leftWallGroup,
    rearWallGroup,
    roofGroup,
    propsGroup,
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

  // Bright daylight opening behind the double doors
  const doorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(pW - 0.06, doorH - 0.04),
    mat.doorLight
  );
  doorGlow.position.set(pMidX, doorH / 2, -halfW - T + 0.01);
  shellGroup.add(doorGlow);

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

  // Subtle raised horizontal rails on closed door leaf
  for (const ry of [0.55, 1.35, 2.05]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.birchDarker);
    rail.position.set(pX0 + 0.07 + leafW / 2, ry, doorZ + 0.036);
    shellGroup.add(rail);
  }

  // Right door leaf hinged slightly ajar so daylight pours into the auditorium
  const rightLeafPivot = new THREE.Group();
  rightLeafPivot.position.set(pX1 - 0.07, 0, doorZ + 0.01);
  rightLeafPivot.rotation.y = 0.55;
  const rightLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(leafW, doorH - 0.05, 0.05),
    mat.creamDoor
  );
  rightLeaf.position.set(-leafW / 2, (doorH - 0.05) / 2, 0);
  rightLeaf.castShadow = true;
  rightLeaf.receiveShadow = true;
  rightLeafPivot.add(rightLeaf);
  for (const ry of [0.55, 1.35, 2.05]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.birchDarker);
    rail.position.set(-leafW / 2, ry, 0.026);
    rightLeafPivot.add(rail);
  }
  shellGroup.add(rightLeafPivot);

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

  // Left exit doorway reveal, bright light & draped fabric valance
  const exitGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 2.13), mat.windowLight);
  exitGlow.rotation.y = Math.PI;
  exitGlow.position.set(4.2, 1.07, halfW + 0.16);
  leftWallGroup.add(exitGlow);

  for (const dx of [3.65, 4.75]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.15, 0.2), mat.creamPlaster);
    rev.position.set(dx, 1.075, halfW + 0.08);
    leftWallGroup.add(rev);
  }
  const exitTopRev = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.04, 0.2), mat.creamPlaster);
  exitTopRev.position.set(4.2, 2.15, halfW + 0.08);
  leftWallGroup.add(exitTopRev);

  const valance = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.26, 0.08), mat.curtainValance);
  valance.position.set(4.2, 2.08, halfW - 0.06);
  leftWallGroup.add(valance);
  const sideDrape = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.95, 0.09), mat.curtainValance);
  sideDrape.position.set(3.68, 1.65, halfW - 0.065);
  sideDrape.rotation.z = -0.06;
  leftWallGroup.add(sideDrape);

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

  // Dark recessed foyer box behind central doorway opening
  const foyerBack = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.45), mat.foyerDark);
  foyerBack.rotation.y = -Math.PI / 2;
  foyerBack.position.set(halfL + 1.25, 1.225, -0.1);
  rearWallGroup.add(foyerBack);
  for (const fz of [-1.15, 0.95]) {
    const fSide = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.45), mat.foyerDark);
    fSide.rotation.y = fz < 0 ? 0 : Math.PI;
    fSide.position.set(halfL + 0.62, 1.225, fz);
    rearWallGroup.add(fSide);
  }
  const foyerCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.1), mat.foyerDark);
  foyerCeil.rotation.x = Math.PI / 2;
  foyerCeil.position.set(halfL + 0.62, 2.45, -0.1);
  rearWallGroup.add(foyerCeil);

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

  // Worn stage timber top floor
  const stageTop = new THREE.Mesh(new THREE.PlaneGeometry(bsStageLen, W), mat.stageWood);
  stageTop.rotation.x = -Math.PI / 2;
  stageTop.position.set((-halfL + PFX) / 2, SH + 0.003, 0);
  stageTop.receiveShadow = true;
  stageGroup.add(stageTop);

  // Black stage carpet runner across front of backstage
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 6.4), mat.blackCarpet);
  runner.rotation.x = -Math.PI / 2;
  runner.position.set(PFX - 1.225, SH + 0.006, 0);
  runner.receiveShadow = true;
  stageGroup.add(runner);

  // Birch cutaway cap on the exposed +Z edge of the stage base
  const stageCutCap = new THREE.Mesh(
    new THREE.BoxGeometry(bsStageLen, SH, T),
    mat.birchDarker
  );
  stageCutCap.position.set((-halfL + PFX) / 2, SH / 2, halfW + T / 2);
  stageCutCap.castShadow = true;
  stageCutCap.receiveShadow = true;
  stageGroup.add(stageCutCap);

  // Central black carpeted stage apron projecting into auditorium (X in [-2.85, -0.85], Z in [-3.02, +3.02])
  const apronLen = AX - PFX;
  const apronW = 6.04;
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(apronLen, SH, apronW),
    mat.blackCarpet
  );
  apron.position.set((PFX + AX) / 2, SH / 2, 0);
  apron.castShadow = true;
  apron.receiveShadow = true;
  stageGroup.add(apron);

  // Subtle front nosing on apron edge so silhouette stays crisp
  const apronEdge = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.032, apronW + 0.01),
    mat.stepTrim
  );
  apronEdge.position.set(AX - 0.005, SH - 0.012, 0);
  stageGroup.add(apronEdge);

  // Symmetrical 6-step black carpeted staircases flanking left (+Z) and right (-Z)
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
        mat.blackCarpet
      );
      stepBox.position.set(PFX + sLen / 2, yTop / 2, stairZ);
      stepBox.castShadow = true;
      stepBox.receiveShadow = true;
      stageGroup.add(stepBox);

      const nosing = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.02, stairW),
        mat.stepTrim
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

  // Centered black steel ceiling projector drop mount at X = 3.80, Z = 0.0
  const projGroup = new THREE.Group();
  projGroup.position.set(3.8, AH, 0);
  const topFlange = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.22), mat.darkMetal);
  topFlange.position.set(0, -0.014, 0);
  projGroup.add(topFlange);

  const dropRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 10), mat.darkMetal);
  dropRod.position.set(0, -0.32, 0);
  dropRod.castShadow = true;
  projGroup.add(dropRod);

  const mountPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.24), mat.darkMetal);
  mountPlate.position.set(0, -0.635, 0);
  mountPlate.castShadow = true;
  projGroup.add(mountPlate);

  ceilGroup.add(projGroup);

  return { wireXs, bulbY: baseWireY - 0.34 };
}

function buildHall2Booth(root, mat) {
  const boothGroup = new THREE.Group();
  boothGroup.name = 'Hall2OperatorBooth';
  root.add(boothGroup);

  const x0 = 6.6;
  const x1 = 9.48;
  const z0 = -4.46;
  const z1 = -2.06;
  const bLen = x1 - x0;
  const bWid = z1 - z0;
  const bH = 2.52;
  const midX = (x0 + x1) / 2;
  const midZ = (z0 + z1) / 2;

  // Lower dark-wood wainscoting on stage-facing (-X) and hall-facing (+Z) walls
  const frontLow = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, bWid), mat.darkWood);
  frontLow.position.set(x0 + 0.05, 0.55, midZ);
  frontLow.castShadow = true;
  frontLow.receiveShadow = true;
  boothGroup.add(frontLow);

  const sideLow = new THREE.Mesh(new THREE.BoxGeometry(bLen - 0.9, 1.1, 0.1), mat.darkWood);
  sideLow.position.set(x0 + (bLen - 0.9) / 2, 0.55, z1 - 0.05);
  sideLow.castShadow = true;
  sideLow.receiveShadow = true;
  boothGroup.add(sideLow);

  // Corner & window mullion timber posts
  for (const px of [x0 + 0.05, x0 + 1.15, x0 + 1.98, x1 - 0.05]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, bH, 0.1), mat.darkWood);
    post.position.set(px, bH / 2, z1 - 0.05);
    post.castShadow = true;
    boothGroup.add(post);
  }
  for (const pz of [z0 + 0.05, midZ, z1 - 0.05]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, bH, 0.1), mat.darkWood);
    post.position.set(x0 + 0.05, bH / 2, pz);
    post.castShadow = true;
    boothGroup.add(post);
  }

  // Paneled booth door on rear-right side of +Z face
  const boothDoor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.2, 0.08), mat.darkWood);
  boothDoor.position.set(x1 - 0.48, 1.1, z1 - 0.05);
  boothDoor.castShadow = true;
  boothGroup.add(boothDoor);

  // Observation window glass panes (Y in [1.10, 2.20])
  const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(0.025, 1.1, bWid - 0.14), mat.boothGlass);
  frontGlass.position.set(x0 + 0.05, 1.65, midZ);
  boothGroup.add(frontGlass);

  const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(bLen - 1.0, 1.1, 0.025), mat.boothGlass);
  sideGlass.position.set(x0 + (bLen - 0.9) / 2, 1.65, z1 - 0.05);
  boothGroup.add(sideGlass);

  // Upper wooden header & roof cornice
  const frontTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.32, bWid), mat.darkWood);
  frontTop.position.set(x0 + 0.05, 2.36, midZ);
  frontTop.castShadow = true;
  boothGroup.add(frontTop);

  const sideTop = new THREE.Mesh(new THREE.BoxGeometry(bLen, 0.32, 0.12), mat.darkWood);
  sideTop.position.set(midX, 2.36, z1 - 0.05);
  sideTop.castShadow = true;
  boothGroup.add(sideTop);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(bLen + 0.08, 0.1, bWid + 0.08), mat.darkWood);
  roof.position.set(midX, bH + 0.02, midZ);
  roof.castShadow = true;
  roof.receiveShadow = true;
  boothGroup.add(roof);

  // Interior operator desk counter
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, bWid - 0.2), mat.lightTimber);
  desk.position.set(x0 + 0.42, 0.98, midZ);
  boothGroup.add(desk);

  // Leaning aluminum ladder against the -X face of the booth
  const ladder = new THREE.Group();
  ladder.position.set(x0 - 0.28, 0, midZ + 0.42);
  ladder.rotation.z = -0.2;
  const ladderH = 2.65;
  for (const side of [-0.19, 0.19]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, ladderH, 0.055), mat.aluminum);
    rail.position.set(0, ladderH / 2, side);
    rail.castShadow = true;
    ladder.add(rail);
  }
  for (let i = 0; i < 8; i++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.024, 0.36), mat.aluminum);
    rung.position.set(0, 0.3 + i * 0.3, 0);
    ladder.add(rung);
  }
  boothGroup.add(ladder);
}

function createBench(mat, length = 1.9) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, length), mat.darkWood);
  seat.position.set(0, 0.44, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  g.add(seat);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.34, length), mat.darkWood);
  back.position.set(-0.18, 0.72, 0);
  back.rotation.z = 0.1;
  back.castShadow = true;
  g.add(back);

  for (const lz of [-length / 2 + 0.14, length / 2 - 0.14]) {
    for (const lx of [-0.14, 0.14]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.44, 0.03), mat.darkMetal);
      leg.position.set(lx, 0.22, lz);
      leg.castShadow = true;
      g.add(leg);
    }
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.46, 0.03), mat.darkMetal);
    post.position.set(-0.16, 0.64, lz);
    g.add(post);
  }
  return g;
}

function createTripodStand(mat, height = 2.05, colorMat = mat.darkMetal) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, height, 8), colorMat);
  pole.position.y = height / 2 + 0.22;
  pole.castShadow = true;
  g.add(pole);

  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.62, 6), colorMat);
    leg.position.set(Math.cos(a) * 0.22, 0.24, Math.sin(a) * 0.22);
    leg.rotation.z = Math.cos(a) * 0.78;
    leg.rotation.x = -Math.sin(a) * 0.78;
    leg.castShadow = true;
    g.add(leg);
  }
  return g;
}

function buildHall2Props(root, mat) {
  const propsGroup = new THREE.Group();
  propsGroup.name = 'Hall2Props';
  root.add(propsGroup);

  const stageY = HALL2.stageHeight;

  // 1. Freestanding Green Foliage Backdrop Panel on stage
  const foliageGroup = new THREE.Group();
  foliageGroup.position.set(-7.65, stageY, 0.25);

  const crateFrame = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.25, 2.15), mat.lightTimber);
  crateFrame.position.y = 1.125;
  crateFrame.castShadow = true;
  crateFrame.receiveShadow = true;
  foliageGroup.add(crateFrame);

  const foliageFront = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.18, 2.1), mat.foliage);
  foliageFront.position.set(0.03, 1.12, 0);
  foliageFront.castShadow = true;
  foliageFront.receiveShadow = true;
  foliageGroup.add(foliageFront);

  propsGroup.add(foliageGroup);

  // 2. Dark-Wood Upright Piano on stage (facing +X)
  const piano = new THREE.Group();
  piano.position.set(-8.1, stageY, -1.75);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.24, 1.48), mat.darkWood);
  body.position.set(-0.08, 0.62, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  piano.add(body);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 1.52), mat.darkWood);
  lid.position.set(-0.06, 1.26, 0);
  lid.castShadow = true;
  piano.add(lid);

  const keybed = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.08, 1.46), mat.darkWood);
  keybed.position.set(0.24, 0.71, 0);
  keybed.castShadow = true;
  piano.add(keybed);

  const keys = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 1.24), mat.pianoKeyWhite);
  keys.position.set(0.26, 0.76, 0);
  piano.add(keys);

  const sharps = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 1.18), mat.pianoKeyBlack);
  sharps.position.set(0.22, 0.778, 0);
  piano.add(sharps);

  for (const lz of [-0.66, 0.66]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.08), mat.darkWood);
    leg.position.set(0.32, 0.34, lz);
    leg.castShadow = true;
    piano.add(leg);
  }

  for (const pz of [-0.08, 0.08]) {
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.03), mat.brass);
    pedal.position.set(0.19, 0.08, pz);
    piano.add(pedal);
  }

  // Simple muted grey-beige utility bin in front of piano
  const bin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 0.54), mat.utilityBin);
  bin.position.set(0.55, 0.17, 0.05);
  bin.castShadow = true;
  bin.receiveShadow = true;
  piano.add(bin);

  propsGroup.add(piano);

  // 3. Stage Utility Table & Twin LED Work-Light Stand
  const stageTable = new THREE.Group();
  stageTable.position.set(-7.8, stageY, 1.95);
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.88), mat.lightTimber);
  tTop.position.y = 0.76;
  tTop.castShadow = true;
  stageTable.add(tTop);
  for (const lx of [-0.26, 0.26]) {
    for (const lz of [-0.38, 0.38]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.76, 0.045), mat.lightTimber);
      leg.position.set(lx, 0.38, lz);
      leg.castShadow = true;
      stageTable.add(leg);
    }
  }
  propsGroup.add(stageTable);

  const workLight = createTripodStand(mat, 1.55, mat.yellowStand);
  workLight.position.set(-7.8, stageY, 2.75);
  const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.36), mat.yellowStand);
  crossbar.position.y = 1.78;
  workLight.add(crossbar);
  for (const lz of [-0.14, 0.14]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.12), mat.whitePlastic);
    lamp.position.set(0.04, 1.88, lz);
    workLight.add(lamp);
  }
  propsGroup.add(workLight);

  // 4. Studio Lighting Tripods / Octabox Softboxes beside the operator booth
  const octaStand = createTripodStand(mat, 2.05);
  octaStand.position.set(6.05, 0, -2.75);
  octaStand.rotation.y = Math.PI * 0.82;
  const octaCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.56, 0.42, 8),
    mat.exteriorShell
  );
  octaCone.rotation.x = Math.PI / 2;
  octaCone.position.set(0, 2.28, 0.12);
  octaCone.castShadow = true;
  octaStand.add(octaCone);
  const octaFront = new THREE.Mesh(new THREE.CircleGeometry(0.54, 8), mat.diffuserWhite);
  octaFront.position.set(0, 2.28, 0.335);
  octaStand.add(octaFront);
  propsGroup.add(octaStand);

  const reflStand = createTripodStand(mat, 1.85);
  reflStand.position.set(5.55, 0, -3.35);
  reflStand.rotation.y = Math.PI * 0.9;
  for (const ry of [1.52, 2.02]) {
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.16, 12), mat.darkMetal);
    dish.rotation.x = Math.PI / 2;
    dish.position.set(0, ry, 0.08);
    dish.castShadow = true;
    reflStand.add(dish);
  }
  propsGroup.add(reflStand);

  const scrimStand = new THREE.Group();
  scrimStand.position.set(6.25, 0, -3.45);
  scrimStand.rotation.y = 0.25;
  const scrimFrame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.92), mat.diffuserWhite);
  scrimFrame.position.y = 1.48;
  scrimFrame.castShadow = true;
  scrimStand.add(scrimFrame);
  for (const lz of [-0.42, 0.42]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.04, 0.035), mat.darkMetal);
    leg.position.set(0, 0.52, lz);
    leg.castShadow = true;
    scrimStand.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.04), mat.darkMetal);
    foot.position.set(0, 0.0125, lz);
    scrimStand.add(foot);
  }
  propsGroup.add(scrimStand);

  // 5. Wooden Auditorium Benches & Rear-Left Table (spaced cleanly with zero overlap)
  const rightBench = createBench(mat, 2.15);
  rightBench.position.set(4.2, 0, -4.05);
  rightBench.rotation.y = Math.PI / 2;
  propsGroup.add(rightBench);

  const rearBench = createBench(mat, 1.8);
  rearBench.position.set(9.05, 0, 1.7);
  rearBench.rotation.y = Math.PI;
  propsGroup.add(rearBench);

  const stackBench1 = createBench(mat, 1.55);
  stackBench1.position.set(9.05, 0, 3.58);
  stackBench1.rotation.y = Math.PI;
  propsGroup.add(stackBench1);

  const stackBench2 = createBench(mat, 1.55);
  stackBench2.position.set(9.05, 0.46, 3.58);
  stackBench2.rotation.y = Math.PI;
  propsGroup.add(stackBench2);

  const cornerTable = new THREE.Group();
  cornerTable.position.set(7.85, 0, 3.45);
  const ctTop = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.9), mat.lightTimber);
  ctTop.position.y = 0.75;
  ctTop.castShadow = true;
  cornerTable.add(ctTop);
  for (const lx of [-0.31, 0.31]) {
    for (const lz of [-0.4, 0.4]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.75, 0.05), mat.lightTimber);
      leg.position.set(lx, 0.375, lz);
      cornerTable.add(leg);
    }
  }
  propsGroup.add(cornerTable);

  return propsGroup;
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

  // Daylight SpotLights pouring through backstage windows & open right double door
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

  const doorSun = new THREE.SpotLight(0xffeed0, 120, 18, Math.PI / 2.8, 0.6, 1.35);
  doorSun.position.set(1.95, 2.2, -4.3);
  doorSun.target.position.set(1.5, 0.0, 0.8);
  doorSun.castShadow = false;
  doorSun.userData.baseIntensity = 120;
  root.add(doorSun);
  root.add(doorSun.target);
  daylightLights.push(doorSun);

  // 4 warm-white PointLights aligned beneath the 4 festoon rows
  const festoonLights = [];
  for (const wx of ceilingMeta.wireXs) {
    const pt = new THREE.PointLight(0xffebc8, 22, 16, 1.55);
    pt.position.set(wx, ceilingMeta.bulbY - 0.15, 0);
    pt.userData.baseIntensity = 22;
    root.add(pt);
    festoonLights.push(pt);
  }

  // Subtle warm accent SpotLight inside backstage illuminating foliage panel & piano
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
  meta: '19.2×9.0×6.7 м · арка, сцена, будка, окна',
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
    { key: 'props', label: 'Мебель и реквизит', defaultValue: true },
  ],
  build() {
    const built = buildAuditoriumHallScene();
    const { root, lights, materials, leftWallGroup, rearWallGroup, roofGroup, propsGroup } = built;

    return {
      root,
      lights,
      materials,
      applyLighting(moodCfg, toggleState) {
        const festoonEnabled = Boolean(toggleState.festoon);
        const daylightEnabled = Boolean(toggleState.daylight);
        const propsEnabled = Boolean(toggleState.props);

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
        materials.doorLight.emissiveIntensity = daylightEnabled
          ? 2.6 * Math.max(0.18, moodCfg.daylightMult)
          : 0.08;

        lights.stageSpot.visible = moodCfg.stageSpotMult > 0;
        lights.stageSpot.intensity = lights.stageSpot.userData.baseIntensity * moodCfg.stageSpotMult;

        if (propsGroup) {
          propsGroup.visible = propsEnabled;
        }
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
