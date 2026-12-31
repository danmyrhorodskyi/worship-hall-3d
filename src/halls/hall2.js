import * as THREE from 'three';
import {
  createBirchPlywoodTextures,
  createFreeColorBadgeTexture,
  createFreeColorLedFaceTexture,
  createHeatheredCarpetTexture,
  createLedScreenTexture,
  createStudioFloorTexture,
  createWalnutPanelTexture,
  createWalnutPlankTexture,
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
  const carpetTex = createHeatheredCarpetTexture();
  const walnutPlankTex = createWalnutPlankTexture();
  const walnutPanelTex = createWalnutPanelTexture();
  const freeColorFaceTex = createFreeColorLedFaceTexture();
  const freeColorBadgeTex = createFreeColorBadgeTexture();
  const ledScreenTex = createLedScreenTexture();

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
    interiorWhite: new THREE.MeshStandardMaterial({
      color: 0xf4f4f1,
      roughness: 0.92,
      metalness: 0.0,
      shadowSide: THREE.DoubleSide,
    }),
    auditoriumCarpet: new THREE.MeshStandardMaterial({
      map: carpetTex.map,
      bumpMap: carpetTex.bumpMap,
      bumpScale: 0.012,
      color: 0xf2efea,
      roughness: 0.94,
      metalness: 0.0,
    }),
    stageWalnut: new THREE.MeshStandardMaterial({
      map: walnutPlankTex.map,
      bumpMap: walnutPlankTex.bumpMap,
      bumpScale: 0.006,
      color: 0xffffff,
      roughness: 0.58,
      metalness: 0.04,
    }),
    stageFasciaWood: new THREE.MeshStandardMaterial({
      map: walnutPanelTex,
      color: 0xf2e8de,
      roughness: 0.54,
      metalness: 0.03,
    }),
    stageEdgeTrim: new THREE.MeshStandardMaterial({
      color: 0x452b18,
      roughness: 0.42,
      metalness: 0.06,
    }),
    windowFrame: new THREE.MeshStandardMaterial({
      color: 0x5b3f28,
      roughness: 0.72,
      metalness: 0.04,
    }),
    creamDoor: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0xa68360,
      roughness: 0.64,
      metalness: 0.03,
    }),
    doorRail: new THREE.MeshStandardMaterial({
      color: 0x7a5c3f,
      roughness: 0.58,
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
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xd0d4d8,
      roughness: 0.28,
      metalness: 0.88,
    }),
    par64Lens: new THREE.MeshStandardMaterial({
      color: 0xfff3d8,
      emissive: 0xffdfa8,
      emissiveIntensity: 2.2,
      roughness: 0.18,
      metalness: 0.1,
    }),
    freeColorFace: new THREE.MeshStandardMaterial({
      map: freeColorFaceTex,
      emissiveMap: freeColorFaceTex,
      color: 0xffffff,
      emissive: 0xfffdf8,
      emissiveIntensity: 1.45,
      roughness: 0.24,
      metalness: 0.25,
    }),
    freeColorBadge: new THREE.MeshStandardMaterial({
      map: freeColorBadgeTex,
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.05,
    }),
    ledScreenMat: new THREE.MeshStandardMaterial({
      map: ledScreenTex,
      emissiveMap: ledScreenTex,
      color: 0x4b5868,
      emissive: 0xffffff,
      emissiveIntensity: 0.95,
      roughness: 0.78,
      metalness: 0.02,
    }),
    downlightTrim: new THREE.MeshStandardMaterial({
      color: 0xf0f0ec,
      roughness: 0.42,
      metalness: 0.12,
    }),
    houseLightLens: new THREE.MeshStandardMaterial({
      color: 0xfffaf0,
      emissive: 0xfff0d4,
      emissiveIntensity: 2.1,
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
  const { leftWallGroup, rearWallGroup, roofGroup, ceilingAttachments } = buildHall2Shell(
    root,
    materials
  );

  // 3. Unified Wooden Stage Deck, Apron & Symmetrical 6-Step Stairs
  buildHall2Stage(root, materials);

  // 4. Ceiling-Mounted Elements (all live inside ceilingAttachments so they hide cleanly with the ceiling)
  const ceilingMeta = buildHall2CeilingFixtures(ceilingAttachments, materials);
  const rigMeta = buildHall2TrussesAndLights(ceilingAttachments, materials);

  // 5. Floor-Standing 16:9 Modular LED Video Wall (stays visible on high top view)
  const ledMeta = buildHall2LedScreen(root, materials, rigMeta);

  optimizeStaticMeshes(roofGroup, []);

  // Merge remaining static meshes (excluding dynamic visibility groups)
  optimizeStaticMeshes(root, [leftWallGroup, rearWallGroup, roofGroup]);

  // 6. Studio, Daylight & Stage Fixture Lighting Rig
  const lights = buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta);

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

  // Auditorium warm stone-greige commercial loop carpet (X in [-2.85, +9.60])
  const audLen = halfL - PFX;
  const floorPlane = new THREE.Mesh(new THREE.PlaneGeometry(audLen, W), mat.auditoriumCarpet);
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
    mat.interiorWhite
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
  const bsRightInner = new THREE.Mesh(bsRightInnerGeo, mat.interiorWhite);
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
  const audRightInner = new THREE.Mesh(audRightInnerGeo, mat.interiorWhite);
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
    const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.02, 0.04, depth), mat.interiorWhite);
    sill.position.set(wx, winY0 + 0.015, revealCenterZ);
    sill.receiveShadow = true;
    targetGroup.add(sill);

    const head = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.02, 0.04, depth), mat.interiorWhite);
    head.position.set(wx, winY1 - 0.015, revealCenterZ);
    targetGroup.add(head);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.04, winH, depth), mat.interiorWhite);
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
  const revealDepth = T - 0.08;

  // Mint-green side & top reveals (recessed behind outer -Z shell face so zero z-fighting shows outside)
  for (const px of [pX0 + 0.015, pX1 - 0.015]) {
    const rev = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, portalH, revealDepth),
      mat.interiorWhite
    );
    rev.position.set(px, portalH / 2, -halfW - revealDepth / 2);
    rev.receiveShadow = true;
    shellGroup.add(rev);
  }
  const topRev = new THREE.Mesh(
    new THREE.BoxGeometry(pW, 0.03, revealDepth),
    mat.interiorWhite
  );
  topRev.position.set(pMidX, portalH - 0.015, -halfW - revealDepth / 2);
  shellGroup.add(topRev);

  // Solid exterior wall backing spanning the full portal height [0, 3.98] so the outside -Z face is completely opaque and seamless
  const portalExteriorCap = new THREE.Mesh(
    new THREE.BoxGeometry(pW + 0.12, portalH + 0.06, 0.08),
    mat.exteriorShell
  );
  portalExteriorCap.position.set(pMidX, portalH / 2, -halfW - T + 0.042);
  portalExteriorCap.castShadow = true;
  portalExteriorCap.receiveShadow = true;
  shellGroup.add(portalExteriorCap);

  // Recessed mint-green upper panel above doors (Y in [2.45, 3.95], 5mm clear of portalExteriorCap)
  const upperPortalPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(pW, portalH - doorH),
    mat.interiorWhite
  );
  upperPortalPanel.position.set(pMidX, doorH + (portalH - doorH) / 2, -halfW - 0.275);
  upperPortalPanel.receiveShadow = true;
  shellGroup.add(upperPortalPanel);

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
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.doorRail);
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
    const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.14, 0.09, 0.025), mat.doorRail);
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
  // Main extruded body uses white plaster so all inner arch jambs & curved soffit are crisp white.
  const prosDepth = PFX - BSX;
  const archHalfSpan = 2.95;
  const archJambY = 4.02;
  const archCrownY = 4.58;

  const prosShape = new THREE.Shape();
  prosShape.moveTo(-halfW, SH);
  prosShape.lineTo(-archHalfSpan, SH);
  prosShape.lineTo(-archHalfSpan, archJambY);
  addArchPoints(prosShape, archHalfSpan, archJambY, archCrownY, 28, false);
  prosShape.lineTo(archHalfSpan, SH);
  prosShape.lineTo(halfW, SH);
  prosShape.lineTo(halfW, BH);
  prosShape.lineTo(-halfW, BH);
  prosShape.closePath();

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

  const prosWall = new THREE.Mesh(prosGeo, mat.interiorWhite);
  prosWall.position.set(BSX, 0, 0);
  prosWall.castShadow = true;
  prosWall.receiveShadow = true;
  shellGroup.add(prosWall);

  // Auditorium-facing side of the proscenium wall (at X = PFX + 0.006, normal +X) — unified crisp white
  const prosFrontShape = new THREE.Shape();
  prosFrontShape.moveTo(-halfW, SH);
  prosFrontShape.lineTo(-archHalfSpan, SH);
  prosFrontShape.lineTo(-archHalfSpan, archJambY);
  addArchPoints(prosFrontShape, archHalfSpan, archJambY, archCrownY, 28, false);
  prosFrontShape.lineTo(archHalfSpan, SH);
  prosFrontShape.lineTo(halfW, SH);
  prosFrontShape.lineTo(halfW, AH);
  prosFrontShape.lineTo(-halfW, AH);
  prosFrontShape.closePath();
  const prosFrontGeo = new THREE.ShapeGeometry(prosFrontShape);
  normalizeShapeUVs(prosFrontGeo, -halfW, W, SH, AH - SH);
  prosFrontGeo.rotateY(Math.PI / 2);
  const prosFrontMesh = new THREE.Mesh(prosFrontGeo, mat.interiorWhite);
  prosFrontMesh.position.set(PFX + 0.006, 0, 0);
  prosFrontMesh.receiveShadow = true;
  shellGroup.add(prosFrontMesh);

  // Backstage-facing side of the proscenium wall (at X = BSX - 0.006, normal -X) — weathered concrete
  const prosBackGeo = new THREE.ShapeGeometry(prosShape);
  normalizeShapeUVs(prosBackGeo, -halfW, W, SH, BH - SH);
  prosBackGeo.rotateY(-Math.PI / 2);
  const prosBackMesh = new THREE.Mesh(prosBackGeo, mat.interiorWhite);
  prosBackMesh.position.set(BSX - 0.006, 0, 0);
  prosBackMesh.receiveShadow = true;
  shellGroup.add(prosBackMesh);

  // Solid exterior upper fly-loft step wall above auditorium roof (X = PFX, Y in [5.20, 7.06])
  const flyLoftFace = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, BH + T - AH, W + 2 * T),
    mat.exteriorShell
  );
  flyLoftFace.position.set(PFX - 0.016, AH + (BH + T - AH) / 2, 0);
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

  // D. Stepped Roof Slabs & Ceilings (grouped so high overhead views hide roof AND ceiling-mounted gear)
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Hall2RoofCutaway';
  shellGroup.add(roofGroup);

  const ceilingAttachments = new THREE.Group();
  ceilingAttachments.name = 'Hall2CeilingAttachments';
  roofGroup.add(ceilingAttachments);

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

  // Pure solid white ceiling underside in backstage
  const bsInnerLen = BSX - -halfL;
  const bsCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(bsInnerLen, W),
    mat.interiorWhite
  );
  bsCeilingInner.rotation.x = Math.PI / 2;
  bsCeilingInner.position.set((-halfL + BSX) / 2, BH - 0.005, 0);
  bsCeilingInner.receiveShadow = true;
  roofGroup.add(bsCeilingInner);

  // Auditorium roof slab (X in [-2.85, +9.60], Y in [5.20, 5.56])
  const audRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(audLen, T, W + 2 * T),
    mat.exteriorShell
  );
  audRoofSlab.position.set((PFX + halfL) / 2, AH + T / 2, 0);
  audRoofSlab.castShadow = true;
  audRoofSlab.receiveShadow = true;
  roofGroup.add(audRoofSlab);

  // Pure solid white ceiling underside in auditorium
  const audCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(audLen, W),
    mat.interiorWhite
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
  const bsLeftMesh = new THREE.Mesh(bsLeftGeo, mat.interiorWhite);
  bsLeftMesh.position.set(0, 0, halfW - 0.008);
  bsLeftMesh.castShadow = true;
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
  const audLeftMesh = new THREE.Mesh(audLeftGeo, mat.interiorWhite);
  audLeftMesh.position.set(0, 0, halfW - 0.008);
  audLeftMesh.castShadow = true;
  audLeftMesh.receiveShadow = true;
  leftWallGroup.add(audLeftMesh);

  // Left exit doorway reveal, wooden frame, and closed paneled door (no glow/drapes)
  for (const dx of [3.65, 4.75]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.15, 0.2), mat.interiorWhite);
    rev.position.set(dx, 1.075, halfW + 0.08);
    leftWallGroup.add(rev);
  }
  const exitTopRev = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.04, 0.2), mat.interiorWhite);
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
      mat.doorRail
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
  const rearMesh = new THREE.Mesh(rearGeo, mat.interiorWhite);
  rearMesh.position.set(halfL - 0.008, 0, 0);
  rearMesh.castShadow = true;
  rearMesh.receiveShadow = true;
  rearWallGroup.add(rearMesh);

  // Closed recessed rear double doors (Z in [-0.85, +0.65], Y in [0, 2.25])
  const rZ0 = -0.85;
  const rZ1 = 0.65;
  const rMidZ = (rZ0 + rZ1) / 2;
  const rW = rZ1 - rZ0;
  const rH = 2.25;

  for (const rz of [rZ0, rZ1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.15, rH, 0.04), mat.interiorWhite);
    rev.position.set(halfL + 0.065, rH / 2, rz);
    rev.castShadow = true;
    rearWallGroup.add(rev);
  }
  const rearTopRev = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.04, rW + 0.04), mat.interiorWhite);
  rearTopRev.position.set(halfL + 0.065, rH, rMidZ);
  rearTopRev.castShadow = true;
  rearWallGroup.add(rearTopRev);

  const rearDoorX = halfL + 0.08;
  const rearLintel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, rW), mat.windowFrame);
  rearLintel.position.set(rearDoorX, rH - 0.03, rMidZ);
  rearLintel.castShadow = true;
  rearWallGroup.add(rearLintel);
  for (const rz of [rZ0 + 0.04, rZ1 - 0.04]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, rH, 0.06), mat.windowFrame);
    jamb.position.set(rearDoorX, rH / 2, rz);
    jamb.castShadow = true;
    rearWallGroup.add(jamb);
  }

  const rearDoorBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, rH + 0.8, rW + 0.4),
    mat.exteriorShell
  );
  rearDoorBack.position.set(halfL + 0.145, (rH + 0.72) / 2, rMidZ);
  rearDoorBack.castShadow = true;
  rearWallGroup.add(rearDoorBack);

  const rearLeafW = (rW - 0.14) / 2;
  const rearLeafH = rH - 0.06;
  for (const side of [-1, 1]) {
    const leafZ = rMidZ + side * (rearLeafW / 2 + 0.005);
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, rearLeafH, rearLeafW),
      mat.creamDoor
    );
    leaf.position.set(rearDoorX, rearLeafH / 2, leafZ);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    rearWallGroup.add(leaf);

    for (const ry of [0.5, 1.24, 1.88]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.08, rearLeafW - 0.12),
        mat.doorRail
      );
      rail.position.set(rearDoorX - 0.028, ry, leafZ);
      rearWallGroup.add(rail);
    }

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.022), mat.darkMetal);
    handle.position.set(rearDoorX - 0.042, 1.04, rMidZ + side * 0.065);
    rearWallGroup.add(handle);
  }

  return { leftWallGroup, rearWallGroup, roofGroup, ceilingAttachments };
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

  // Satin-oiled smoked walnut wide planks across entire backstage & stage deck
  const stageTop = new THREE.Mesh(new THREE.PlaneGeometry(bsStageLen, W), mat.stageWalnut);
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
    const mesh = new THREE.Mesh(geo, mat.stageWalnut);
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

  // Central walnut stage apron projecting into auditorium (X in [-2.85, -0.85], Z in [-3.02, +3.02])
  const apronLen = AX - PFX;
  const apronW = 6.04;
  const apronCenterX = (PFX + AX) / 2;
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(apronLen, SH, apronW),
    mat.stageFasciaWood
  );
  apron.position.set(apronCenterX, SH / 2, 0);
  apron.castShadow = true;
  apron.receiveShadow = true;
  stageGroup.add(apron);

  stageGroup.add(makeStageTopPlane(apronLen, apronW, apronCenterX, 0, SH));

  // Crisp overhanging solid dark-walnut bullnose stage cap along front and exposed flanks
  const apronFrontCap = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.042, apronW + 0.05),
    mat.stageEdgeTrim
  );
  apronFrontCap.position.set(AX + 0.014, SH - 0.016, 0);
  apronFrontCap.castShadow = true;
  apronFrontCap.receiveShadow = true;
  stageGroup.add(apronFrontCap);

  for (const side of [-1, 1]) {
    const flankCap = new THREE.Mesh(
      new THREE.BoxGeometry(apronLen + 0.02, 0.042, 0.042),
      mat.stageEdgeTrim
    );
    flankCap.position.set(apronCenterX, SH - 0.016, side * (apronW / 2 + 0.008));
    flankCap.castShadow = true;
    flankCap.receiveShadow = true;
    stageGroup.add(flankCap);
  }

  // Cathedral-style recessed walnut wainscoting details on apron front face
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, 0.095, apronW + 0.02),
    mat.stageEdgeTrim
  );
  baseboard.position.set(AX + 0.014, 0.0475, 0);
  baseboard.receiveShadow = true;
  stageGroup.add(baseboard);

  const friezeRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.065, apronW),
    mat.stageEdgeTrim
  );
  friezeRail.position.set(AX + 0.01, SH - 0.072, 0);
  friezeRail.receiveShadow = true;
  stageGroup.add(friezeRail);

  const stileH = SH - 0.18;
  for (const sz of [-2.97, -1.5, 0, 1.5, 2.97]) {
    const stile = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, stileH, 0.075),
      mat.stageEdgeTrim
    );
    stile.position.set(AX + 0.011, 0.095 + stileH / 2, sz);
    stile.castShadow = true;
    stile.receiveShadow = true;
    stageGroup.add(stile);
  }

  // Symmetrical 6-step walnut staircases flanking left (+Z) and right (-Z)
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
        mat.stageFasciaWood
      );
      stepBox.position.set(PFX + sLen / 2, yTop / 2, stairZ);
      stepBox.castShadow = true;
      stepBox.receiveShadow = true;
      stageGroup.add(stepBox);

      stageGroup.add(makeStageTopPlane(sLen, stairW, PFX + sLen / 2, stairZ, yTop));

      const nosing = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.028, stairW + 0.012),
        mat.stageEdgeTrim
      );
      nosing.position.set(xFront + 0.006, yTop - 0.011, stairZ);
      nosing.castShadow = true;
      nosing.receiveShadow = true;
      stageGroup.add(nosing);
    }
  }
}

