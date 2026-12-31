import * as THREE from 'three';
import {
  createBirchPlywoodTextures,
  createBlackoutBlindTexture,
  createFreeColorBadgeTexture,
  createFreeColorLedFaceTexture,
  createGlassVestibuleTexture,
  createHeatheredCarpetTexture,
  createLedScreenTexture,
  createLedStandbyTexture,
  createNightSkyWindowTexture,
  createStudioFloorTexture,
  createWalnutPanelTexture,
  createWalnutPlankTexture,
} from '../textures.js';
import { disposeObject3D, optimizeStaticMeshes } from '../utils/optimize.js';

/**
 * Hall 2 ("Актовый зал") interior dimensions (meters)
 * X-axis: -9.60 (backstage back wall) -> -3.40 (proscenium back) -> -2.85 (proscenium front) -> +9.60 (rear auditorium wall)
 * Z-axis: -4.50 (solid right long wall) -> +4.50 (open cutaway left side)
 * Y-axis: 0 (auditorium floor) -> 1.05 (stage deck) -> 5.20 (auditorium ceiling) -> 6.70 (backstage ceiling)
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
  const ledStandbyTex = createLedStandbyTexture();
  const nightSkyTex = createNightSkyWindowTexture();
  const blackoutBlindTex = createBlackoutBlindTexture();
  const vestibuleTex = createGlassVestibuleTexture();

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
    doorFrameDark: new THREE.MeshStandardMaterial({
      color: 0x202428,
      roughness: 0.36,
      metalness: 0.68,
    }),
    doorGlass: new THREE.MeshStandardMaterial({
      color: 0xd8eaf2,
      roughness: 0.06,
      metalness: 0.18,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      envMapIntensity: 1.8,
    }),
    doorVestibule: new THREE.MeshStandardMaterial({
      map: vestibuleTex,
      color: 0xd6d9de,
      emissive: 0x6b7480,
      emissiveIntensity: 0.28,
      roughness: 0.78,
    }),
    windowLight: new THREE.MeshStandardMaterial({
      color: 0xfff8ea,
      emissive: 0xffefd4,
      emissiveIntensity: 2.35,
      roughness: 0.2,
      side: THREE.DoubleSide,
    }),
    windowNight: new THREE.MeshStandardMaterial({
      map: nightSkyTex,
      emissiveMap: nightSkyTex,
      color: 0xffffff,
      emissive: 0x8fb4e8,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      side: THREE.DoubleSide,
    }),
    blindCassette: new THREE.MeshStandardMaterial({
      color: 0xeaeae6,
      roughness: 0.45,
      metalness: 0.18,
    }),
    blindFabric: new THREE.MeshStandardMaterial({
      map: blackoutBlindTex,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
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
    ledScreenOffMat: new THREE.MeshStandardMaterial({
      map: ledScreenTex,
      color: 0x16191e,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.84,
      metalness: 0.06,
    }),
    ledScreenStandbyMat: new THREE.MeshStandardMaterial({
      map: ledStandbyTex,
      emissiveMap: ledStandbyTex,
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      roughness: 0.7,
      metalness: 0.02,
    }),
    ledScreenHoleMat: new THREE.MeshBasicMaterial({
      color: 0x000000,
      opacity: 0,
      transparent: false,
      blending: THREE.NoBlending,
      fog: false,
      toneMapped: false,
      side: THREE.FrontSide,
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
  const {
    leftWallGroup,
    rearWallGroup,
    roofGroup,
    ceilingAttachments,
    rightDynamicWindows,
    leftDynamicWindows,
    windowPanes,
    blinds,
  } = buildHall2Shell(root, materials);

  // 3. Unified Wooden Stage Deck, Apron & Symmetrical 6-Step Stairs
  buildHall2Stage(root, materials);

  // 4. Ceiling-Mounted Elements (all live inside ceilingAttachments so they hide cleanly with the ceiling)
  const ceilingMeta = buildHall2CeilingFixtures(ceilingAttachments, materials);
  const rigMeta = buildHall2TrussesAndLights(ceilingAttachments, materials);

  // 5. Floor-Standing 16:9 Modular LED Video Wall (stays visible on high top view; display excluded for material swapping)
  const ledMeta = buildHall2LedScreen(root, materials, rigMeta);

  optimizeStaticMeshes(roofGroup, []);
  optimizeStaticMeshes(leftWallGroup, [leftDynamicWindows]);
  optimizeStaticMeshes(rearWallGroup, []);

  // Merge remaining static meshes (excluding dynamic visibility groups, dynamic windows/blinds, and LED display face)
  optimizeStaticMeshes(root, [
    leftWallGroup,
    rearWallGroup,
    roofGroup,
    rightDynamicWindows,
    ledMeta.displayMesh,
  ]);

  // 6. Studio, Daylight & Stage Fixture Lighting Rig
  const lights = buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta);

  return {
    root,
    lights,
    materials,
    leftWallGroup,
    rearWallGroup,
    roofGroup,
    windowPanes,
    blinds,
    ledMeta,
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
  // 3 backstage windows + 4 duplicated auditorium windows at identical level & size (clear of tall glass door [0.80, 2.90])
  const bsWinXs = [-8.25, -6.5, -4.75];
  const audWinXs = [-1.05, 4.5, 6.25, 8.0];
  const allWinXs = [...bsWinXs, ...audWinXs];
  const winW = 0.98;
  const winY0 = 2.05;
  const winY1 = 4.2;

  const pX0 = 0.8;
  const pX1 = 2.9;
  const pW = pX1 - pX0;
  const pMidX = (pX0 + pX1) / 2;
  const doorH = 2.95; // No overhead cutout above door — solid wall above Y = 2.95

  const rightWallShape = new THREE.Shape();
  rightWallShape.moveTo(-halfL - T, 0);
  rightWallShape.lineTo(pX0, 0);
  rightWallShape.lineTo(pX0, doorH);
  rightWallShape.lineTo(pX1, doorH);
  rightWallShape.lineTo(pX1, 0);
  rightWallShape.lineTo(halfL, 0);
  rightWallShape.lineTo(halfL, AH + T);
  rightWallShape.lineTo(PFX, AH + T);
  rightWallShape.lineTo(PFX, BH + T);
  rightWallShape.lineTo(-halfL - T, BH + T);
  rightWallShape.closePath();

  for (const wx of allWinXs) {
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

  // Backstage right interior white face (X in [-9.60, -3.40])
  const bsRightInnerShape = new THREE.Shape();
  bsRightInnerShape.moveTo(-halfL, SH);
  bsRightInnerShape.lineTo(BSX, SH);
  bsRightInnerShape.lineTo(BSX, BH);
  bsRightInnerShape.lineTo(-halfL, BH);
  bsRightInnerShape.closePath();
  for (const wx of bsWinXs) {
    bsRightInnerShape.holes.push(makeWindowHole(wx, winY0, winY1, winW));
  }
  const bsRightInnerGeo = new THREE.ShapeGeometry(bsRightInnerShape);
  normalizeShapeUVs(bsRightInnerGeo, -halfL, BSX - -halfL, SH, BH - SH);
  const bsRightInner = new THREE.Mesh(bsRightInnerGeo, mat.interiorWhite);
  bsRightInner.position.set(0, 0, -halfW + 0.006);
  bsRightInner.receiveShadow = true;
  shellGroup.add(bsRightInner);

  // Auditorium right interior white face (X in [-2.85, +9.60]) with door cutout [0.80, 2.90] x [0, 2.95] & 4 window holes
  const audRightInnerShape = new THREE.Shape();
  audRightInnerShape.moveTo(PFX, 0);
  audRightInnerShape.lineTo(pX0, 0);
  audRightInnerShape.lineTo(pX0, doorH);
  audRightInnerShape.lineTo(pX1, doorH);
  audRightInnerShape.lineTo(pX1, 0);
  audRightInnerShape.lineTo(halfL, 0);
  audRightInnerShape.lineTo(halfL, AH);
  audRightInnerShape.lineTo(PFX, AH);
  audRightInnerShape.closePath();
  for (const wx of audWinXs) {
    audRightInnerShape.holes.push(makeWindowHole(wx, winY0, winY1, winW));
  }
  const audRightInnerGeo = new THREE.ShapeGeometry(audRightInnerShape);
  normalizeShapeUVs(audRightInnerGeo, PFX, audLen, 0, AH);
  const audRightInner = new THREE.Mesh(audRightInnerGeo, mat.interiorWhite);
  audRightInner.position.set(0, 0, -halfW + 0.006);
  audRightInner.receiveShadow = true;
  shellGroup.add(audRightInner);

  // Unmerged dynamic container for right-wall window panes & roller blackout blinds
  const rightDynamicWindows = new THREE.Group();
  rightDynamicWindows.name = 'Hall2RightDynamicWindows';
  shellGroup.add(rightDynamicWindows);

  const windowPanes = [];
  const blinds = [];

  // Shared builder for recessed hall windows with casement frame, day/night pane & roller blackout blind
  function addHallWindow(targetGroup, dynamicGroup, wx, wallInnerZ, outwardSign) {
    const winH = winY1 - winY0;
    const winMidY = (winY0 + winY1) / 2;
    const depth = T - 0.02;
    const revealCenterZ = wallInnerZ + outwardSign * (depth / 2);

    // Crisp white reveals (sill, head, left, right)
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

    // Dynamic window backing pane (swaps cleanly between mat.windowLight and mat.windowNight)
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.02, winH - 0.02), mat.windowLight);
    pane.position.set(wx, winMidY, wallInnerZ + outwardSign * (T - 0.03));
    if (outwardSign > 0) pane.rotation.y = Math.PI;
    dynamicGroup.add(pane);
    windowPanes.push(pane);

    // Permanent top aluminum roller-blind cassette inside the window reveal
    const blindZ = wallInnerZ + outwardSign * 0.135;
    const cassette = new THREE.Mesh(
      new THREE.BoxGeometry(winW - 0.04, 0.075, 0.072),
      mat.blindCassette
    );
    cassette.position.set(wx, winY1 - 0.055, blindZ);
    targetGroup.add(cassette);

    // Dynamic blackout shade fabric + brushed aluminum bottom weight bar
    const fabricH = winH - 0.115;
    const fabricCenterY = winY0 + 0.03 + fabricH / 2;
    const fabricMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(winW - 0.055, fabricH),
      mat.blindFabric
    );
    fabricMesh.position.set(wx, fabricCenterY, blindZ - outwardSign * 0.008);
    fabricMesh.castShadow = true;
    fabricMesh.receiveShadow = true;
    fabricMesh.visible = false;
    dynamicGroup.add(fabricMesh);

    const openBarY = winY1 - 0.105;
    const closedBarY = winY0 + 0.042;
    const bottomBar = new THREE.Mesh(
      new THREE.BoxGeometry(winW - 0.05, 0.024, 0.022),
      mat.aluminum
    );
    bottomBar.position.set(wx, openBarY, blindZ - outwardSign * 0.012);
    dynamicGroup.add(bottomBar);

    blinds.push({ fabricMesh, bottomBar, openBarY, closedBarY });
  }

  for (const wx of allWinXs) {
    addHallWindow(shellGroup, rightDynamicWindows, wx, -halfW, -1);
  }

  // Reusable architectural tall dark-framed double glass door builder
  // Built in local coordinates with opening centered at (0, height/2, 0), front facing +Z
  function buildDoubleGlassDoor(width, height, transomY) {
    const group = new THREE.Group();
    const outerFrameT = 0.055;
    const frameDepth = 0.09;

    const header = new THREE.Mesh(
      new THREE.BoxGeometry(width, outerFrameT, frameDepth),
      mat.doorFrameDark
    );
    header.position.set(0, height - outerFrameT / 2, 0);
    header.castShadow = true;
    group.add(header);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(
        new THREE.BoxGeometry(outerFrameT, height, frameDepth),
        mat.doorFrameDark
      );
      jamb.position.set(side * (width / 2 - outerFrameT / 2), height / 2, 0);
      jamb.castShadow = true;
      group.add(jamb);
    }

    const leafW = (width - outerFrameT * 2 - 0.012) / 2;
    const leafH = height - outerFrameT - 0.01;
    const outerStileW = 0.052;
    const innerStileW = 0.042;
    const topRailH = 0.075;
    const kickRailH = 0.14;
    const transomH = 0.036;

    for (const side of [-1, 1]) {
      const lx = side * (leafW / 2 + 0.004);
      const leafGroup = new THREE.Group();
      leafGroup.position.set(lx, 0, 0.005);
      group.add(leafGroup);

      // Outer & center vertical aluminum stiles
      const oStile = new THREE.Mesh(
        new THREE.BoxGeometry(outerStileW, leafH, 0.052),
        mat.doorFrameDark
      );
      oStile.position.set(side * (leafW / 2 - outerStileW / 2), leafH / 2, 0);
      oStile.castShadow = true;
      leafGroup.add(oStile);

      const iStile = new THREE.Mesh(
        new THREE.BoxGeometry(innerStileW, leafH, 0.052),
        mat.doorFrameDark
      );
      iStile.position.set(-side * (leafW / 2 - innerStileW / 2), leafH / 2, 0);
      iStile.castShadow = true;
      leafGroup.add(iStile);

      // Top rail, bottom kick-rail & sleek horizontal transom bar
      const topRail = new THREE.Mesh(
        new THREE.BoxGeometry(leafW, topRailH, 0.052),
        mat.doorFrameDark
      );
      topRail.position.set(0, leafH - topRailH / 2, 0);
      leafGroup.add(topRail);

      const kickRail = new THREE.Mesh(
        new THREE.BoxGeometry(leafW, kickRailH, 0.052),
        mat.doorFrameDark
      );
      kickRail.position.set(0, kickRailH / 2, 0);
      leafGroup.add(kickRail);

      const tBar = new THREE.Mesh(
        new THREE.BoxGeometry(leafW - 0.04, transomH, 0.046),
        mat.doorFrameDark
      );
      tBar.position.set(0, transomY, 0);
      leafGroup.add(tBar);

      // Full-height transparent reflective glass pane
      const glassW = leafW - outerStileW - innerStileW + 0.01;
      const glassH = leafH - topRailH - kickRailH + 0.01;
      const glassCenterY = kickRailH + (leafH - topRailH - kickRailH) / 2;
      const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(glassW, glassH), mat.doorGlass);
      glassPane.position.set((side * (innerStileW - outerStileW)) / 2, glassCenterY, 0.004);
      leafGroup.add(glassPane);

      // Tall brushed-aluminum tubular vertical pull handle with standoffs
      const handleX = -side * (leafW / 2 - 0.085);
      const handleLen = 0.85;
      const handleY = 1.25;
      const pull = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, handleLen, 12),
        mat.aluminum
      );
      pull.position.set(handleX, handleY, 0.055);
      leafGroup.add(pull);

      for (const sy of [handleY - 0.31, handleY + 0.31]) {
        const standoff = new THREE.Mesh(
          new THREE.CylinderGeometry(0.009, 0.009, 0.052, 8),
          mat.aluminum
        );
        standoff.rotation.x = Math.PI / 2;
        standoff.position.set(handleX, sy, 0.032);
        leafGroup.add(standoff);
      }
    }

    return group;
  }

  // Tall right-wall auditorium double glass door (X in [0.80, 2.90], Y in [0, 2.95], NO cutout above!)
  const revealDepth = T - 0.08;
  for (const px of [pX0 + 0.015, pX1 - 0.015]) {
    const rev = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, doorH, revealDepth),
      mat.interiorWhite
    );
    rev.position.set(px, doorH / 2, -halfW - revealDepth / 2);
    rev.receiveShadow = true;
    shellGroup.add(rev);
  }
  const topRev = new THREE.Mesh(
    new THREE.BoxGeometry(pW, 0.03, revealDepth),
    mat.interiorWhite
  );
  topRev.position.set(pMidX, doorH - 0.015, -halfW - revealDepth / 2);
  shellGroup.add(topRev);

  // Solid exterior wall backing spanning the door height [0, 2.98] so outside -Z face is completely opaque
  const portalExteriorCap = new THREE.Mesh(
    new THREE.BoxGeometry(pW + 0.12, doorH + 0.06, 0.08),
    mat.exteriorShell
  );
  portalExteriorCap.position.set(pMidX, doorH / 2, -halfW - T + 0.042);
  portalExteriorCap.castShadow = true;
  portalExteriorCap.receiveShadow = true;
  shellGroup.add(portalExteriorCap);

  // Subtle recessed vestibule/foyer backdrop seen through the tall glass doors
  const rightVestibule = new THREE.Mesh(
    new THREE.PlaneGeometry(pW - 0.04, doorH - 0.04),
    mat.doorVestibule
  );
  rightVestibule.position.set(pMidX, doorH / 2, -halfW - 0.285);
  shellGroup.add(rightVestibule);

  const rightGlassDoor = buildDoubleGlassDoor(pW, doorH, 2.32);
  rightGlassDoor.position.set(pMidX, 0, -halfW - 0.2);
  shellGroup.add(rightGlassDoor);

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

  // Backstage-facing side of the proscenium wall (at X = BSX - 0.006, normal -X)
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

  // F. Auto-showing interior left wall (Z = +4.492) — kept unrotated at group level
  const leftWallGroup = new THREE.Group();
  leftWallGroup.name = 'Hall2SymmetricLeftWall';
  leftWallGroup.visible = false;
  shellGroup.add(leftWallGroup);

  // Backstage left white wall (rotateY(PI) maps sx -> -worldX)
  const bsLeftShape = new THREE.Shape();
  bsLeftShape.moveTo(-BSX, SH);
  bsLeftShape.lineTo(halfL, SH);
  bsLeftShape.lineTo(halfL, BH);
  bsLeftShape.lineTo(-BSX, BH);
  bsLeftShape.closePath();
  for (const wx of bsWinXs) {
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

  // Auditorium left white wall routed around shifted exit doorway X in [1.30, 2.40] + 4 matching window holes
  const exitX0 = 1.3;
  const exitX1 = 2.4;
  const exitMidX = (exitX0 + exitX1) / 2;
  const exitH = 2.25;

  const audLeftShape = new THREE.Shape();
  audLeftShape.moveTo(-halfL, 0);
  audLeftShape.lineTo(-exitX1, 0);
  audLeftShape.lineTo(-exitX1, exitH);
  audLeftShape.lineTo(-exitX0, exitH);
  audLeftShape.lineTo(-exitX0, 0);
  audLeftShape.lineTo(-PFX, 0);
  audLeftShape.lineTo(-PFX, AH);
  audLeftShape.lineTo(-halfL, AH);
  audLeftShape.closePath();
  for (const wx of audWinXs) {
    audLeftShape.holes.push(makeWindowHole(-wx, winY0, winY1, winW));
  }
  const audLeftGeo = new THREE.ShapeGeometry(audLeftShape);
  normalizeShapeUVs(audLeftGeo, -halfL, audLen, 0, AH);
  audLeftGeo.rotateY(Math.PI);
  const audLeftMesh = new THREE.Mesh(audLeftGeo, mat.interiorWhite);
  audLeftMesh.position.set(0, 0, halfW - 0.008);
  audLeftMesh.castShadow = true;
  audLeftMesh.receiveShadow = true;
  leftWallGroup.add(audLeftMesh);

  const leftDynamicWindows = new THREE.Group();
  leftDynamicWindows.name = 'Hall2LeftDynamicWindows';
  leftWallGroup.add(leftDynamicWindows);

  for (const wx of allWinXs) {
    addHallWindow(leftWallGroup, leftDynamicWindows, wx, halfW - 0.008, 1);
  }

  // Left exit doorway reveal, frame, closed paneled door & shadow blocker (opposite right glass door)
  for (const dx of [exitX0, exitX1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.04, exitH, 0.2), mat.interiorWhite);
    rev.position.set(dx, exitH / 2, halfW + 0.08);
    rev.castShadow = true;
    leftWallGroup.add(rev);
  }
  const exitTopRev = new THREE.Mesh(
    new THREE.BoxGeometry(exitX1 - exitX0 + 0.04, 0.04, 0.2),
    mat.interiorWhite
  );
  exitTopRev.position.set(exitMidX, exitH, halfW + 0.08);
  exitTopRev.castShadow = true;
  leftWallGroup.add(exitTopRev);

  const exitFrameZ = halfW + 0.1;
  const exitLintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.08), mat.windowFrame);
  exitLintel.position.set(exitMidX, exitH - 0.03, exitFrameZ);
  exitLintel.castShadow = true;
  leftWallGroup.add(exitLintel);
  for (const dx of [exitX0 + 0.04, exitX1 - 0.04]) {
    const ejamb = new THREE.Mesh(new THREE.BoxGeometry(0.06, exitH - 0.03, 0.08), mat.windowFrame);
    ejamb.position.set(dx, (exitH - 0.03) / 2, exitFrameZ);
    ejamb.castShadow = true;
    leftWallGroup.add(ejamb);
  }

  const exitDoorBack = new THREE.Mesh(
    new THREE.BoxGeometry(exitX1 - exitX0 + 0.28, exitH + 0.45, 0.08),
    mat.exteriorShell
  );
  exitDoorBack.position.set(exitMidX, (exitH + 0.4) / 2, halfW + 0.16);
  exitDoorBack.castShadow = true;
  leftWallGroup.add(exitDoorBack);

  const exitDoorW = 0.96;
  const exitDoorH = exitH - 0.06;
  const exitDoor = new THREE.Mesh(
    new THREE.BoxGeometry(exitDoorW, exitDoorH, 0.05),
    mat.creamDoor
  );
  exitDoor.position.set(exitMidX, exitDoorH / 2, exitFrameZ);
  exitDoor.castShadow = true;
  exitDoor.receiveShadow = true;
  leftWallGroup.add(exitDoor);

  for (const ry of [0.5, 1.24, 1.88]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(exitDoorW - 0.14, 0.08, 0.024),
      mat.doorRail
    );
    rail.position.set(exitMidX, ry, exitFrameZ - 0.028);
    leftWallGroup.add(rail);
  }
  const exitHandle = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.2, 0.04), mat.darkMetal);
  exitHandle.position.set(exitX0 + 0.19, 1.04, exitFrameZ - 0.04);
  leftWallGroup.add(exitHandle);

  // G. Auto-showing interior rear wall (X = +9.592) with matching tall double glass door
  const rearWallGroup = new THREE.Group();
  rearWallGroup.name = 'Hall2SymmetricRearWall';
  rearWallGroup.visible = false;
  shellGroup.add(rearWallGroup);

  const rZ0 = -0.85;
  const rZ1 = 0.65;
  const rMidZ = (rZ0 + rZ1) / 2;
  const rW = rZ1 - rZ0;
  const rH = 2.75;

  // rotateY(-PI/2) maps (sx, sy, sz) -> (-sz, sy, sx), so sx = worldZ and normal +sz points -X into hall
  const rearShape = new THREE.Shape();
  rearShape.moveTo(-halfW, 0);
  rearShape.lineTo(rZ0, 0);
  rearShape.lineTo(rZ0, rH);
  rearShape.lineTo(rZ1, rH);
  rearShape.lineTo(rZ1, 0);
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

  for (const rz of [rZ0, rZ1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.18, rH, 0.04), mat.interiorWhite);
    rev.position.set(halfL + 0.08, rH / 2, rz);
    rev.castShadow = true;
    rearWallGroup.add(rev);
  }
  const rearTopRev = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, rW + 0.04), mat.interiorWhite);
  rearTopRev.position.set(halfL + 0.08, rH, rMidZ);
  rearTopRev.castShadow = true;
  rearWallGroup.add(rearTopRev);

  const rearVestibule = new THREE.Mesh(
    new THREE.PlaneGeometry(rW - 0.04, rH - 0.04),
    mat.doorVestibule
  );
  rearVestibule.rotation.y = -Math.PI / 2;
  rearVestibule.position.set(halfL + 0.165, rH / 2, rMidZ);
  rearWallGroup.add(rearVestibule);

  const rearDoorBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, rH + 0.8, rW + 0.4),
    mat.exteriorShell
  );
  rearDoorBack.position.set(halfL + 0.22, (rH + 0.72) / 2, rMidZ);
  rearDoorBack.castShadow = true;
  rearWallGroup.add(rearDoorBack);

  const rearGlassDoor = buildDoubleGlassDoor(rW, rH, 2.18);
  rearGlassDoor.rotation.y = -Math.PI / 2;
  rearGlassDoor.position.set(halfL + 0.115, 0, rMidZ);
  rearWallGroup.add(rearGlassDoor);

  return {
    leftWallGroup,
    rearWallGroup,
    roofGroup,
    ceilingAttachments,
    rightDynamicWindows,
    leftDynamicWindows,
    windowPanes,
    blinds,
  };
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

  // Auditorium flush recessed architectural LED downlights (3 x 3 = 9 fixtures, clear of frontTrussX = 2.35)
  const audRowsX = [-0.65, 3.65, 7.85];
  const audColsZ = [-2.85, 0, 2.85];
  const audDownlights = [];
  for (const x of audRowsX) {
    for (const z of audColsZ) {
      addDownlight(x, AH, z);
      audDownlights.push({ x, y: AH - 0.04, z });
    }
  }

  // Backstage flush recessed work downlights (2 centered fixtures straddling backTrussX = -6.1)
  const bsRowsX = [-7.6, -4.6];
  const bsColsZ = [0];
  const bsDownlights = [];
  for (const x of bsRowsX) {
    for (const z of bsColsZ) {
      addDownlight(x, BH, z);
      bsDownlights.push({ x, y: BH - 0.04, z });
    }
  }

  return { audDownlights, bsDownlights };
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

  // Subtle compact broadcast cameras clamped at truss centers (positioned strictly behind Cam 5 / Cam 6 lenses)
  function addTrussBroadcastCam(cx, cy, faceDirX) {
    const camGroup = new THREE.Group();
    camGroup.position.set(cx, cy, 0);
    const mount = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.06), mat.darkMetal);
    mount.position.set(0, 0.09, 0);
    camGroup.add(mount);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.085, 0.09), mat.darkMetal);
    camGroup.add(body);

    const lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.032, 0.055, 14),
      mat.darkMetal
    );
    lens.rotation.z = Math.PI / 2;
    lens.position.set(faceDirX * 0.075, 0, 0);
    camGroup.add(lens);

    rigGroup.add(camGroup);
  }
  addTrussBroadcastCam(frontTrussX - 0.11, frontTrussY - 0.22, -1); // Lens tip at x = 2.165 (behind Cam 5 at 2.05)
  addTrussBroadcastCam(backTrussX + 0.11, backTrussY - 0.22, 1); // Lens tip at x = -5.915 (behind Cam 6 at -5.78)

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

  // Active 16:9 modular LED display face (defaults OFF; excluded from merging for standby / hole-punch swaps)
  const display = new THREE.Mesh(
    new THREE.PlaneGeometry(screenW, screenH),
    mat.ledScreenOffMat
  );
  display.name = 'Hall2LedDisplayFace';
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

  return { screenX, screenCenterY, screenW, screenH, displayMesh: display };
}

function buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta) {
  const hemiLight = new THREE.HemisphereLight(0xeef0ee, 0x38322c, 0.48);
  root.add(hemiLight);

  // Studio key directional light illuminating the stepped birch cutaway silhouette
  const studioKey = new THREE.DirectionalLight(0xfff7ec, 1.25);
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
  const studioRim = new THREE.DirectionalLight(0xd0dce6, 0.4);
  studioRim.position.set(-14.0, 11.0, -15.0);
  root.add(studioRim);

  // Daylight / moonlight SpotLights pouring through backstage & duplicated auditorium windows
  const daylightLights = [];

  const bsSun = new THREE.SpotLight(0xfff2dc, 115, 24, Math.PI / 2.5, 0.58, 1.3);
  bsSun.position.set(-6.5, 4.35, -5.45);
  bsSun.target.position.set(-6.5, 1.05, 1.2);
  bsSun.castShadow = true;
  bsSun.shadow.mapSize.set(1024, 1024);
  bsSun.shadow.camera.near = 0.8;
  bsSun.shadow.bias = -0.0006;
  bsSun.shadow.normalBias = 0.025;
  bsSun.userData = {
    baseIntensity: 115,
    dayColor: 0xfff2dc,
    nightColor: 0x7c9ec8,
    nightMult: 0.09,
  };
  root.add(bsSun);
  root.add(bsSun.target);
  daylightLights.push(bsSun);

  const audSun = new THREE.SpotLight(0xfff2dc, 135, 26, Math.PI / 2.45, 0.5, 1.3);
  audSun.position.set(3.5, 4.7, -6.8);
  audSun.target.position.set(3.5, 0.0, 1.5);
  audSun.castShadow = true;
  audSun.shadow.mapSize.set(1024, 1024);
  audSun.shadow.camera.near = 1.0;
  audSun.shadow.bias = -0.0012;
  audSun.shadow.normalBias = 0.022;
  audSun.userData = {
    baseIntensity: 135,
    dayColor: 0xfff2dc,
    nightColor: 0x7c9ec8,
    nightMult: 0.09,
  };
  root.add(audSun);
  root.add(audSun.target);
  daylightLights.push(audSun);

  // 11 real downward SpotLights aligned directly with every recessed ceiling LED downlight (9 aud + 2 backstage)
  const houseLights = [];
  for (const dl of ceilingMeta.audDownlights) {
    const spot = new THREE.SpotLight(0xfff1dc, 18, 11.5, Math.PI / 2.65, 0.78, 1.55);
    spot.position.set(dl.x, dl.y, dl.z);
    spot.target.position.set(dl.x, 0, dl.z);
    spot.castShadow = false;
    spot.userData.baseIntensity = 18;
    root.add(spot);
    root.add(spot.target);
    houseLights.push(spot);
  }
  for (const dl of ceilingMeta.bsDownlights) {
    const spot = new THREE.SpotLight(0xfff1dc, 24, 12.5, Math.PI / 2.65, 0.78, 1.55);
    spot.position.set(dl.x, dl.y, dl.z);
    spot.target.position.set(dl.x, HALL2.stageHeight, dl.z);
    spot.castShadow = false;
    spot.userData.baseIntensity = 24;
    root.add(spot);
    root.add(spot.target);
    houseLights.push(spot);
  }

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

  // Subtle neutral spill light emitted by the 16:9 LED video wall onto the walnut stage when powered ON
  const ledScreenLight = new THREE.PointLight(0xd0d8e4, 7.5, 8.5, 1.65);
  ledScreenLight.position.set(ledMeta.screenX + 1.85, ledMeta.screenCenterY - 0.65, 0);
  ledScreenLight.visible = false;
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
  hasWindows: true,
  hasLedScreen: true,
  fogDensity: 0.012,
  controls: {
    minDistance: 2.2,
    maxDistance: 52,
  },
  defaultPreset: 'hero',
  cameraPresets: {
    hero: {
      label: '3D-модель',
      pos: new THREE.Vector3(22.0, 5.1, 21.5),
      target: new THREE.Vector3(0.8, 2.35, -0.35),
      fov: 34,
    },
    cam1: {
      label: 'Камера 1',
      pos: new THREE.Vector3(7.8, 2.05, 0.0),
      target: new THREE.Vector3(-5.5, 2.45, 0.0),
      fov: 45,
    },
    cam2: {
      label: 'Камера 2',
      pos: new THREE.Vector3(3.4, 2.05, 0.0),
      target: new THREE.Vector3(-5.6, 2.45, 0.0),
      fov: 42,
    },
    cam3: {
      label: 'Камера 3',
      pos: new THREE.Vector3(4.6, 2.1, 3.35),
      target: new THREE.Vector3(-4.5, 2.3, -0.45),
      fov: 44,
    },
    cam4: {
      label: 'Камера 4',
      pos: new THREE.Vector3(4.6, 2.1, -3.35),
      target: new THREE.Vector3(-4.5, 2.3, 0.45),
      fov: 44,
    },
    cam5: {
      label: 'Камера 5',
      pos: new THREE.Vector3(2.05, 4.3, 0.0),
      target: new THREE.Vector3(-5.6, 2.2, 0.0),
      fov: 50,
    },
    cam6: {
      label: 'Камера 6',
      pos: new THREE.Vector3(-5.78, 4.34, 0.0),
      target: new THREE.Vector3(8.2, 1.45, 0.0),
      fov: 58,
    },
  },
  animationShots: [
    {
      id: 'crane_left',
      label: 'Кран слева',
      duration: 7.5,
      type: 'crane',
      fromPos: [2.6, 1.55, 3.45],
      toPos: [0.9, 3.55, 2.55],
      arcOffset: [0.35, 0.35, 0.35],
      fromTarget: [-4.2, 2.25, -0.35],
      toTarget: [-4.8, 2.35, 0.15],
      fromFov: 44,
      toFov: 42,
    },
    {
      id: 'truss_front',
      label: 'Передняя ферма',
      duration: 4.5,
      type: 'static',
      fromPos: [2.05, 4.3, 0.0],
      toPos: [2.05, 4.3, 0.0],
      fromTarget: [-5.6, 2.2, 0.0],
      toTarget: [-5.6, 2.2, 0.0],
      fromFov: 50,
      toFov: 50,
    },
    {
      id: 'dolly_rear',
      label: 'Тележка сзади',
      duration: 7.5,
      type: 'dolly',
      fromPos: [7.95, 1.95, -2.55],
      toPos: [7.95, 1.95, 2.55],
      fromTarget: [-4.8, 2.35, 0.35],
      toTarget: [-4.8, 2.35, -0.35],
      fromFov: 45,
      toFov: 45,
    },
    {
      id: 'truss_back',
      label: 'Задняя ферма',
      duration: 4.5,
      type: 'static',
      fromPos: [-5.78, 4.34, 0.0],
      toPos: [-5.78, 4.34, 0.0],
      fromTarget: [8.2, 1.45, 0.0],
      toTarget: [8.2, 1.45, 0.0],
      fromFov: 58,
      toFov: 58,
    },
    {
      id: 'crane_right',
      label: 'Кран справа (дальний)',
      duration: 8.5,
      type: 'crane',
      fromPos: [6.45, 1.35, -3.65],
      toPos: [3.65, 4.2, -2.15],
      arcOffset: [0.45, 0.45, -0.45],
      fromTarget: [-4.4, 2.25, 0.45],
      toTarget: [-5.0, 2.35, -0.2],
      fromFov: 46,
      toFov: 42,
    },
  ],
  build() {
    const built = buildAuditoriumHallScene();
    const {
      root,
      lights,
      materials,
      leftWallGroup,
      rearWallGroup,
      roofGroup,
      windowPanes,
      blinds,
      ledMeta,
    } = built;

    let currentDayMode = null;

    return {
      root,
      lights,
      materials,
      ledMeta,
      applyState({ lightMode = 'both', envMode = 'day_open', screenEnabled = false, screenHasVideo = false }) {
        const stageOn = lightMode === 'both' || lightMode === 'stage';
        const houseOn = lightMode === 'both' || lightMode === 'house';
        const isBlackout = envMode === 'day_blackout';
        const isNight = envMode === 'night';

        // Combined look matrix for natural exposure, ambient fill, and stage/house balance
        let exposure = 1.0;
        let envIntensity = 0.34;
        let hemi = 0.48;
        let studioKey = 1.25;
        let studioRim = 0.4;
        let houseMult = 0.92;
        let parMult = 0.72;
        let backLedMult = 0.85;

        if (lightMode === 'both') {
          if (envMode === 'day_open') {
            exposure = 1.0;
            envIntensity = 0.34;
            hemi = 0.48;
            studioKey = 1.25;
            studioRim = 0.4;
            houseMult = 0.92;
            parMult = 0.72;
            backLedMult = 0.85;
          } else if (isBlackout) {
            exposure = 0.96;
            envIntensity = 0.2;
            hemi = 0.22;
            studioKey = 0.65;
            studioRim = 0.28;
            houseMult = 1.05;
            parMult = 0.95;
            backLedMult = 1.2;
          } else {
            exposure = 0.96;
            envIntensity = 0.2;
            hemi = 0.22;
            studioKey = 0.55;
            studioRim = 0.3;
            houseMult = 1.05;
            parMult = 0.95;
            backLedMult = 1.25;
          }
        } else if (lightMode === 'stage') {
          houseMult = 0;
          if (envMode === 'day_open') {
            exposure = 0.96;
            envIntensity = 0.22;
            hemi = 0.26;
            studioKey = 0.75;
            studioRim = 0.25;
            parMult = 1.25;
            backLedMult = 1.65;
          } else if (isBlackout) {
            exposure = 0.94;
            envIntensity = 0.08;
            hemi = 0.08;
            studioKey = 0.14;
            studioRim = 0.12;
            parMult = 1.35;
            backLedMult = 1.85;
          } else {
            exposure = 0.94;
            envIntensity = 0.08;
            hemi = 0.09;
            studioKey = 0.12;
            studioRim = 0.14;
            parMult = 1.35;
            backLedMult = 1.9;
          }
        } else {
          // lightMode === 'house'
          parMult = 0;
          backLedMult = 0;
          if (envMode === 'day_open') {
            exposure = 1.02;
            envIntensity = 0.38;
            hemi = 0.52;
            studioKey = 1.3;
            studioRim = 0.42;
            houseMult = 1.15;
          } else if (isBlackout) {
            exposure = 1.0;
            envIntensity = 0.22;
            hemi = 0.22;
            studioKey = 0.62;
            studioRim = 0.26;
            houseMult = 1.25;
          } else {
            exposure = 1.0;
            envIntensity = 0.22;
            hemi = 0.22;
            studioKey = 0.52;
            studioRim = 0.28;
            houseMult = 1.25;
          }
        }

        lights.hemiLight.intensity = hemi;
        lights.studioKey.intensity = studioKey;
        lights.studioRim.intensity = studioRim;

        // 16 real downward house SpotLights + fixture lens emissive
        lights.houseLights.forEach((spot) => {
          spot.visible = houseOn;
          spot.intensity = houseOn ? spot.userData.baseIntensity * houseMult : 0;
        });
        materials.houseLightLens.emissiveIntensity = houseOn ? 2.15 : 0.05;

        // Stage rig: front-fill PAR 64 & rear Free Color LED PARs
        lights.frontParLights.forEach((spot) => {
          spot.visible = stageOn;
          spot.intensity = stageOn ? spot.userData.baseIntensity * parMult : 0;
        });
        materials.par64Lens.emissiveIntensity = stageOn ? 2.2 * Math.max(0.55, parMult) : 0.04;

        lights.backLedLights.forEach((spot) => {
          spot.visible = stageOn;
          spot.intensity = stageOn ? spot.userData.baseIntensity * backLedMult : 0;
        });
        materials.freeColorFace.emissiveIntensity = stageOn
          ? 1.45 * Math.max(0.55, backLedMult)
          : 0.05;

        // Window panes (day vs night) & blackout roller blinds
        if (currentDayMode !== isNight) {
          const nextPaneMat = isNight ? materials.windowNight : materials.windowLight;
          for (const pane of windowPanes) {
            pane.material = nextPaneMat;
          }
          currentDayMode = isNight;
        }
        materials.windowLight.emissiveIntensity = isBlackout ? 0.15 : 2.35;

        for (const blind of blinds) {
          blind.fabricMesh.visible = isBlackout;
          blind.bottomBar.position.y = isBlackout ? blind.closedBarY : blind.openBarY;
          blind.bottomBar.updateMatrix();
        }

        // Exterior light pouring through windows
        lights.daylightLights.forEach((spot) => {
          if (isBlackout) {
            spot.visible = false;
            spot.intensity = 0;
          } else if (isNight) {
            spot.visible = true;
            spot.color.setHex(spot.userData.nightColor);
            spot.intensity = spot.userData.baseIntensity * spot.userData.nightMult;
          } else {
            spot.visible = true;
            spot.color.setHex(spot.userData.dayColor);
            spot.intensity = spot.userData.baseIntensity * 0.9;
          }
        });

        // Subtle foyer backdrop tone behind tall glass double doors
        if (isNight) {
          materials.doorVestibule.color.setHex(0x4b5668);
          materials.doorVestibule.emissiveIntensity = 0.1;
        } else if (isBlackout) {
          materials.doorVestibule.color.setHex(0x7c828c);
          materials.doorVestibule.emissiveIntensity = 0.14;
        } else {
          materials.doorVestibule.color.setHex(0xd6d9de);
          materials.doorVestibule.emissiveIntensity = 0.28;
        }

        // 16:9 LED screen state: off (dark matte) / standby graphic / hole-punch for CSS3D YouTube iframe
        if (!screenEnabled) {
          ledMeta.displayMesh.material = materials.ledScreenOffMat;
          lights.ledScreenLight.visible = false;
          lights.ledScreenLight.intensity = 0;
        } else if (!screenHasVideo) {
          ledMeta.displayMesh.material = materials.ledScreenStandbyMat;
          lights.ledScreenLight.visible = true;
          lights.ledScreenLight.intensity = 3.5;
        } else {
          ledMeta.displayMesh.material = materials.ledScreenHoleMat;
          lights.ledScreenLight.visible = true;
          lights.ledScreenLight.intensity = 7.5;
        }

        return { exposure, envIntensity };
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
