import * as THREE from 'three';
import {
  createBirchPlywoodTextures,
  createBlackoutBlindTexture,
  createCourtyardPavingTextures,
  createFoyerCeilingTexture,
  createFoyerFloorTexture,
  createFoyerWallTexture,
  createFreeColorBadgeTexture,
  createFreeColorLedFaceTexture,
  createGroundTerrainTextures,
  createHeatheredCarpetTexture,
  createHorizonFadeAlphaMap,
  createLedScreenTexture,
  createLedStandbyTexture,
  createWalnutPanelTexture,
  createWalnutPlankTexture,
} from '../textures.js';
import { computeCutawayVisibility } from '../utils/cutaway.js';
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
  const carpetTex = createHeatheredCarpetTexture();
  const walnutPlankTex = createWalnutPlankTexture();
  const walnutPanelTex = createWalnutPanelTexture();
  const freeColorFaceTex = createFreeColorLedFaceTexture();
  const freeColorBadgeTex = createFreeColorBadgeTexture();
  const ledScreenTex = createLedScreenTexture();
  const ledStandbyTex = createLedStandbyTexture();
  const blackoutBlindTex = createBlackoutBlindTexture();
  const groundTex = createGroundTerrainTextures();
  const courtyardTex = createCourtyardPavingTextures();
  const horizonFadeAlpha = createHorizonFadeAlphaMap();
  const foyerWallTex = createFoyerWallTexture();
  const foyerFloorTex = createFoyerFloorTexture();
  const foyerCeilTex = createFoyerCeilingTexture();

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
      envMapIntensity: 0.14,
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
    windowGlass: new THREE.MeshStandardMaterial({
      color: 0xe6f2fa,
      roughness: 0.05,
      metalness: 0.14,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      envMapIntensity: 1.6,
      side: THREE.DoubleSide,
    }),
    techDoor: new THREE.MeshStandardMaterial({
      color: 0xe6e6e2,
      roughness: 0.66,
      metalness: 0.04,
    }),
    techDoorFrame: new THREE.MeshStandardMaterial({
      color: 0xcfcfca,
      roughness: 0.62,
      metalness: 0.08,
    }),
    foyerPortalMask: new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      depthTest: true,
      side: THREE.FrontSide,
      stencilWrite: true,
      stencilRef: 1,
      stencilFunc: THREE.AlwaysStencilFunc,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.ReplaceStencilOp,
    }),
    foyerFloor: new THREE.MeshBasicMaterial({
      map: foyerFloorTex,
      color: 0xffffff,
      stencilWrite: true,
      stencilWriteMask: 0x00,
      stencilRef: 1,
      stencilFunc: THREE.EqualStencilFunc,
      stencilFuncMask: 0xff,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.KeepStencilOp,
    }),
    foyerWall: new THREE.MeshBasicMaterial({
      map: foyerWallTex,
      color: 0xffffff,
      stencilWrite: true,
      stencilWriteMask: 0x00,
      stencilRef: 1,
      stencilFunc: THREE.EqualStencilFunc,
      stencilFuncMask: 0xff,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.KeepStencilOp,
    }),
    foyerCeil: new THREE.MeshBasicMaterial({
      map: foyerCeilTex,
      color: 0xffffff,
      stencilWrite: true,
      stencilWriteMask: 0x00,
      stencilRef: 1,
      stencilFunc: THREE.EqualStencilFunc,
      stencilFuncMask: 0xff,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.KeepStencilOp,
    }),
    foyerTrim: new THREE.MeshBasicMaterial({
      color: 0x928d84,
      stencilWrite: true,
      stencilWriteMask: 0x00,
      stencilRef: 1,
      stencilFunc: THREE.EqualStencilFunc,
      stencilFuncMask: 0xff,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.KeepStencilOp,
    }),
    foyerLightPanel: new THREE.MeshBasicMaterial({
      color: 0xfff9ee,
      stencilWrite: true,
      stencilWriteMask: 0x00,
      stencilRef: 1,
      stencilFunc: THREE.EqualStencilFunc,
      stencilFuncMask: 0xff,
      stencilFail: THREE.KeepStencilOp,
      stencilZFail: THREE.KeepStencilOp,
      stencilZPass: THREE.KeepStencilOp,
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
    darkMetalDouble: new THREE.MeshStandardMaterial({
      color: 0x1b1e21,
      roughness: 0.46,
      metalness: 0.72,
      side: THREE.DoubleSide,
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xd0d4d8,
      roughness: 0.28,
      metalness: 0.88,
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
    houseAudLens: new THREE.MeshStandardMaterial({
      color: 0x55585c,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.22,
    }),
    houseStageLens: new THREE.MeshStandardMaterial({
      color: 0x55585c,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.22,
    }),
    groundGrass: new THREE.MeshStandardMaterial({
      map: groundTex.map,
      bumpMap: groundTex.bumpMap,
      bumpScale: 0.03,
      color: 0xffffff,
      roughness: 0.96,
      metalness: 0.0,
    }),
    groundHorizon: new THREE.MeshStandardMaterial({
      map: groundTex.map,
      alphaMap: horizonFadeAlpha,
      color: 0xffffff,
      roughness: 0.98,
      metalness: 0.0,
      transparent: true,
      depthWrite: false,
    }),
    courtyardPaving: new THREE.MeshStandardMaterial({
      map: courtyardTex.map,
      bumpMap: courtyardTex.bumpMap,
      bumpScale: 0.014,
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.02,
    }),
    concreteCurb: new THREE.MeshStandardMaterial({
      color: 0x908c84,
      roughness: 0.86,
      metalness: 0.02,
    }),
  };

  // Per-fixture unique emissive materials so each PAR 64 & RGBW LED PAR responds independently
  const par64LensMats = Array.from({ length: 4 }, () =>
    new THREE.MeshStandardMaterial({
      color: 0xfff4dd,
      emissive: 0xffd28c,
      emissiveIntensity: 2.6,
      roughness: 0.16,
      metalness: 0.08,
    })
  );
  const freeColorFaceMats = Array.from({ length: 6 }, () =>
    new THREE.MeshStandardMaterial({
      map: freeColorFaceTex,
      emissiveMap: freeColorFaceTex,
      color: 0xffffff,
      emissive: 0xfffdf8,
      emissiveIntensity: 1.5,
      roughness: 0.24,
      metalness: 0.22,
    })
  );

  // 1. Real 3D meadow terrain, horizon fade ring, paved courtyard apron & Door 1/3 entrance steps
  buildHall2Ground(root, materials);

  // 2. Stepped Birch Plinth, 4 Complete 2-Sided Exterior Walls & Stepped Roof
  const {
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
    ceilingAttachments,
    rightDynamicWindows,
    leftDynamicWindows,
    foyerPortalGroup,
    foyerInteriorGroup,
    blinds,
  } = buildHall2Shell(root, materials);

  // 3. Unified Wooden Stage Deck, Apron & Symmetrical 6-Step Stairs
  buildHall2Stage(root, materials);

  // 4. Ceiling-Mounted Elements (all live inside ceilingAttachments so they hide cleanly with the ceiling)
  const ceilingMeta = buildHall2CeilingFixtures(ceilingAttachments, materials);
  const rigMeta = buildHall2TrussesAndLights(
    ceilingAttachments,
    materials,
    par64LensMats,
    freeColorFaceMats
  );

  // 5. Floor-Standing 16:9 Modular LED Video Wall (stays visible on high top view; display excluded for material swapping)
  const ledMeta = buildHall2LedScreen(root, materials, rigMeta);

  optimizeStaticMeshes(wallNegX, []);
  optimizeStaticMeshes(wallPosX, [foyerPortalGroup, foyerInteriorGroup]);
  optimizeStaticMeshes(wallNegZ, [rightDynamicWindows]);
  optimizeStaticMeshes(wallPosZ, [leftDynamicWindows]);
  optimizeStaticMeshes(roofGroup, []);

  // Merge remaining static meshes (stage, floor, plinth, ground, LED bezel/stand)
  optimizeStaticMeshes(root, [
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
    ledMeta.displayMesh,
  ]);

  // 6. Outdoor HDRI Sun, Cutaway Fill, House RGB & Addressable Stage Lighting Rig
  const lights = buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta);

  return {
    root,
    lights,
    materials,
    par64LensMats,
    freeColorFaceMats,
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
    blinds,
    ledMeta,
  };
}

function buildHall2Ground(root, mat) {
  const groundGroup = new THREE.Group();
  groundGroup.name = 'Hall2Ground';
  root.add(groundGroup);

  const groundY = -0.42;

  // Main opaque meadow terrain disc receiving real shadows from the building, foyer & steps
  const meadowDisc = new THREE.Mesh(new THREE.CircleGeometry(78, 72), mat.groundGrass);
  meadowDisc.rotation.x = -Math.PI / 2;
  meadowDisc.position.y = groundY;
  meadowDisc.receiveShadow = true;
  groundGroup.add(meadowDisc);

  // Seamless radial cosine-fading outer meadow ring blending cleanly into the 360° HDRI horizon
  const horizonRing = new THREE.Mesh(new THREE.RingGeometry(77.5, 148, 72), mat.groundHorizon);
  horizonRing.rotation.x = -Math.PI / 2;
  horizonRing.position.y = groundY - 0.005;
  groundGroup.add(horizonRing);

  // Architectural paved courtyard terrace & building perimeter apron
  const apronW = 25.4;
  const apronD = 18.8;
  const apronX = 0.9;
  const apronZ = -1.6;
  const apronH = 0.03;
  const terrace = new THREE.Mesh(
    new THREE.BoxGeometry(apronW, apronH, apronD),
    mat.courtyardPaving
  );
  terrace.position.set(apronX, groundY + apronH / 2, apronZ);
  terrace.receiveShadow = true;
  groundGroup.add(terrace);

  // Subtle concrete perimeter curb around the paved courtyard apron
  const curbT = 0.14;
  const curbH = 0.048;
  for (const s of [-1, 1]) {
    const curbX = new THREE.Mesh(
      new THREE.BoxGeometry(apronW + curbT * 2, curbH, curbT),
      mat.concreteCurb
    );
    curbX.position.set(apronX, groundY + curbH / 2, apronZ + s * (apronD / 2 + curbT / 2));
    curbX.receiveShadow = true;
    groundGroup.add(curbX);

    const curbZ = new THREE.Mesh(
      new THREE.BoxGeometry(curbT, curbH, apronD),
      mat.concreteCurb
    );
    curbZ.position.set(apronX + s * (apronW / 2 + curbT / 2), groundY + curbH / 2, apronZ);
    curbZ.receiveShadow = true;
    groundGroup.add(curbZ);
  }

  // Courtyard entrance stoop + 2 wide steps directly outside Door 1 (X in [0.45, 3.25], Z in [-4.86, -6.30])
  const stoopX = 1.85;
  const stoopW = 2.8;
  const makeStep = (zStart, zEnd, topY) => {
    const depth = Math.abs(zEnd - zStart);
    const h = topY - (groundY + apronH);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(stoopW, h, depth),
      mat.concreteCurb
    );
    mesh.position.set(stoopX, groundY + apronH + h / 2, (zStart + zEnd) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    groundGroup.add(mesh);
  };
  makeStep(-4.86, -5.6, -0.02);
  makeStep(-5.6, -5.95, -0.15);
  makeStep(-5.95, -6.3, -0.28);

  // Small concrete landing step outside Door 3 (+Z technical exit, X in [1.15, 2.55], Z in [4.86, 5.75])
  const d3H = -0.1 - (groundY + apronH);
  const d3Landing = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, d3H, 0.89),
    mat.concreteCurb
  );
  d3Landing.position.set(1.85, groundY + apronH + d3H / 2, 5.305);
  d3Landing.castShadow = true;
  d3Landing.receiveShadow = true;
  groundGroup.add(d3Landing);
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

  // Stepped pale-birch architectural base plinth resting on the paved courtyard terrace (Y = -0.39)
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

  // Reusable flush technical single door (0.94 x 2.10 m default), front facing local +Z
  function buildTechnicalDoor(width = 0.94, height = 2.1) {
    const group = new THREE.Group();
    const frameT = 0.05;
    const frameD = 0.085;

    const topF = new THREE.Mesh(
      new THREE.BoxGeometry(width + frameT, frameT, frameD),
      mat.techDoorFrame
    );
    topF.position.set(0, height - frameT / 2, 0);
    topF.castShadow = true;
    group.add(topF);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(
        new THREE.BoxGeometry(frameT, height, frameD),
        mat.techDoorFrame
      );
      jamb.position.set(side * (width / 2 - frameT / 2), height / 2, 0);
      jamb.castShadow = true;
      group.add(jamb);
    }

    const leafW = width - frameT * 2;
    const leafH = height - frameT - 0.01;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.048), mat.techDoor);
    leaf.position.set(0, leafH / 2, 0.004);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    group.add(leaf);

    // Subtle brushed-aluminum bottom kickplate
    const kick = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.04, 0.18, 0.008), mat.aluminum);
    kick.position.set(0, 0.095, 0.03);
    group.add(kick);

    // Stainless lever handle + escutcheon plate on interior (+Z) face
    const lockX = -leafW / 2 + 0.11;
    const lockY = 1.02;
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.012), mat.aluminum);
    plate.position.set(lockX, lockY, 0.033);
    group.add(plate);

    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.02), mat.aluminum);
    lever.position.set(lockX + 0.045, lockY + 0.022, 0.055);
    group.add(lever);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.032, 8), mat.aluminum);
    neck.rotation.x = Math.PI / 2;
    neck.position.set(lockX, lockY + 0.022, 0.042);
    group.add(neck);

    return group;
  }

  // Reusable architectural dark-framed double glass door builder
  // Built in local coordinates with opening centered at (0, height/2, 0), front facing +Z
  function buildDoubleGlassDoor(width, height, transomY, { handleLen = 0.85, handleY = 1.25 } = {}) {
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
    const leafH = height - outerFrameT;
    const outerStileW = 0.052;
    const innerStileW = 0.042;
    const topRailH = 0.075;
    const kickRailH = 0.14;
    const transomH = 0.036;

    // Center meeting-stile weather gasket preventing sliver gaps between leaves
    const centerGasket = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, leafH, 0.028),
      mat.doorFrameDark
    );
    centerGasket.position.set(0, leafH / 2, 0.005);
    group.add(centerGasket);

    for (const side of [-1, 1]) {
      const lx = side * (leafW / 2 + 0.004);
      const leafGroup = new THREE.Group();
      leafGroup.position.set(lx, 0, 0.005);
      group.add(leafGroup);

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

      const glassW = leafW - outerStileW - innerStileW + 0.01;
      const glassH = leafH - topRailH - kickRailH + 0.01;
      const glassCenterY = kickRailH + (leafH - topRailH - kickRailH) / 2;
      const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(glassW, glassH), mat.windowGlass);
      glassPane.position.set((side * (innerStileW - outerStileW)) / 2, glassCenterY, 0.004);
      leafGroup.add(glassPane);

      const handleX = -side * (leafW / 2 - 0.085);
      const standoffSpan = handleLen * 0.36;
      for (const faceSign of [-1, 1]) {
        const pull = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, handleLen, 12),
          mat.aluminum
        );
        pull.position.set(handleX, handleY, faceSign * 0.055);
        leafGroup.add(pull);

        for (const sy of [handleY - standoffSpan, handleY + standoffSpan]) {
          const standoff = new THREE.Mesh(
            new THREE.CylinderGeometry(0.009, 0.009, 0.052, 8),
            mat.aluminum
          );
          standoff.rotation.x = Math.PI / 2;
          standoff.position.set(handleX, sy, faceSign * 0.032);
          leafGroup.add(standoff);
        }
      }
    }

    return group;
  }

  // Shared window dimensions
  const bsWinXs = [-8.25, -6.5, -4.75];
  const audWinXs = [-1.05, 4.5, 6.25, 8.0];
  const allWinXs = [...bsWinXs, ...audWinXs];
  const winW = 0.98;
  const winY0 = 2.05;
  const winY1 = 4.2;

  const blinds = [];

  function addHallWindow(targetGroup, dynamicGroup, wx, wallInnerZ, outwardSign) {
    const winH = winY1 - winY0;
    const winMidY = (winY0 + winY1) / 2;
    const depth = T - 0.02;
    const revealCenterZ = wallInnerZ + outwardSign * (depth / 2);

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

    const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.02, winH - 0.02), mat.windowGlass);
    pane.position.set(wx, winMidY, wallInnerZ + outwardSign * (T - 0.095));
    if (outwardSign > 0) pane.rotation.y = Math.PI;
    targetGroup.add(pane);

    const blindZ = wallInnerZ + outwardSign * 0.135;
    const cassette = new THREE.Mesh(
      new THREE.BoxGeometry(winW - 0.04, 0.075, 0.072),
      mat.blindCassette
    );
    cassette.position.set(wx, winY1 - 0.055, blindZ);
    targetGroup.add(cassette);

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

  // =========================================================================
  // 1. wallNegX — Backstage Back Wall (X in [-halfL - T, -halfL], Z in [-halfW, +halfW], Y in [0, BH])
  // =========================================================================
  const wallNegX = new THREE.Group();
  wallNegX.name = 'Hall2WallNegX';
  shellGroup.add(wallNegX);

  const backWallOut = new THREE.Mesh(
    new THREE.BoxGeometry(T - 0.08, BH, W),
    mat.exteriorShell
  );
  backWallOut.position.set(-halfL - 0.08 - (T - 0.08) / 2, BH / 2, 0);
  backWallOut.castShadow = true;
  backWallOut.receiveShadow = true;
  wallNegX.add(backWallOut);

  // Backstage inner white face routed around centered technical door (Door 4)
  const bsDoorW = 0.94;
  const bsDoorH = 2.1;
  const bsBackShape = new THREE.Shape();
  bsBackShape.moveTo(-halfW, SH);
  bsBackShape.lineTo(-bsDoorW / 2, SH);
  bsBackShape.lineTo(-bsDoorW / 2, SH + bsDoorH);
  bsBackShape.lineTo(bsDoorW / 2, SH + bsDoorH);
  bsBackShape.lineTo(bsDoorW / 2, SH);
  bsBackShape.lineTo(halfW, SH);
  bsBackShape.lineTo(halfW, BH);
  bsBackShape.lineTo(-halfW, BH);
  bsBackShape.closePath();
  const bsBackGeo = new THREE.ShapeGeometry(bsBackShape);
  normalizeShapeUVs(bsBackGeo, -halfW, W, SH, BH - SH);
  bsBackGeo.rotateY(Math.PI / 2);
  const backWallInner = new THREE.Mesh(bsBackGeo, mat.interiorWhite);
  backWallInner.position.set(-halfL + 0.006, 0, 0);
  backWallInner.receiveShadow = true;
  wallNegX.add(backWallInner);

  for (const side of [-1, 1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.09, bsDoorH, 0.03), mat.interiorWhite);
    rev.position.set(-halfL - 0.038, SH + bsDoorH / 2, side * (bsDoorW / 2));
    rev.receiveShadow = true;
    wallNegX.add(rev);
  }
  const bsDoorTopRev = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.03, bsDoorW + 0.03),
    mat.interiorWhite
  );
  bsDoorTopRev.position.set(-halfL - 0.038, SH + bsDoorH, 0);
  wallNegX.add(bsDoorTopRev);

  const backstageTechDoor = buildTechnicalDoor(bsDoorW, bsDoorH);
  backstageTechDoor.rotation.y = Math.PI / 2;
  backstageTechDoor.position.set(-halfL - 0.04, SH, 0);
  wallNegX.add(backstageTechDoor);

  // =========================================================================
  // 2. wallNegZ — Right Long Wall (X in [-halfL - T, +halfL + T], Z in [-halfW - T, -halfW])
  // =========================================================================
  const wallNegZ = new THREE.Group();
  wallNegZ.name = 'Hall2WallNegZ';
  shellGroup.add(wallNegZ);

  const pX0 = 0.8;
  const pX1 = 2.9;
  const pW = pX1 - pX0;
  const pMidX = (pX0 + pX1) / 2;
  const doorH = 2.95;

  const rightWallShape = new THREE.Shape();
  rightWallShape.moveTo(-halfL - T, 0);
  rightWallShape.lineTo(pX0, 0);
  rightWallShape.lineTo(pX0, doorH);
  rightWallShape.lineTo(pX1, doorH);
  rightWallShape.lineTo(pX1, 0);
  rightWallShape.lineTo(halfL + T, 0);
  rightWallShape.lineTo(halfL + T, AH);
  rightWallShape.lineTo(PFX, AH);
  rightWallShape.lineTo(PFX, BH);
  rightWallShape.lineTo(-halfL - T, BH);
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
  wallNegZ.add(rightWallMesh);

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
  wallNegZ.add(bsRightInner);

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
  wallNegZ.add(audRightInner);

  const rightDynamicWindows = new THREE.Group();
  rightDynamicWindows.name = 'Hall2RightDynamicWindows';
  wallNegZ.add(rightDynamicWindows);

  for (const wx of allWinXs) {
    addHallWindow(wallNegZ, rightDynamicWindows, wx, -halfW, -1);
  }

  // Door 1: Tall right-wall courtyard double glass door (X in [0.80, 2.90], Y in [0, 2.95])
  const revealDepth = T - 0.02;
  for (const px of [pX0 + 0.015, pX1 - 0.015]) {
    const rev = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, doorH, revealDepth),
      mat.interiorWhite
    );
    rev.position.set(px, doorH / 2, -halfW - revealDepth / 2);
    rev.receiveShadow = true;
    wallNegZ.add(rev);
  }
  const topRev = new THREE.Mesh(
    new THREE.BoxGeometry(pW, 0.03, revealDepth),
    mat.interiorWhite
  );
  topRev.position.set(pMidX, doorH - 0.015, -halfW - revealDepth / 2);
  wallNegZ.add(topRev);

  const rightGlassDoor = buildDoubleGlassDoor(pW, doorH, 2.32, { handleLen: 0.85, handleY: 1.25 });
  rightGlassDoor.position.set(pMidX, 0, -halfW - 0.22);
  wallNegZ.add(rightGlassDoor);

  const doorBlindZ = -halfW - 0.095;
  const doorCassette = new THREE.Mesh(
    new THREE.BoxGeometry(pW - 0.04, 0.08, 0.075),
    mat.blindCassette
  );
  doorCassette.position.set(pMidX, doorH - 0.055, doorBlindZ);
  wallNegZ.add(doorCassette);

  const doorFabricH = doorH - 0.11;
  const doorFabricMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(pW - 0.05, doorFabricH),
    mat.blindFabric
  );
  doorFabricMesh.position.set(pMidX, 0.03 + doorFabricH / 2, doorBlindZ + 0.008);
  doorFabricMesh.castShadow = true;
  doorFabricMesh.receiveShadow = true;
  doorFabricMesh.visible = false;
  rightDynamicWindows.add(doorFabricMesh);

  const doorOpenBarY = doorH - 0.1;
  const doorClosedBarY = 0.042;
  const doorBottomBar = new THREE.Mesh(
    new THREE.BoxGeometry(pW - 0.045, 0.026, 0.024),
    mat.aluminum
  );
  doorBottomBar.position.set(pMidX, doorOpenBarY, doorBlindZ + 0.012);
  rightDynamicWindows.add(doorBottomBar);
  blinds.push({
    fabricMesh: doorFabricMesh,
    bottomBar: doorBottomBar,
    openBarY: doorOpenBarY,
    closedBarY: doorClosedBarY,
  });

  // =========================================================================
  // 3. Proscenium Masonry Arch Wall (permanent interior divider between backstage & auditorium)
  // =========================================================================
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

  const prosBackGeo = new THREE.ShapeGeometry(prosShape);
  normalizeShapeUVs(prosBackGeo, -halfW, W, SH, BH - SH);
  prosBackGeo.rotateY(-Math.PI / 2);
  const prosBackMesh = new THREE.Mesh(prosBackGeo, mat.interiorWhite);
  prosBackMesh.position.set(BSX - 0.006, 0, 0);
  prosBackMesh.receiveShadow = true;
  shellGroup.add(prosBackMesh);

  // =========================================================================
  // 4. roofGroup — Stepped Roof Slabs, Fly-Loft Step Wall & All Ceiling Attachments
  // =========================================================================
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Hall2RoofCutaway';
  shellGroup.add(roofGroup);

  const ceilingAttachments = new THREE.Group();
  ceilingAttachments.name = 'Hall2CeilingAttachments';
  roofGroup.add(ceilingAttachments);

  const bsRoofLen = PFX + 0.048 - (-halfL - T);
  const bsRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(bsRoofLen, T, W + 2 * T),
    mat.exteriorShell
  );
  bsRoofSlab.position.set((-halfL - T + PFX + 0.048) / 2, BH + T / 2, 0);
  bsRoofSlab.castShadow = true;
  bsRoofSlab.receiveShadow = true;
  roofGroup.add(bsRoofSlab);

  const bsInnerLen = BSX - -halfL;
  const bsCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(bsInnerLen, W),
    mat.interiorWhite
  );
  bsCeilingInner.rotation.x = Math.PI / 2;
  bsCeilingInner.position.set((-halfL + BSX) / 2, BH - 0.005, 0);
  bsCeilingInner.receiveShadow = true;
  roofGroup.add(bsCeilingInner);

  const audRoofLen = halfL + T - PFX;
  const audRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(audRoofLen, T, W + 2 * T),
    mat.exteriorShell
  );
  audRoofSlab.position.set((PFX + halfL + T) / 2, AH + T / 2, 0);
  audRoofSlab.castShadow = true;
  audRoofSlab.receiveShadow = true;
  roofGroup.add(audRoofSlab);

  const audCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(audLen, W),
    mat.interiorWhite
  );
  audCeilingInner.rotation.x = Math.PI / 2;
  audCeilingInner.position.set((PFX + halfL) / 2, AH - 0.005, 0);
  audCeilingInner.receiveShadow = true;
  roofGroup.add(audCeilingInner);

  // Vertical exterior fly-loft step wall above auditorium roof (offset 4mm forward of prosWall to prevent Z-fighting)
  const flyLoftFace = new THREE.Mesh(
    new THREE.BoxGeometry(0.044, BH - (AH + T), W + 2 * T),
    mat.exteriorShell
  );
  flyLoftFace.position.set(PFX + 0.026, (AH + T + BH) / 2, 0);
  flyLoftFace.castShadow = true;
  flyLoftFace.receiveShadow = true;
  roofGroup.add(flyLoftFace);

  // =========================================================================
  // 5. wallPosZ — Left Long Wall (complete 2-sided mirror of wallNegZ with Door 3 & 7 windows)
  // =========================================================================
  const wallPosZ = new THREE.Group();
  wallPosZ.name = 'Hall2WallPosZ';
  shellGroup.add(wallPosZ);

  const exitX0 = 1.38;
  const exitX1 = 2.32;
  const exitMidX = (exitX0 + exitX1) / 2;
  const exitH = 2.1;

  const leftWallOutShape = new THREE.Shape();
  leftWallOutShape.moveTo(-halfL - T, 0);
  leftWallOutShape.lineTo(exitX0, 0);
  leftWallOutShape.lineTo(exitX0, exitH);
  leftWallOutShape.lineTo(exitX1, exitH);
  leftWallOutShape.lineTo(exitX1, 0);
  leftWallOutShape.lineTo(halfL + T, 0);
  leftWallOutShape.lineTo(halfL + T, AH);
  leftWallOutShape.lineTo(PFX, AH);
  leftWallOutShape.lineTo(PFX, BH);
  leftWallOutShape.lineTo(-halfL - T, BH);
  leftWallOutShape.closePath();

  for (const wx of allWinXs) {
    leftWallOutShape.holes.push(makeWindowHole(wx, winY0, winY1, winW));
  }

  const leftWallOutGeo = new THREE.ExtrudeGeometry(leftWallOutShape, {
    depth: T,
    bevelEnabled: false,
  });
  const leftWallOutMesh = new THREE.Mesh(leftWallOutGeo, mat.exteriorShell);
  leftWallOutMesh.position.set(0, 0, halfW);
  leftWallOutMesh.castShadow = true;
  leftWallOutMesh.receiveShadow = true;
  wallPosZ.add(leftWallOutMesh);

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
  wallPosZ.add(bsLeftMesh);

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
  wallPosZ.add(audLeftMesh);

  const leftDynamicWindows = new THREE.Group();
  leftDynamicWindows.name = 'Hall2LeftDynamicWindows';
  wallPosZ.add(leftDynamicWindows);

  for (const wx of allWinXs) {
    addHallWindow(wallPosZ, leftDynamicWindows, wx, halfW - 0.008, 1);
  }

  for (const dx of [exitX0, exitX1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(0.04, exitH, 0.2), mat.interiorWhite);
    rev.position.set(dx, exitH / 2, halfW + 0.08);
    rev.castShadow = true;
    wallPosZ.add(rev);
  }
  const exitTopRev = new THREE.Mesh(
    new THREE.BoxGeometry(exitX1 - exitX0 + 0.04, 0.04, 0.2),
    mat.interiorWhite
  );
  exitTopRev.position.set(exitMidX, exitH, halfW + 0.08);
  exitTopRev.castShadow = true;
  wallPosZ.add(exitTopRev);

  // Flush exterior technical door panel facing +Z outside (clean dark metal finish)
  const exitDoorBack = new THREE.Mesh(
    new THREE.BoxGeometry(exitX1 - exitX0 + 0.08, exitH + 0.06, 0.05),
    mat.darkMetal
  );
  exitDoorBack.position.set(exitMidX, exitH / 2, halfW + T - 0.04);
  exitDoorBack.castShadow = true;
  wallPosZ.add(exitDoorBack);

  const leftTechDoor = buildTechnicalDoor(exitX1 - exitX0, exitH);
  leftTechDoor.rotation.y = Math.PI;
  leftTechDoor.position.set(exitMidX, 0, halfW + 0.08);
  wallPosZ.add(leftTechDoor);

  // =========================================================================
  // 6. wallPosX — Rear Entrance Wall (X in [+halfL, +halfL + T], Z in [-halfW, +halfW], Y in [0, AH])
  //    Includes Door 2 double glass door + lit foyer room stub + solid foundation plinth
  // =========================================================================
  const wallPosX = new THREE.Group();
  wallPosX.name = 'Hall2WallPosX';
  shellGroup.add(wallPosX);

  const rZ0 = -0.8;
  const rZ1 = 0.8;
  const rMidZ = (rZ0 + rZ1) / 2;
  const rW = rZ1 - rZ0;
  const rH = 2.25;

  // Solid exterior thickness T across rear wall (rotateY(-PI/2) maps (sx, sy, sz) -> (-sz, sy, sx))
  const rearOutShape = new THREE.Shape();
  rearOutShape.moveTo(-halfW, 0);
  rearOutShape.lineTo(rZ0, 0);
  rearOutShape.lineTo(rZ0, rH);
  rearOutShape.lineTo(rZ1, rH);
  rearOutShape.lineTo(rZ1, 0);
  rearOutShape.lineTo(halfW, 0);
  rearOutShape.lineTo(halfW, AH);
  rearOutShape.lineTo(-halfW, AH);
  rearOutShape.closePath();
  const rearOutGeo = new THREE.ExtrudeGeometry(rearOutShape, {
    depth: T,
    bevelEnabled: false,
  });
  rearOutGeo.rotateY(-Math.PI / 2);
  const rearOutMesh = new THREE.Mesh(rearOutGeo, mat.exteriorShell);
  rearOutMesh.position.set(halfL + T, 0, 0);
  rearOutMesh.castShadow = true;
  rearOutMesh.receiveShadow = true;
  wallPosX.add(rearOutMesh);

  const rearGeo = new THREE.ShapeGeometry(rearOutShape);
  normalizeShapeUVs(rearGeo, -halfW, W, 0, AH);
  rearGeo.rotateY(-Math.PI / 2);
  const rearMesh = new THREE.Mesh(rearGeo, mat.interiorWhite);
  rearMesh.position.set(halfL - 0.008, 0, 0);
  rearMesh.castShadow = true;
  rearMesh.receiveShadow = true;
  wallPosX.add(rearMesh);

  for (const rz of [rZ0, rZ1]) {
    const rev = new THREE.Mesh(new THREE.BoxGeometry(T + 0.02, rH, 0.04), mat.interiorWhite);
    rev.position.set(halfL + T / 2, rH / 2, rz);
    rev.castShadow = true;
    wallPosX.add(rev);
  }
  const rearTopRev = new THREE.Mesh(new THREE.BoxGeometry(T + 0.02, 0.04, rW + 0.04), mat.interiorWhite);
  rearTopRev.position.set(halfL + T / 2, rH, rMidZ);
  rearTopRev.castShadow = true;
  wallPosX.add(rearTopRev);

  const rearGlassDoor = buildDoubleGlassDoor(rW, rH, 1.82, { handleLen: 0.65, handleY: 1.05 });
  rearGlassDoor.rotation.y = -Math.PI / 2;
  rearGlassDoor.position.set(halfL + 0.14, 0, rMidZ);
  wallPosX.add(rearGlassDoor);

  // Slim dark metal threshold sill plate cleanly finishing the exterior doorway
  const rearThreshold = new THREE.Mesh(
    new THREE.BoxGeometry(T, 0.012, rW),
    mat.doorFrameDark
  );
  rearThreshold.position.set(halfL + T / 2, 0.006, rMidZ);
  rearThreshold.receiveShadow = true;
  wallPosX.add(rearThreshold);

  // Stencil portal quads strictly inside Door 2's glass panes (facing INTO the hall along -X).
  // From outside (+X) they are back-face culled so zero foyer pixels ever render externally.
  const foyerPortalGroup = new THREE.Group();
  foyerPortalGroup.name = 'Hall2FoyerPortal';
  foyerPortalGroup.rotation.y = -Math.PI / 2;
  foyerPortalGroup.position.set(halfL + 0.14, 0, rMidZ);
  wallPosX.add(foyerPortalGroup);

  {
    const outerFrameT = 0.055;
    const leafW = (rW - outerFrameT * 2 - 0.012) / 2;
    const leafH = rH - outerFrameT;
    const outerStileW = 0.052;
    const innerStileW = 0.042;
    const topRailH = 0.075;
    const kickRailH = 0.14;
    const glassW = leafW - outerStileW - innerStileW + 0.01;
    const glassH = leafH - topRailH - kickRailH + 0.01;
    const glassCenterY = kickRailH + (leafH - topRailH - kickRailH) / 2;

    for (const side of [-1, 1]) {
      const lx = side * (leafW / 2 + 0.004) + (side * (innerStileW - outerStileW)) / 2;
      const maskQuad = new THREE.Mesh(
        new THREE.PlaneGeometry(glassW, glassH),
        mat.foyerPortalMask
      );
      maskQuad.position.set(lx, glassCenterY, 0.005);
      maskQuad.renderOrder = 1;
      maskQuad.castShadow = false;
      maskQuad.receiveShadow = false;
      foyerPortalGroup.add(maskQuad);
    }
  }

  // Virtual lit foyer room (no exterior shell or foundation) rendered only where stencil == 1
  const foyerInteriorGroup = new THREE.Group();
  foyerInteriorGroup.name = 'Hall2FoyerPortalInterior';
  wallPosX.add(foyerInteriorGroup);

  const fDepth = 2.45;
  const fWidth = 3.2;
  const fHeight = 3.2;
  const fStartX = halfL + 0.15;
  const fEndX = fStartX + fDepth;
  const fMidX = fStartX + fDepth / 2;

  const addFoyerMesh = (mesh) => {
    mesh.renderOrder = 2;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    foyerInteriorGroup.add(mesh);
    return mesh;
  };

  const foyerFloor = new THREE.Mesh(new THREE.PlaneGeometry(fDepth, fWidth), mat.foyerFloor);
  foyerFloor.rotation.x = -Math.PI / 2;
  foyerFloor.position.set(fMidX, 0.005, rMidZ);
  addFoyerMesh(foyerFloor);

  const foyerCeil = new THREE.Mesh(new THREE.PlaneGeometry(fDepth, fWidth), mat.foyerCeil);
  foyerCeil.rotation.x = Math.PI / 2;
  foyerCeil.position.set(fMidX, fHeight, rMidZ);
  addFoyerMesh(foyerCeil);

  const foyerBack = new THREE.Mesh(new THREE.PlaneGeometry(fWidth, fHeight), mat.foyerWall);
  foyerBack.rotation.y = -Math.PI / 2;
  foyerBack.position.set(fEndX, fHeight / 2, rMidZ);
  addFoyerMesh(foyerBack);

  for (const side of [-1, 1]) {
    const fSide = new THREE.Mesh(new THREE.PlaneGeometry(fDepth, fHeight), mat.foyerWall);
    fSide.rotation.y = side < 0 ? 0 : Math.PI;
    fSide.position.set(fMidX, fHeight / 2, rMidZ + side * (fWidth / 2));
    addFoyerMesh(fSide);
  }

  // Subtle 3D architectural cues inside the foyer for convincing depth & parallax
  const ledPanelW = 1.1;
  const ledPanelD = 0.45;
  const ledFrame = new THREE.Mesh(
    new THREE.BoxGeometry(ledPanelD + 0.08, 0.018, ledPanelW + 0.08),
    mat.foyerTrim
  );
  ledFrame.position.set(fMidX + 0.1, fHeight - 0.01, rMidZ);
  addFoyerMesh(ledFrame);

  const ledPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(ledPanelD, ledPanelW),
    mat.foyerLightPanel
  );
  ledPanel.rotation.x = Math.PI / 2;
  ledPanel.position.set(fMidX + 0.1, fHeight - 0.02, rMidZ);
  addFoyerMesh(ledPanel);

  // Baseboard trim along back & side walls
  const baseH = 0.09;
  const backBase = new THREE.Mesh(new THREE.BoxGeometry(0.02, baseH, fWidth), mat.foyerTrim);
  backBase.position.set(fEndX - 0.01, baseH / 2 + 0.005, rMidZ);
  addFoyerMesh(backBase);

  for (const side of [-1, 1]) {
    const sideBase = new THREE.Mesh(new THREE.BoxGeometry(fDepth, baseH, 0.02), mat.foyerTrim);
    sideBase.position.set(fMidX, baseH / 2 + 0.005, rMidZ + side * (fWidth / 2 - 0.01));
    addFoyerMesh(sideBase);
  }

  // Framed architectural wall niche / doorway trim accent on far back wall
  const nicheW = 1.12;
  const nicheH = 2.24;
  const nicheX = fEndX - 0.016;
  const nicheTop = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.055, nicheW + 0.11), mat.foyerTrim);
  nicheTop.position.set(nicheX, nicheH, rMidZ);
  addFoyerMesh(nicheTop);
  for (const side of [-1, 1]) {
    const nicheJamb = new THREE.Mesh(new THREE.BoxGeometry(0.026, nicheH, 0.055), mat.foyerTrim);
    nicheJamb.position.set(nicheX, nicheH / 2, rMidZ + side * (nicheW / 2 + 0.0275));
    addFoyerMesh(nicheJamb);
  }

  return {
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
    ceilingAttachments,
    rightDynamicWindows,
    leftDynamicWindows,
    foyerPortalGroup,
    foyerInteriorGroup,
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

  // Stage side edge closes seamlessly behind wallPosZ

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

  function addDownlight(x, ceilY, z, lensMat) {
    const trim = new THREE.Mesh(trimGeo, mat.downlightTrim);
    trim.position.set(x, ceilY - 0.009, z);
    ceilGroup.add(trim);

    const baffle = new THREE.Mesh(baffleGeo, mat.darkMetal);
    baffle.position.set(x, ceilY - 0.012, z);
    ceilGroup.add(baffle);

    const lens = new THREE.Mesh(lensGeo, lensMat);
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
      addDownlight(x, AH, z, mat.houseAudLens);
      audDownlights.push({ x, y: AH - 0.04, z });
    }
  }

  // Stage / Backstage flush recessed LED downlights (2 x 3 = 6 fixtures matching auditorium columns, straddling backTrussX = -6.10)
  const bsRowsX = [-7.85, -4.65];
  const bsColsZ = [-2.85, 0, 2.85];
  const bsDownlights = [];
  for (const x of bsRowsX) {
    for (const z of bsColsZ) {
      addDownlight(x, BH, z, mat.houseStageLens);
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

function buildPar64LongNoseFixture(mat, lensMat) {
  const headPivot = new THREE.Group();

  // Rear closed matte-black cylindrical barrel (ends at z = +0.130 so the front hood stays open)
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.255, 18),
    mat.darkMetal
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0, 0.0025);
  barrel.castShadow = true;
  headPivot.add(barrel);

  // Open-ended front long-nose snoot hood (extends z = 0.128 -> 0.200 with zero end cap blocking the lens)
  const snoot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.082, 0.072, 18, 1, true),
    mat.darkMetalDouble
  );
  snoot.rotation.x = Math.PI / 2;
  snoot.position.set(0, 0, 0.164);
  snoot.castShadow = true;
  headPivot.add(snoot);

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
  rim.position.set(0, 0, 0.198);
  headPivot.add(rim);

  // Glowing convex warm tungsten 3200K PAR 64 lens dome clearly visible inside the open snoot
  const lens = new THREE.Mesh(
    new THREE.SphereGeometry(0.074, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
    lensMat
  );
  lens.rotation.x = Math.PI / 2;
  lens.scale.set(1, 1, 0.34);
  lens.position.set(0, 0, 0.156);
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

function buildFreeColorLedParFixture(mat, faceMat) {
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

function buildHall2TrussesAndLights(parent, mat, par64LensMats, freeColorFaceMats) {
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
  const frontParTips = [];
  const frontChordX = frontTrussX - frontTruss.halfBox;
  const frontChordY = frontTrussY - frontTruss.halfBox;

  frontParZs.forEach((zPos, i) => {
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
    const aimDir = toTarget.clone().normalize();
    frontParTips.push(pivotWorldPos.clone().addScaledVector(aimDir, 0.25));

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

    const headPivot = buildPar64LongNoseFixture(mat, par64LensMats[i]);
    headPivot.position.set(0, pivotYOffset, 0);
    headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
    swivel.add(headPivot);
  });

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

  // 6 Budget Static Free Color RGBW LED PARs clamped to lower +X chord aiming forward/down onto stage
  const backParZs = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
  const backParTips = [];
  const backChordX = backTrussX + backTruss.halfBox;
  const backChordY = backTrussY - backTruss.halfBox;

  backParZs.forEach((zPos, i) => {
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
    const aimDir = toTarget.clone().normalize();
    backParTips.push(pivotWorldPos.clone().addScaledVector(aimDir, 0.14));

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

    const headPivot = buildFreeColorLedParFixture(mat, freeColorFaceMats[i]);
    headPivot.position.set(0, pivotYOffset, 0);
    headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
    swivel.add(headPivot);
  });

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

  return {
    frontTrussX,
    frontTrussY,
    backTrussX,
    backTrussY,
    frontParZs,
    backParZs,
    frontParTips,
    backParTips,
  };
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

export const HOUSE_COLOR_PRESETS = [
  { id: 'warm', label: 'Тёплый', r: 1.0, g: 0.945, b: 0.863 },
  { id: 'neutral', label: 'Белый', r: 1.0, g: 1.0, b: 1.0 },
  { id: 'amber', label: 'Янтарь', r: 1.0, g: 0.667, b: 0.267 },
  { id: 'blue', label: 'Синий', r: 0.231, g: 0.486, b: 1.0 },
  { id: 'purple', label: 'Пурпур', r: 0.659, g: 0.298, b: 1.0 },
  { id: 'teal', label: 'Бирюза', r: 0.18, g: 0.902, b: 0.773 },
];

export const FRONT_PRESETS = [
  { id: 'off', label: 'Выкл', values: [0, 0, 0, 0] },
  { id: 'dim', label: '50%', values: [0.5, 0.5, 0.5, 0.5] },
  { id: 'center', label: 'Центр', values: [0.45, 1.0, 1.0, 0.45] },
  { id: 'full', label: '100%', values: [1.0, 1.0, 1.0, 1.0] },
];

export const BACK_PRESETS = [
  {
    id: 'off',
    label: 'Выкл',
    leds: Array.from({ length: 6 }, () => ({ dimmer: 0, r: 0, g: 0, b: 0, w: 1 })),
  },
  {
    id: 'white',
    label: 'Белый',
    leds: Array.from({ length: 6 }, () => ({ dimmer: 1, r: 0, g: 0, b: 0, w: 1 })),
  },
  {
    id: 'worship',
    label: 'Поклонение',
    leds: [
      { dimmer: 1.0, r: 0.1, g: 0.25, b: 1.0, w: 0.04 },
      { dimmer: 1.0, r: 0.58, g: 0.14, b: 1.0, w: 0.04 },
      { dimmer: 1.0, r: 0.08, g: 0.32, b: 1.0, w: 0.05 },
      { dimmer: 1.0, r: 0.08, g: 0.32, b: 1.0, w: 0.05 },
      { dimmer: 1.0, r: 0.58, g: 0.14, b: 1.0, w: 0.04 },
      { dimmer: 1.0, r: 0.1, g: 0.25, b: 1.0, w: 0.04 },
    ],
  },
  {
    id: 'sunset',
    label: 'Закат',
    leds: [
      { dimmer: 1.0, r: 0.95, g: 0.18, b: 0.12, w: 0.04 },
      { dimmer: 1.0, r: 1.0, g: 0.42, b: 0.06, w: 0.08 },
      { dimmer: 1.0, r: 1.0, g: 0.68, b: 0.14, w: 0.12 },
      { dimmer: 1.0, r: 1.0, g: 0.68, b: 0.14, w: 0.12 },
      { dimmer: 1.0, r: 1.0, g: 0.36, b: 0.14, w: 0.06 },
      { dimmer: 1.0, r: 0.86, g: 0.12, b: 0.28, w: 0.04 },
    ],
  },
];

export const BACK_CHASES = [
  { id: 'chase_wave', label: 'Волна' },
  { id: 'chase_runner', label: 'Бегущий' },
  { id: 'chase_spectrum', label: 'Радуга' },
  { id: 'chase_pulse', label: 'Пульс' },
];

const _tmpRgbColor = new THREE.Color();

function applyRgbwToColor(targetColor, r, g, b, w) {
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

function buildHall2LightingRig(root, ceilingMeta, rigMeta, ledMeta) {
  const hemiLight = new THREE.HemisphereLight(0xf4f6f8, 0xc4c0b8, 0.34);
  root.add(hemiLight);

  // Single parallel outdoor sun/moon key aligned with HDRI exterior shining through -Z windows & courtyard glass door
  const outdoorSun = new THREE.DirectionalLight(0xfff4e0, 2.1);
  outdoorSun.position.set(5.0, 14.5, -19.5);
  outdoorSun.target.position.set(0, 1.0, 0);
  outdoorSun.castShadow = true;
  outdoorSun.shadow.mapSize.set(2048, 2048);
  outdoorSun.shadow.camera.near = 2;
  outdoorSun.shadow.camera.far = 52;
  outdoorSun.shadow.camera.left = -16;
  outdoorSun.shadow.camera.right = 16;
  outdoorSun.shadow.camera.top = 16;
  outdoorSun.shadow.camera.bottom = -16;
  outdoorSun.shadow.bias = -0.0006;
  outdoorSun.shadow.normalBias = 0.025;
  root.add(outdoorSun);
  root.add(outdoorSun.target);

  // Exterior-only cutaway fill dynamically oriented to whichever open corner/wall the camera looks from
  const cutawayFill = new THREE.DirectionalLight(0xfff6ea, 0.55);
  cutawayFill.position.set(16.0, 15.0, 16.0);
  cutawayFill.castShadow = false;
  root.add(cutawayFill);

  // 9 real downward smart RGB SpotLights for auditorium (3 x 3) + 6 for stage/backstage (2 x 3)
  const houseAudLights = [];
  for (const dl of ceilingMeta.audDownlights) {
    const spot = new THREE.SpotLight(0xfff1dc, 18, 11.5, Math.PI / 2.65, 0.78, 1.55);
    spot.position.set(dl.x, dl.y, dl.z);
    spot.target.position.set(dl.x, 0, dl.z);
    spot.castShadow = false;
    spot.userData.baseIntensity = 18;
    root.add(spot);
    root.add(spot.target);
    houseAudLights.push(spot);
  }
  const houseStageLights = [];
  for (const dl of ceilingMeta.bsDownlights) {
    const spot = new THREE.SpotLight(0xfff1dc, 20, 12.5, Math.PI / 2.65, 0.78, 1.55);
    spot.position.set(dl.x, dl.y, dl.z);
    spot.target.position.set(dl.x, HALL2.stageHeight, dl.z);
    spot.castShadow = false;
    spot.userData.baseIntensity = 20;
    root.add(spot);
    root.add(spot.target);
    houseStageLights.push(spot);
  }

  // 4 individually addressable front-fill PAR 64 warm tungsten SpotLights positioned right at each nose tip
  const frontParLights = [];
  rigMeta.frontParZs.forEach((lz, i) => {
    const tip = rigMeta.frontParTips?.[i];
    const spot = new THREE.SpotLight(0xffe4bc, 54, 15.5, Math.PI / 7.5, 0.56, 1.42);
    if (tip) spot.position.copy(tip);
    else spot.position.set(2.02, 4.2, lz);
    spot.target.position.set(-2.15, 1.35, lz * 0.78);
    spot.castShadow = true;
    spot.shadow.mapSize.set(512, 512);
    spot.shadow.camera.near = 0.35;
    spot.shadow.bias = -0.0006;
    spot.shadow.normalBias = 0.025;
    spot.userData.baseIntensity = 54;
    root.add(spot);
    root.add(spot.target);
    frontParLights.push(spot);
  });

  // 6 individually addressable Free Color RGBW LED PAR SpotLights positioned right at each fixture face
  const backLedLights = [];
  rigMeta.backParZs.forEach((lz, i) => {
    const tip = rigMeta.backParTips?.[i];
    const spot = new THREE.SpotLight(0xfffef8, 34, 8.6, Math.PI / 5.4, 0.78, 1.5);
    if (tip) spot.position.copy(tip);
    else spot.position.set(rigMeta.backTrussX + 0.25, rigMeta.backTrussY - 0.3, lz);
    spot.target.position.set(-3.6, 1.05, lz * 0.62);
    spot.castShadow = i === 1 || i === 4;
    if (spot.castShadow) {
      spot.shadow.mapSize.set(512, 512);
      spot.shadow.camera.near = 0.4;
      spot.shadow.camera.far = 10.0;
      spot.shadow.bias = -0.0005;
      spot.shadow.normalBias = 0.025;
    }
    spot.userData.baseIntensity = 34;
    root.add(spot);
    root.add(spot.target);
    backLedLights.push(spot);
  });

  // Subtle neutral spill light emitted by the 16:9 LED video wall onto the walnut stage when powered ON
  const ledScreenLight = new THREE.PointLight(0xd0d8e4, 7.5, 8.5, 1.65);
  ledScreenLight.position.set(ledMeta.screenX + 1.85, ledMeta.screenCenterY - 0.65, 0);
  ledScreenLight.visible = false;
  root.add(ledScreenLight);

  return {
    hemiLight,
    outdoorSun,
    cutawayFill,
    houseAudLights,
    houseStageLights,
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
  hasHdri: true,
  hasDmxConsole: true,
  frontPresets: FRONT_PRESETS,
  backPresets: BACK_PRESETS,
  backChases: BACK_CHASES,
  houseColorPresets: HOUSE_COLOR_PRESETS,
  fogDensity: 0,
  cameraBounds: {
    xMin: -9.15,
    xMax: 9.15,
    zMin: -4.1,
    zMax: 4.1,
    yMin: 0.65,
    yMaxAud: 4.9,
    yMaxBs: 6.3,
    prosceniumX: -3.1,
  },
  controls: {
    minDistance: 0.8,
    maxDistance: 52,
  },
  defaultPreset: 'hero',
  cameraPresets: {
    hero: {
      label: 'Камера 1',
      orbit: true,
      pos: new THREE.Vector3(22.0, 5.1, 21.5),
      target: new THREE.Vector3(0.8, 2.35, -0.35),
      fov: 34,
    },
    section: {
      label: 'Камера 2',
      orbit: true,
      pos: new THREE.Vector3(3.4, 3.1, 43.5),
      target: new THREE.Vector3(3.4, 3.1, 0.0),
      fov: 28,
    },
    cam1: {
      label: 'Камера 3',
      pos: new THREE.Vector3(7.8, 2.05, 0.0),
      target: new THREE.Vector3(-5.5, 2.45, 0.0),
      fov: 45,
    },
    cam2: {
      label: 'Камера 4',
      pos: new THREE.Vector3(3.4, 2.05, 0.0),
      target: new THREE.Vector3(-5.6, 2.45, 0.0),
      fov: 42,
    },
    cam3: {
      label: 'Камера 5',
      pos: new THREE.Vector3(4.6, 2.1, 3.35),
      target: new THREE.Vector3(-4.5, 2.3, -0.45),
      fov: 44,
    },
    cam4: {
      label: 'Камера 6',
      pos: new THREE.Vector3(4.6, 2.1, -3.35),
      target: new THREE.Vector3(-4.5, 2.3, 0.45),
      fov: 44,
    },
    cam5: {
      label: 'Камера 7',
      pos: new THREE.Vector3(2.05, 4.3, 0.0),
      target: new THREE.Vector3(-5.6, 1.75, 0.0),
      fov: 50,
    },
    cam6: {
      label: 'Камера 8',
      pos: new THREE.Vector3(-5.78, 4.34, 0.0),
      target: new THREE.Vector3(-0.85, 1.05, 0.0),
      fov: 58,
    },
  },
  animationShots: [
    {
      id: 'crane_left',
      cameraKey: 'cam3',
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
      cameraKey: 'cam5',
      label: 'Передняя ферма',
      duration: 4.5,
      type: 'static',
      fromPos: [2.05, 4.3, 0.0],
      toPos: [2.05, 4.3, 0.0],
      fromTarget: [-5.6, 1.75, 0.0],
      toTarget: [-5.6, 1.75, 0.0],
      fromFov: 50,
      toFov: 50,
    },
    {
      id: 'dolly_rear',
      cameraKey: 'cam1',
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
      cameraKey: 'cam6',
      label: 'Задняя ферма',
      duration: 4.5,
      type: 'static',
      fromPos: [-5.78, 4.34, 0.0],
      toPos: [-5.78, 4.34, 0.0],
      fromTarget: [-0.85, 1.05, 0.0],
      toTarget: [-0.85, 1.05, 0.0],
      fromFov: 58,
      toFov: 58,
    },
    {
      id: 'crane_right',
      cameraKey: 'cam4',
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
      par64LensMats,
      freeColorFaceMats,
      wallNegX,
      wallPosX,
      wallNegZ,
      wallPosZ,
      roofGroup,
      blinds,
      ledMeta,
    } = built;

    let cachedParMult = 1.2;
    let cachedBackLedMult = 1.45;
    let lastCutawayState = {
      inside: false,
      posX: true,
      negX: true,
      posZ: true,
      negZ: true,
      roof: true,
      enabled: true,
    };

    const cutawayDims = {
      halfL: HALL2.length / 2,
      halfW: HALL2.width / 2,
      wallThick: HALL2.wallThick,
      audHeight: HALL2.auditoriumHeight,
      bsHeight: HALL2.backstageHeight,
      prosceniumX: HALL2.prosceniumFrontX,
      centerY: 2.5,
    };

    function applyFrontPar(i, dimmer, parMult) {
      const spot = lights.frontParLights[i];
      const lensMat = par64LensMats[i];
      const lvl = Math.max(0, Math.min(1, dimmer));
      const active = lvl > 0.002;
      if (spot) {
        spot.visible = active;
        spot.intensity = active ? spot.userData.baseIntensity * parMult * lvl : 0;
      }
      if (lensMat) {
        if (active) {
          lensMat.color.setHex(0xfff4dd);
          lensMat.emissive.setHex(0xffd28c);
          lensMat.emissiveIntensity = 0.65 + 3.2 * lvl;
          lensMat.envMapIntensity = 1.0;
        } else {
          lensMat.color.setHex(0x28282b);
          lensMat.emissive.setHex(0x000000);
          lensMat.emissiveIntensity = 0.0;
          lensMat.envMapIntensity = 0.1;
        }
      }
    }

    function applyBackLed(i, ch, backLedMult) {
      const spot = lights.backLedLights[i];
      const faceMat = freeColorFaceMats[i];
      const dim = Math.max(0, Math.min(1, ch?.dimmer ?? 0));
      const energy = applyRgbwToColor(_tmpRgbColor, ch?.r ?? 0, ch?.g ?? 0, ch?.b ?? 0, ch?.w ?? 0);
      const active = dim > 0.002 && energy > 0.002;
      if (spot) {
        spot.visible = active;
        if (active) {
          spot.color.copy(_tmpRgbColor);
          spot.intensity = spot.userData.baseIntensity * backLedMult * dim * energy;
        } else {
          spot.intensity = 0;
        }
      }
      if (faceMat) {
        if (active) {
          faceMat.color.setHex(0xffffff);
          faceMat.emissive.copy(_tmpRgbColor);
          faceMat.emissiveIntensity = (0.45 + 1.85 * dim) * Math.max(0.7, backLedMult * 0.85);
        } else {
          faceMat.color.setHex(0x383c42);
          faceMat.emissive.setHex(0x000000);
          faceMat.emissiveIntensity = 0.0;
        }
      }
    }

    function applyHouseGroup(spotList, lensMat, ch, houseMult) {
      const dim = Math.max(0, Math.min(1, ch?.dimmer ?? 0));
      const r = Math.max(0, Math.min(1, ch?.r ?? 1.0));
      const g = Math.max(0, Math.min(1, ch?.g ?? 0.945));
      const b = Math.max(0, Math.min(1, ch?.b ?? 0.863));
      _tmpRgbColor.setRGB(r, g, b, THREE.SRGBColorSpace);
      const active = dim > 0.002 && r + g + b > 0.003;

      spotList.forEach((spot) => {
        spot.visible = active;
        if (active) {
          spot.color.copy(_tmpRgbColor);
          spot.intensity = spot.userData.baseIntensity * houseMult * dim;
        } else {
          spot.intensity = 0;
        }
      });

      if (lensMat) {
        if (active) {
          lensMat.color.setHex(0xfffaf0);
          lensMat.emissive.copy(_tmpRgbColor);
          lensMat.emissiveIntensity = 0.35 + 2.25 * dim;
        } else {
          lensMat.color.setHex(0x55585c);
          lensMat.emissive.setHex(0x000000);
          lensMat.emissiveIntensity = 0.0;
        }
      }
    }

    return {
      root,
      lights,
      materials,
      ledMeta,
      applyState({
        timeOfDay = null,
        blindsClosed = null,
        envMode = 'day_open',
        screenEnabled = false,
        screenHasVideo = false,
        dmxState = null,
      }) {
        const isNight = timeOfDay
          ? timeOfDay === 'night'
          : envMode === 'night' || envMode === 'night_blackout';
        const isBlindsClosed =
          typeof blindsClosed === 'boolean'
            ? blindsClosed
            : envMode === 'day_blackout' || envMode === 'night_blackout';

        const frontPars = dmxState?.frontPars || [0, 0, 0, 0];
        const backLeds = dmxState?.backLeds || BACK_PRESETS[0].leds;
        const defaultHouseCh = { dimmer: 0.0, r: 1.0, g: 0.945, b: 0.863 };
        const rawHouse = dmxState?.house;
        const houseAud = rawHouse?.aud
          ? rawHouse.aud
          : typeof rawHouse?.dimmer === 'number'
            ? rawHouse
            : defaultHouseCh;
        const houseStage = rawHouse?.stage
          ? rawHouse.stage
          : typeof rawHouse?.dimmer === 'number'
            ? rawHouse
            : defaultHouseCh;

        // Compute continuous independent energy levels from all lighting blocks
        const frontEnergy =
          frontPars.reduce((acc, v) => acc + Math.max(0, Math.min(1, v ?? 0)), 0) / 4;
        const backEnergy = dmxState?.activeChase
          ? 0.85
          : backLeds.reduce((acc, ch) => {
              const peak = Math.max(
                (ch?.r ?? 0) + (ch?.w ?? 0),
                (ch?.g ?? 0) + (ch?.w ?? 0),
                (ch?.b ?? 0) + (ch?.w ?? 0)
              );
              return acc + Math.max(0, Math.min(1, ch?.dimmer ?? 0)) * Math.min(1, peak);
            }, 0) / 6;
        const stageEnergy = Math.max(frontEnergy, backEnergy);
        const effHouseEnergy = (ch) => {
          const sumRgb =
            Math.max(0, Math.min(1, ch?.r ?? 1.0)) +
            Math.max(0, Math.min(1, ch?.g ?? 0.945)) +
            Math.max(0, Math.min(1, ch?.b ?? 0.863));
          return sumRgb > 0.003 ? Math.max(0, Math.min(1, ch?.dimmer ?? 0)) : 0;
        };
        const houseAudEnergy = effHouseEnergy(houseAud);
        const houseStageEnergy = effHouseEnergy(houseStage);
        const houseEnergy = houseAudEnergy * 0.65 + houseStageEnergy * 0.35;
        const totalEnergy = Math.min(1, stageEnergy * 0.65 + houseEnergy * 0.75);

        // Smooth ambient exposure / fill blending across all 4 (day/night × blinds) states
        let exposure = 0.96 + houseEnergy * 0.05;
        let envIntensity;
        let backgroundIntensity;
        let hemi;
        let cutawayBase;

        if (!isNight && !isBlindsClosed) {
          // Day + Open
          envIntensity = 0.24 + houseEnergy * 0.16;
          backgroundIntensity = 0.94 + houseEnergy * 0.1;
          lights.hemiLight.color.setHex(0xf4f6f8);
          lights.hemiLight.groundColor.setHex(0xc8c4bc);
          hemi = 0.34 + houseEnergy * 0.22;
          cutawayBase = 0.44 + houseEnergy * 0.2;
        } else if (!isNight && isBlindsClosed) {
          // Day + Blinds Closed
          envIntensity = 0.06 + houseEnergy * 0.11;
          backgroundIntensity = 0.42;
          lights.hemiLight.color.setHex(0xdde4ec);
          lights.hemiLight.groundColor.setHex(0x625f5a);
          hemi = 0.1 + houseEnergy * 0.18;
          cutawayBase = 0.2 + houseEnergy * 0.24;
        } else if (isNight && !isBlindsClosed) {
          // Night + Open
          envIntensity = 0.07 + houseEnergy * 0.11;
          backgroundIntensity = 0.8;
          lights.hemiLight.color.setHex(0x8aa2c4);
          lights.hemiLight.groundColor.setHex(0x4a505c);
          hemi = 0.1 + houseEnergy * 0.18;
          cutawayBase = 0.22 + houseEnergy * 0.22;
        } else {
          // Night + Blinds Closed
          envIntensity = 0.045 + houseEnergy * 0.11;
          backgroundIntensity = 0.72;
          lights.hemiLight.color.setHex(0x788da8);
          lights.hemiLight.groundColor.setHex(0x3e434d);
          hemi = 0.065 + houseEnergy * 0.18;
          cutawayBase = 0.18 + houseEnergy * 0.22;
        }

        const parMult = 1.38 - houseEnergy * 0.42;
        const backLedMult = 1.65 - houseEnergy * 0.48;
        const houseMult = 1.25 - stageEnergy * 0.22;

        cachedParMult = parMult;
        cachedBackLedMult = backLedMult;

        lights.hemiLight.intensity = hemi;
        lights.cutawayFill.intensity = cutawayBase + (1 - totalEnergy) * 0.06;

        // Outdoor HDRI-aligned sun / moonlight casting through -Z windows & tall courtyard glass door
        if (isBlindsClosed) {
          lights.outdoorSun.visible = false;
          lights.outdoorSun.intensity = 0;
        } else if (isNight) {
          lights.outdoorSun.visible = true;
          lights.outdoorSun.color.setHex(0x7ca4dc);
          lights.outdoorSun.intensity = 0.2;
        } else {
          lights.outdoorSun.visible = true;
          lights.outdoorSun.color.setHex(0xfff4e0);
          lights.outdoorSun.intensity = 1.85 + houseEnergy * 0.35;
        }

        // Dynamic blackout roller blinds (all 14 windows + tall courtyard glass door)
        for (const blind of blinds) {
          blind.fabricMesh.visible = isBlindsClosed;
          blind.bottomBar.position.y = isBlindsClosed ? blind.closedBarY : blind.openBarY;
          blind.bottomBar.updateMatrix();
        }

        // Stencil-portal foyer interior gently tints for night / closed-blinds / day
        if (isNight) {
          materials.foyerWall.color.setHex(0x8892a4);
          materials.foyerFloor.color.setHex(0x7c8492);
          materials.foyerCeil.color.setHex(0x96a0b0);
          materials.foyerTrim.color.setHex(0x5d6470);
          materials.foyerLightPanel.color.setHex(0xc8baa0);
        } else if (isBlindsClosed) {
          materials.foyerWall.color.setHex(0xe2e3de);
          materials.foyerFloor.color.setHex(0xdcdbd4);
          materials.foyerCeil.color.setHex(0xe6e6e0);
          materials.foyerTrim.color.setHex(0x88847c);
          materials.foyerLightPanel.color.setHex(0xf5ecdc);
        } else {
          materials.foyerWall.color.setHex(0xffffff);
          materials.foyerFloor.color.setHex(0xffffff);
          materials.foyerCeil.color.setHex(0xffffff);
          materials.foyerTrim.color.setHex(0x928d84);
          materials.foyerLightPanel.color.setHex(0xfff9ee);
        }

        // Apply independent house light groups (auditorium & stage)
        applyHouseGroup(lights.houseAudLights, materials.houseAudLens, houseAud, houseMult);
        applyHouseGroup(lights.houseStageLights, materials.houseStageLens, houseStage, houseMult);

        for (let i = 0; i < 4; i++) {
          applyFrontPar(i, frontPars[i] ?? 0, parMult);
        }

        if (!dmxState?.activeChase) {
          for (let i = 0; i < 6; i++) {
            applyBackLed(i, backLeds[i] || BACK_PRESETS[0].leds[i], backLedMult);
          }
        }

        // 16:9 LED screen state: off / standby / alpha=0 hole-punch for CSS3D YouTube iframe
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

        return {
          exposure,
          envIntensity,
          backgroundIntensity,
          hdriKey: isNight ? 'night' : 'day',
          hdriRotationY: isNight ? 0.35 : -0.65,
        };
      },
      // Backlight chase ONLY updates the 6 Free Color fixtures so Front-Fill & House stay 100% independent!
      applyChase(chaseId, timeSec) {
        const backMult = cachedBackLedMult;

        if (chaseId === 'chase_wave') {
          for (let i = 0; i < 6; i++) {
            const phase = timeSec * 2.1 - i * 0.65;
            const wave = 0.5 + 0.5 * Math.sin(phase);
            applyBackLed(
              i,
              {
                dimmer: 0.35 + 0.65 * wave,
                r: 0.08 + 0.52 * wave,
                g: 0.25 + 0.22 * (1 - wave),
                b: 1.0,
                w: 0.05 + 0.12 * wave,
              },
              backMult
            );
          }
        } else if (chaseId === 'chase_runner') {
          const head = ((timeSec * 2.8) % 6 + 6) % 6;
          for (let i = 0; i < 6; i++) {
            const d = Math.min(Math.abs(i - head), 6 - Math.abs(i - head));
            const pulse = Math.max(0.08, 1 - d * 0.65);
            applyBackLed(
              i,
              {
                dimmer: pulse,
                r: 1.0,
                g: 0.48 * pulse + 0.12,
                b: 0.08,
                w: 0.45 * pulse * pulse,
              },
              backMult
            );
          }
        } else if (chaseId === 'chase_spectrum') {
          for (let i = 0; i < 6; i++) {
            const hue = ((timeSec * 0.18 + i / 6) % 1 + 1) % 1;
            _tmpRgbColor.setHSL(hue, 0.92, 0.52);
            applyBackLed(
              i,
              {
                dimmer: 1.0,
                r: _tmpRgbColor.r,
                g: _tmpRgbColor.g,
                b: _tmpRgbColor.b,
                w: 0.04,
              },
              backMult
            );
          }
        } else if (chaseId === 'chase_pulse') {
          const breath = 0.5 + 0.5 * Math.sin(timeSec * 2.2);
          const odd = 0.5 + 0.5 * Math.sin(timeSec * 2.2 + Math.PI);
          for (let i = 0; i < 6; i++) {
            const p = i % 2 === 0 ? breath : odd;
            applyBackLed(
              i,
              {
                dimmer: 0.35 + 0.65 * p,
                r: 0.92 * p + 0.08,
                g: 0.25 * (1 - p),
                b: 0.95 * (1 - p) + 0.18,
                w: 0.18 * p,
              },
              backMult
            );
          }
        }
      },
      updateVisibility(camPos) {
        const vis = computeCutawayVisibility(camPos, cutawayDims, true);
        const changed =
          vis.negZ !== wallNegZ.visible ||
          vis.posZ !== wallPosZ.visible ||
          vis.posX !== wallPosX.visible ||
          vis.negX !== wallNegX.visible ||
          vis.roof !== roofGroup.visible;

        wallNegX.visible = vis.negX;
        wallPosX.visible = vis.posX;
        wallNegZ.visible = vis.negZ;
        wallPosZ.visible = vis.posZ;
        roofGroup.visible = vis.roof;

        if (lights.cutawayFill) {
          lights.cutawayFill.visible = !vis.inside;
          if (!vis.inside) {
            lights.cutawayFill.position.set(vis.nx * 16, 15, vis.nz * 16);
          }
        }

        lastCutawayState = {
          inside: vis.inside,
          posX: vis.posX,
          negX: vis.negX,
          posZ: vis.posZ,
          negZ: vis.negZ,
          roof: vis.roof,
          enabled: true,
        };
        return changed;
      },
      getCutawayState() {
        return { ...lastCutawayState };
      },
      dispose() {
        disposeObject3D(root);
      },
    };
  },
};