function buildHall2CeilingFixtures(root, mat) {
  const { auditoriumHeight: AH, backstageHeight: BH } = HALL2;

  const ceilGroup = new THREE.Group();
  ceilGroup.name = 'Hall2CeilingFixtures';
  root.add(ceilGroup);

  const trimGeo = new THREE.CylinderGeometry(0.135, 0.142, 0.014, 18);
  const baffleGeo = new THREE.CylinderGeometry(0.096, 0.104, 0.018, 16);
  const lensGeo = new THREE.CircleGeometry(0.092, 16);

  function addDownlight(x, ceilY, z) {
    const trim = new THREE.Mesh(trimGeo, mat.downlightTrim);
    trim.position.set(x, ceilY - 0.009, z);
    ceilGroup.add(trim);

    const baffle = new THREE.Mesh(baffleGeo, mat.darkMetal);
    baffle.position.set(x, ceilY - 0.012, z);
    ceilGroup.add(baffle);

    const lens = new THREE.Mesh(lensGeo, mat.houseLightLens);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, ceilY - 0.022, z);
    ceilGroup.add(lens);
  }

  // Auditorium flush recessed architectural LED downlights (4 x 3 = 12 fixtures, clear of frontTrussX = 2.35)
  const audRowsX = [-1.1, 1.55, 4.75, 7.95];
  const audColsZ = [-2.85, 0, 2.85];
  for (const x of audRowsX) {
    for (const z of audColsZ) {
      addDownlight(x, AH, z);
    }
  }

  // Backstage flush recessed work downlights (2 x 2 = 4 fixtures straddling backTrussX = -6.1)
  const bsRowsX = [-8.1, -4.7];
  const bsColsZ = [-2.2, 2.2];
  for (const x of bsRowsX) {
    for (const z of bsColsZ) {
      addDownlight(x, BH, z);
    }
  }

  return { audRowsX, audLightY: AH - 0.35, bsLightX: -6.2, bsLightY: BH - 0.45 };
}

function createTrussClamp(mat, chordRadius = 0.018) {
  const clamp = new THREE.Group();
  const collarOuterR = chordRadius + 0.016;

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(chordRadius + 0.008, 0.01, 8, 18),
    mat.aluminum
  );
  ring.scale.set(1, 1, 1.75);
  clamp.add(ring);

  const lockEar = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.024, 0.036), mat.aluminum);
  lockEar.position.set(collarOuterR + 0.004, 0.004, 0);
  clamp.add(lockEar);

  const knob = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.056, 0.016), mat.darkMetal);
  knob.position.set(collarOuterR + 0.028, 0.004, 0);
  knob.rotation.x = 0.35;
  clamp.add(knob);

  const babyPinLen = 0.075;
  const spigot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009, 0.009, babyPinLen, 10),
    mat.aluminum
  );
  spigot.position.set(0, -collarOuterR - babyPinLen / 2, 0);
  clamp.add(spigot);

  return { group: clamp, pinTipY: -collarOuterR - babyPinLen };
}

function createBoxTruss(parent, trussX, trussY, lengthZ, ceilingY, mat, bays = 18) {
  const group = new THREE.Group();
  parent.add(group);

  const zStart = -lengthZ / 2;
  const halfBox = 0.13;
  const chordRadius = 0.018;

  // 4 brushed-aluminum main horizontal chords along Z
  const chordGeo = new THREE.CylinderGeometry(chordRadius, chordRadius, lengthZ, 10);
  chordGeo.rotateX(Math.PI / 2);
  for (const [dx, dy] of [
    [-halfBox, -halfBox],
    [halfBox, -halfBox],
    [-halfBox, halfBox],
    [halfBox, halfBox],
  ]) {
    const chord = new THREE.Mesh(chordGeo, mat.aluminum);
    chord.position.set(trussX + dx, trussY + dy, 0);
    chord.castShadow = true;
    group.add(chord);
  }

  const yUp = new THREE.Vector3(0, 1, 0);
  function addStrut(p1, p2, radius = 0.009) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, len, 6),
      mat.aluminum
    );
    strut.position.copy(p1).add(p2).multiplyScalar(0.5);
    strut.quaternion.setFromUnitVectors(yUp, dir.normalize());
    group.add(strut);
  }

  const bayLen = lengthZ / bays;
  for (let i = 0; i <= bays; i++) {
    const z0 = zStart + i * bayLen;
    if (i === 0 || i === bays || i % 2 === 0) {
      const p00 = new THREE.Vector3(trussX - halfBox, trussY - halfBox, z0);
      const p10 = new THREE.Vector3(trussX + halfBox, trussY - halfBox, z0);
      const p11 = new THREE.Vector3(trussX + halfBox, trussY + halfBox, z0);
      const p01 = new THREE.Vector3(trussX - halfBox, trussY + halfBox, z0);
      addStrut(p00, p10, 0.011);
      addStrut(p10, p11, 0.011);
      addStrut(p11, p01, 0.011);
      addStrut(p01, p00, 0.011);
    }

    if (i < bays) {
      const z1 = z0 + bayLen;
      const flip = i % 2 === 0;
      addStrut(
        new THREE.Vector3(trussX + halfBox, trussY + (flip ? -halfBox : halfBox), z0),
        new THREE.Vector3(trussX + halfBox, trussY + (flip ? halfBox : -halfBox), z1)
      );
      addStrut(
        new THREE.Vector3(trussX - halfBox, trussY + (flip ? halfBox : -halfBox), z0),
        new THREE.Vector3(trussX - halfBox, trussY + (flip ? -halfBox : halfBox), z1)
      );
      addStrut(
        new THREE.Vector3(trussX + (flip ? -halfBox : halfBox), trussY + halfBox, z0),
        new THREE.Vector3(trussX + (flip ? halfBox : -halfBox), trussY + halfBox, z1)
      );
      addStrut(
        new THREE.Vector3(trussX + (flip ? halfBox : -halfBox), trussY - halfBox, z0),
        new THREE.Vector3(trussX + (flip ? -halfBox : halfBox), trussY - halfBox, z1)
      );
    }
  }

  // 3 dark steel vertical drop rods + square ceiling anchor plates up to ceilingY
  const rodLen = Math.max(0.08, ceilingY - (trussY + halfBox));
  const hangerSpan = Math.min(lengthZ * 0.42, lengthZ / 2 - 0.35);
  for (const hz of [-hangerSpan, 0, hangerSpan]) {
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, rodLen, 8),
      mat.darkMetal
    );
    rod.position.set(trussX, trussY + halfBox + rodLen / 2, hz);
    group.add(rod);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.18), mat.darkMetal);
    plate.position.set(trussX, ceilingY - 0.014, hz);
    group.add(plate);
  }

  return { group, halfBox, chordRadius };
}

function buildPar64LongNoseFixture(mat) {
  const headPivot = new THREE.Group();

  // Slim matte-black cylindrical barrel (local +Z = front lens direction)
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.32, 18),
    mat.darkMetal
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0, 0.035);
  barrel.castShadow = true;
  headPivot.add(barrel);

  // Stepped rear cooling-vent collar ring
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.088, 0.04, 18),
    mat.darkMetal
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0, -0.085);
  headPivot.add(collar);

  // Hemispherical rear lamp-cap dome
  const rearDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.082, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    mat.darkMetal
  );
  rearDome.rotation.x = -Math.PI / 2;
  rearDome.position.set(0, 0, -0.125);
  rearDome.castShadow = true;
  headPivot.add(rearDome);

  // Front rolled bezel ring
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.081, 0.007, 8, 20), mat.darkMetal);
  rim.position.set(0, 0, 0.195);
  headPivot.add(rim);

  // Recessed glowing warm tungsten 3200K PAR 64 lens
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.073, 16), mat.par64Lens);
  lens.position.set(0, 0, 0.182);
  headPivot.add(lens);

  // Square gel-frame holder (0.195 x 0.195m) with 4 clip tabs
  const frameZ = 0.202;
  const frameSize = 0.195;
  const barT = 0.018;
  for (const s of [-1, 1]) {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(frameSize, barT, 0.006), mat.darkMetal);
    hBar.position.set(0, s * (frameSize / 2 - barT / 2), frameZ);
    headPivot.add(hBar);

    const vBar = new THREE.Mesh(new THREE.BoxGeometry(barT, frameSize, 0.006), mat.darkMetal);
    vBar.position.set(s * (frameSize / 2 - barT / 2), 0, frameZ);
    headPivot.add(vBar);

    // Clip tabs on top/bottom & sides
    const clipH = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.014, 0.018), mat.aluminum);
    clipH.position.set(0, s * (frameSize / 2 + 0.004), frameZ - 0.004);
    headPivot.add(clipH);
  }

  return headPivot;
}

function buildFreeColorLedParFixture(mat) {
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

  // Front bezel collar + circular 18-LED TIR lens faceplate
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.01, 8, 22), mat.darkMetal);
  bezel.position.set(0, 0, 0.062);
  headPivot.add(bezel);

  const ledFace = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), mat.freeColorFace);
  ledFace.position.set(0, 0, 0.065);
  headPivot.add(ledFace);

  return headPivot;
}

function buildHall2TrussesAndLights(parent, mat) {
  const rigGroup = new THREE.Group();
  rigGroup.name = 'Hall2TrussesAndLights';
  parent.add(rigGroup);

  // 1. Front-Fill Aluminum Box Truss (X = +2.35, Y = 4.58, length 6.40m) hung from auditorium ceiling (5.20m)
  const frontTrussX = 2.35;
  const frontTrussY = 4.58;
  const frontTruss = createBoxTruss(
    rigGroup,
    frontTrussX,
    frontTrussY,
    6.4,
    HALL2.auditoriumHeight,
    mat,
    18
  );

  // 4 Classic PAR 64 Long-Nose Stage Cans clamped to lower -X chord facing the stage
  const frontParZs = [-2.4, -0.8, 0.8, 2.4];
  const frontChordX = frontTrussX - frontTruss.halfBox;
  const frontChordY = frontTrussY - frontTruss.halfBox;

  for (const zPos of frontParZs) {
    const anchor = new THREE.Group();
    anchor.position.set(frontChordX, frontChordY, zPos);
    rigGroup.add(anchor);

    const { group: clampGroup, pinTipY } = createTrussClamp(mat, frontTruss.chordRadius);
    clampGroup.rotation.y = Math.PI;
    anchor.add(clampGroup);

    const pivotYOffset = -0.145;
    const pivotWorldPos = new THREE.Vector3(frontChordX, frontChordY + pinTipY + pivotYOffset, zPos);
    const targetPos = new THREE.Vector3(-2.4, 2.15, zPos * 0.72);
    const toTarget = new THREE.Vector3().subVectors(targetPos, pivotWorldPos);
    const horizDist = Math.hypot(toTarget.x, toTarget.z);

    const swivel = new THREE.Group();
    swivel.position.set(0, pinTipY, 0);
    swivel.rotation.y = Math.atan2(toTarget.x, toTarget.z);
    anchor.add(swivel);

    // Slim matte-black U-yoke + side thumb-knobs matching PAR 64 barrel
    const yokeCrown = new THREE.Mesh(new THREE.BoxGeometry(0.228, 0.018, 0.024), mat.darkMetal);
    yokeCrown.position.set(0, -0.011, 0);
    swivel.add(yokeCrown);

    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.145, 0.024), mat.darkMetal);
      arm.position.set(s * 0.105, -0.078, 0);
      swivel.add(arm);

      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.021, 0.021, 0.022, 10),
        mat.darkMetal
      );
      knob.rotation.z = Math.PI / 2;
      knob.position.set(s * 0.122, pivotYOffset, 0);
      swivel.add(knob);
    }

    const headPivot = buildPar64LongNoseFixture(mat);
    headPivot.position.set(0, pivotYOffset, 0);
    headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
    swivel.add(headPivot);
  }

  // 2. Backlight Aluminum Box Truss (X = -6.10, Y = 4.62, length 6.00m) hung from backstage ceiling (6.70m)
  const backTrussX = -6.1;
  const backTrussY = 4.62;
  const backTruss = createBoxTruss(
    rigGroup,
    backTrussX,
    backTrussY,
    6.0,
    HALL2.backstageHeight,
    mat,
    18
  );

  // 6 Budget Static Free Color LED PARs clamped to lower +X chord aiming forward/down onto stage
  const backParZs = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
  const backChordX = backTrussX + backTruss.halfBox;
  const backChordY = backTrussY - backTruss.halfBox;

  for (const zPos of backParZs) {
    const anchor = new THREE.Group();
    anchor.position.set(backChordX, backChordY, zPos);
    rigGroup.add(anchor);

    const { group: clampGroup, pinTipY } = createTrussClamp(mat, backTruss.chordRadius);
    anchor.add(clampGroup);

    const pivotYOffset = -0.175;
    const pivotWorldPos = new THREE.Vector3(backChordX, backChordY + pinTipY + pivotYOffset, zPos);
    const targetPos = new THREE.Vector3(-2.2, 1.85, zPos * 0.85);
    const toTarget = new THREE.Vector3().subVectors(targetPos, pivotWorldPos);
    const horizDist = Math.hypot(toTarget.x, toTarget.z);

    const swivel = new THREE.Group();
    swivel.position.set(0, pinTipY, 0);
    swivel.rotation.y = Math.atan2(toTarget.x, toTarget.z);
    anchor.add(swivel);

    // Dual split U-yoke (primary hanging yoke + secondary nested scissor yoke)
    const outerCrown = new THREE.Mesh(new THREE.BoxGeometry(0.325, 0.02, 0.026), mat.darkMetal);
    outerCrown.position.set(0, -0.012, 0);
    swivel.add(outerCrown);

    const innerCrown = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.018, 0.024), mat.darkMetal);
    innerCrown.position.set(0, -0.036, -0.058);
    innerCrown.rotation.x = 0.25;
    swivel.add(innerCrown);

    for (const s of [-1, 1]) {
      const outerArm = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.175, 0.026), mat.darkMetal);
      outerArm.position.set(s * 0.154, -0.095, 0);
      swivel.add(outerArm);

      const innerArm = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.155, 0.024), mat.darkMetal);
      innerArm.position.set(s * 0.142, -0.105, -0.028);
      innerArm.rotation.x = -0.3;
      swivel.add(innerArm);

      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.026, 10),
        mat.darkMetal
      );
      knob.rotation.z = Math.PI / 2;
      knob.position.set(s * 0.172, pivotYOffset, 0);
      swivel.add(knob);
    }

    const headPivot = buildFreeColorLedParFixture(mat);
    headPivot.position.set(0, pivotYOffset, 0);
    headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
    swivel.add(headPivot);
  }

  return { frontTrussX, frontTrussY, backTrussX, backTrussY };
}

function buildHall2LedScreen(root, mat, rigMeta) {
  const screenGroup = new THREE.Group();
  screenGroup.name = 'Hall2LedScreen16x9';
  root.add(screenGroup);

  const stageY = HALL2.stageHeight;
  const screenX = rigMeta.backTrussX; // Locked directly underneath the backlight truss (-6.10)
  const screenW = 4.8; // Exact 16:9 (4.80 x 2.70)
  const screenH = 2.7;
  // Bezel outer height is screenH + 0.06, so bottom rests at stageY + 0.002 (1mm inside 1.053 wood top plane)
  const screenBottomY = stageY + 0.032; // 1.082
  const screenCenterY = screenBottomY + screenH / 2; // 2.432 (bezel top: 3.812)

  // Outer matte-black aluminum bezel frame & rear chassis
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, screenH + 0.06, screenW + 0.06),
    mat.darkMetal
  );
  bezel.position.set(screenX, screenCenterY, 0);
  bezel.castShadow = true;
  bezel.receiveShadow = true;
  screenGroup.add(bezel);

  // Active 16:9 modular LED display face (facing +X into the hall, 3mm clear of chassis front)
  const display = new THREE.Mesh(
    new THREE.PlaneGeometry(screenW, screenH),
    mat.ledScreenMat
  );
  display.rotation.y = Math.PI / 2;
  display.position.set(screenX + 0.058, screenCenterY, 0);
  screenGroup.add(display);

  // Rear modular cabinet structural ribs (8 columns x 5 rows) + power/receiving control box
  const backX = screenX - 0.062;
  for (let c = 0; c <= 8; c++) {
    const rz = -screenW / 2 + (c * screenW) / 8;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.025, screenH, 0.024), mat.exteriorShell);
    rib.position.set(backX, screenCenterY, rz);
    screenGroup.add(rib);
  }
  for (let r = 0; r <= 5; r++) {
    const ry = screenBottomY + (r * screenH) / 5;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.024, screenW), mat.exteriorShell);
    rib.position.set(backX, ry, 0);
    screenGroup.add(rib);
  }
  const ctrlBox = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.64), mat.exteriorShell);
  ctrlBox.position.set(screenX - 0.1, screenBottomY + 0.55, 0);
  screenGroup.add(ctrlBox);

  // 3 black steel ground-support columns strictly behind the screen so front sits 100% flush to floor
  const colX = screenX - 0.17;
  const colTopY = screenBottomY + screenH - 0.22; // 3.562
  const colH = colTopY - stageY;
  for (const cz of [-1.85, 0, 1.85]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.065, colH, 0.065), mat.darkMetal);
    col.position.set(colX, stageY + colH / 2, cz);
    col.castShadow = true;
    screenGroup.add(col);

    // Outrigger foot resting on stage deck strictly behind bezel front (X in [screenX-0.66, screenX-0.04])
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.045, 0.12), mat.darkMetal);
    foot.position.set(screenX - 0.35, stageY + 0.0225, cz);
    foot.castShadow = true;
    screenGroup.add(foot);

    // Horizontal rear tie bars connecting column to cabinet back
    for (const tieY of [stageY + 0.55, stageY + 2.15]) {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.04), mat.darkMetal);
      tie.position.set(screenX - 0.115, tieY, cz);
      tie.castShadow = true;
      screenGroup.add(tie);
    }

    // Diagonal rear brace strut
    const braceP1 = new THREE.Vector3(colX, stageY + 1.05, cz);
    const braceP2 = new THREE.Vector3(screenX - 0.61, stageY + 0.04, cz);
    const bVec = new THREE.Vector3().subVectors(braceP2, braceP1);
    const brace = new THREE.Mesh(
      new THREE.BoxGeometry(0.036, bVec.length(), 0.036),
      mat.darkMetal
    );
    brace.position.copy(braceP1).add(braceP2).multiplyScalar(0.5);
    brace.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), bVec.clone().normalize());
    brace.castShadow = true;
    screenGroup.add(brace);
  }

  return { screenX, screenCenterY };
}

function buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta) {
  const hemiLight = new THREE.HemisphereLight(0xeef0ee, 0x38322c, 0.42);
  root.add(hemiLight);

  // Studio key directional light illuminating the stepped birch cutaway silhouette
  const studioKey = new THREE.DirectionalLight(0xfff7ec, 1.2);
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
  const studioRim = new THREE.DirectionalLight(0xd0dce6, 0.38);
  studioRim.position.set(-14.0, 11.0, -15.0);
  root.add(studioRim);

  // Soft daylight SpotLight pouring through backstage windows
  const daylightLights = [];
  const bsSun = new THREE.SpotLight(0xfff2dc, 95, 22, Math.PI / 2.6, 0.55, 1.3);
  bsSun.position.set(-6.5, 4.1, -4.35);
  bsSun.target.position.set(-6.6, 1.05, 0.6);
  bsSun.castShadow = true;
  bsSun.shadow.mapSize.set(1024, 1024);
  bsSun.shadow.bias = -0.0006;
  bsSun.shadow.normalBias = 0.025;
  bsSun.userData.baseIntensity = 95;
  root.add(bsSun);
  root.add(bsSun.target);
  daylightLights.push(bsSun);

  // Architectural recessed house lights: 4 auditorium rows + 1 backstage work light
  const houseLights = [];
  for (const rx of ceilingMeta.audRowsX) {
    const pt = new THREE.PointLight(0xfff2dc, 17, 14, 1.65);
    pt.position.set(rx, ceilingMeta.audLightY, 0);
    pt.userData.baseIntensity = 17;
    root.add(pt);
    houseLights.push(pt);
  }
  const bsHousePt = new THREE.PointLight(0xfff2dc, 14, 14, 1.65);
  bsHousePt.position.set(ceilingMeta.bsLightX, ceilingMeta.bsLightY, 0);
  bsHousePt.userData.baseIntensity = 14;
  root.add(bsHousePt);
  houseLights.push(bsHousePt);

  // Focused front-fill PAR 64 warm tungsten wash SpotLights (tight 24-deg half-angle)
  const frontParLights = [];
  for (const lz of [-1.45, 1.45]) {
    const spot = new THREE.SpotLight(0xffe6be, 58, 16, Math.PI / 7.5, 0.52, 1.45);
    spot.position.set(2.15, 4.28, lz);
    spot.target.position.set(-2.5, 1.55, lz * 0.65);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.0006;
    spot.shadow.normalBias = 0.025;
    spot.userData.baseIntensity = 58;
    root.add(spot);
    root.add(spot.target);
    frontParLights.push(spot);
  }

  // Backlight truss Free Color static LED PAR pure white wash SpotLights (shadow-casting to stop side-wall bleed)
  const backLedLights = [];
  for (const lz of [-1.5, 1.5]) {
    const spot = new THREE.SpotLight(0xfffef8, 52, 8.8, Math.PI / 5.1, 0.82, 1.45);
    spot.position.set(rigMeta.backTrussX + 0.25, rigMeta.backTrussY - 0.3, lz);
    spot.target.position.set(-3.6, 1.05, lz * 0.45);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.camera.near = 1.2;
    spot.shadow.camera.far = 10.0;
    spot.shadow.bias = -0.0005;
    spot.shadow.normalBias = 0.025;
    spot.userData.baseIntensity = 52;
    root.add(spot);
    root.add(spot.target);
    backLedLights.push(spot);
  }

  // Subtle neutral spill light emitted by the 16:9 LED video wall onto the walnut stage
  const ledScreenLight = new THREE.PointLight(0xd0d8e4, 8, 8.5, 1.65);
  ledScreenLight.position.set(ledMeta.screenX + 1.85, ledMeta.screenCenterY - 0.65, 0);
  ledScreenLight.userData.baseIntensity = 8;
  root.add(ledScreenLight);

  return {
    hemiLight,
    studioKey,
    studioRim,
    daylightLights,
    houseLights,
    frontParLights,
    backLedLights,
    ledScreenLight,
  };
}

export const hall2Definition = {
  id: 'hall-2',
  name: 'Актовый зал',
  shortName: 'Зал 2',
  subtitle: 'Архитектурный разрез · по видеообзору',
  meta: '19.2×9.0×6.7 м · арка, фермы, LED-экран',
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
      target: new THREE.Vector3(-5.6, 2.55, 0.0),
      fov: 44,
    },
    truss: {
      label: 'Фермы и свет',
      pos: new THREE.Vector3(5.2, 3.9, 2.7),
      target: new THREE.Vector3(-4.8, 3.65, -0.2),
      fov: 46,
    },
    backstage: {
      label: 'Закулисье',
      pos: new THREE.Vector3(-3.8, 2.7, 3.4),
      target: new THREE.Vector3(-6.2, 2.55, -0.4),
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
      pos: new THREE.Vector3(2.1, 3.1, 32.5),
      target: new THREE.Vector3(2.1, 2.85, 0.0),
      fov: 30,
    },
  },
  moods: {
    studio: {
      exposure: 0.98,
      envIntensity: 0.32,
      hemi: 0.5,
      studioKey: 1.2,
      studioRim: 0.38,
      houseLightMult: 0.85,
      daylightMult: 0.85,
      parMult: 0.65,
      backLedMult: 0.85,
      screenMult: 0.95,
    },
    worship: {
      exposure: 0.9,
      envIntensity: 0.08,
      hemi: 0.09,
      studioKey: 0.15,
      studioRim: 0.1,
      houseLightMult: 0.08,
      daylightMult: 0.04,
      parMult: 1.25,
      backLedMult: 1.85,
      screenMult: 1.2,
    },
    inspect: {
      exposure: 1.12,
      envIntensity: 0.52,
      hemi: 0.72,
      studioKey: 1.55,
      studioRim: 0.62,
      houseLightMult: 1.15,
      daylightMult: 1.1,
      parMult: 0.95,
      backLedMult: 1.0,
      screenMult: 0.95,
    },
  },
  toggles: [
    { key: 'houseLights', label: 'Дежурный свет', defaultValue: true },
    { key: 'daylight', label: 'Дневной свет (окна)', defaultValue: true },
    { key: 'stageRig', label: 'Фермы и PAR-свет', defaultValue: true },
    { key: 'ledScreen', label: 'LED-экран 16:9', defaultValue: true },
  ],
  build() {
    const built = buildAuditoriumHallScene();
    const { root, lights, materials, leftWallGroup, rearWallGroup, roofGroup } = built;

    return {
      root,
      lights,
      materials,
      applyLighting(moodCfg, toggleState) {
        const houseLightsEnabled = Boolean(toggleState.houseLights);
        const daylightEnabled = Boolean(toggleState.daylight);
        const stageRigEnabled = Boolean(toggleState.stageRig);
        const ledScreenEnabled = Boolean(toggleState.ledScreen);

        lights.hemiLight.intensity = moodCfg.hemi;
        lights.studioKey.intensity = moodCfg.studioKey;
        lights.studioRim.intensity = moodCfg.studioRim;

        lights.houseLights.forEach((pt) => {
          pt.visible = houseLightsEnabled;
          pt.intensity = houseLightsEnabled ? pt.userData.baseIntensity * moodCfg.houseLightMult : 0;
        });
        materials.houseLightLens.emissiveIntensity = houseLightsEnabled
          ? 2.1 * Math.max(0.28, moodCfg.houseLightMult)
          : 0.05;

        lights.daylightLights.forEach((spot) => {
          spot.visible = daylightEnabled;
          spot.intensity = daylightEnabled ? spot.userData.baseIntensity * moodCfg.daylightMult : 0;
        });
        materials.windowLight.emissiveIntensity = daylightEnabled
          ? 2.35 * Math.max(0.18, moodCfg.daylightMult)
          : 0.08;

        lights.frontParLights.forEach((spot) => {
          spot.visible = stageRigEnabled;
          spot.intensity = stageRigEnabled ? spot.userData.baseIntensity * moodCfg.parMult : 0;
        });
        materials.par64Lens.emissiveIntensity = stageRigEnabled
          ? 2.2 * Math.max(0.45, moodCfg.parMult)
          : 0.04;

        lights.backLedLights.forEach((spot) => {
          spot.visible = stageRigEnabled;
          spot.intensity = stageRigEnabled ? spot.userData.baseIntensity * moodCfg.backLedMult : 0;
        });
        materials.freeColorFace.emissiveIntensity = stageRigEnabled
          ? 1.45 * Math.max(0.45, moodCfg.backLedMult)
          : 0.05;

        lights.ledScreenLight.visible = ledScreenEnabled;
        lights.ledScreenLight.intensity = ledScreenEnabled
          ? lights.ledScreenLight.userData.baseIntensity * moodCfg.screenMult
          : 0;
        materials.ledScreenMat.emissiveIntensity = ledScreenEnabled ? moodCfg.screenMult : 0.0;
        materials.ledScreenMat.color.setHex(ledScreenEnabled ? 0x4b5868 : 0x22262b);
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
          // Reveal interior floorplan when looking from high overhead (hides roof AND all ceiling-mounted fixtures/trusses)
          roofGroup.visible = camPos.y < 10.5;
        }
      },
      dispose() {
        disposeObject3D(root);
      },
    };
  },
};
