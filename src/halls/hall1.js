import * as THREE from 'three';
import { disposeObject3D, optimizeStaticMeshes } from '../utils/optimize.js';
import {
  createBirchPlywoodTextures,
  createCarpetTextures,
  createDarkWallTexture,
  createPewWoodTextures,
  createSoftboxHoodTexture,
  createSpeakerGrilleTexture,
  createStudioFloorTexture,
} from '../textures.js';

/**
 * Hall interior dimensions (meters)
 * X-axis: -5.4 (stage back wall) -> +5.4 (front-right cutaway end)
 * Z-axis: -3.25 (solid far long wall) -> +3.25 (open front-left cutaway side)
 * Y-axis: 0 (floor) -> 3.60 (flat ceiling), with 45-deg roof bevel along Z = -3.25
 */
export const HALL = {
  length: 10.8,
  width: 6.5,
  height: 3.6,
  eaveHeight: 2.26,
  bevelStartZ: -1.72,
  wallThick: 0.16,
  plinthHeight: 0.24,
  plinthOverhang: 0.22,
};

export function buildWorshipHallScene(scene) {
  const root = new THREE.Group();
  root.name = 'WorshipHallDiorama';
  scene.add(root);

  // Generate procedural textures
  const pewWoodTex = createPewWoodTextures();
  const birchTex = createBirchPlywoodTextures();
  const carpetTex = createCarpetTextures();
  const darkWallTex = createDarkWallTexture();
  const grilleTex = createSpeakerGrilleTexture();
  const studioFloorTex = createStudioFloorTexture();
  const softboxHoodTex = createSoftboxHoodTexture();

  // Shared PBR Materials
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
    interiorWall: new THREE.MeshStandardMaterial({
      map: darkWallTex,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.02,
    }),
    ceilingDark: new THREE.MeshStandardMaterial({
      map: darkWallTex,
      color: 0xc8cdc6,
      roughness: 0.95,
      metalness: 0.02,
    }),
    carpet: new THREE.MeshStandardMaterial({
      map: carpetTex.map,
      bumpMap: carpetTex.bumpMap,
      bumpScale: 0.014,
      color: 0xb7cfc0,
      roughness: 0.93,
      metalness: 0.0,
    }),
    stageCarpet: new THREE.MeshStandardMaterial({
      map: carpetTex.map,
      bumpMap: carpetTex.bumpMap,
      bumpScale: 0.012,
      color: 0xc8ded0,
      roughness: 0.9,
      metalness: 0.0,
    }),
    stepTrim: new THREE.MeshStandardMaterial({
      color: 0x141716,
      roughness: 0.65,
      metalness: 0.12,
    }),
    curtain: new THREE.MeshStandardMaterial({
      color: 0x0d0f0e,
      roughness: 0.96,
      metalness: 0.0,
    }),
    pewWood: new THREE.MeshStandardMaterial({
      map: pewWoodTex.map,
      roughnessMap: pewWoodTex.roughnessMap,
      color: 0xffd7b8,
      roughness: 0.3,
      metalness: 0.06,
    }),
    pewSeat: new THREE.MeshStandardMaterial({
      color: 0x202422,
      roughness: 0.86,
      metalness: 0.02,
    }),
    pewMetal: new THREE.MeshStandardMaterial({
      color: 0x141617,
      roughness: 0.45,
      metalness: 0.65,
    }),
    aluminum: new THREE.MeshStandardMaterial({
      color: 0xd0d4d8,
      roughness: 0.28,
      metalness: 0.88,
    }),
    darkMetal: new THREE.MeshStandardMaterial({
      color: 0x1e2124,
      roughness: 0.42,
      metalness: 0.78,
    }),
    speakerBox: new THREE.MeshStandardMaterial({
      color: 0x151718,
      roughness: 0.72,
      metalness: 0.14,
    }),
    speakerGrille: new THREE.MeshStandardMaterial({
      map: grilleTex,
      color: 0x1f2224,
      roughness: 0.58,
      metalness: 0.52,
    }),
    paCabinet: new THREE.MeshStandardMaterial({
      color: 0x131516,
      roughness: 0.68,
      metalness: 0.16,
    }),
    paGrille: new THREE.MeshStandardMaterial({
      map: grilleTex,
      color: 0x1b1e20,
      roughness: 0.54,
      metalness: 0.55,
    }),
    softboxHood: new THREE.MeshStandardMaterial({
      map: softboxHoodTex,
      color: 0xffffff,
      roughness: 0.82,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
    softboxPlain: new THREE.MeshStandardMaterial({
      color: 0x141618,
      roughness: 0.84,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
    softboxDiffuser: new THREE.MeshStandardMaterial({
      color: 0xfff8ee,
      emissive: 0xfff0d8,
      emissiveIntensity: 2.2,
      roughness: 0.3,
      side: THREE.DoubleSide,
    }),
    ledTube: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xf7fbff,
      emissiveIntensity: 3.4,
      roughness: 0.15,
    }),
    crossMetal: new THREE.MeshStandardMaterial({
      color: 0x26292a,
      roughness: 0.34,
      metalness: 0.78,
    }),
    crossGlow: new THREE.MeshStandardMaterial({
      color: 0xcfdad4,
      emissive: 0xa8bcb2,
      emissiveIntensity: 0.65,
      roughness: 0.4,
    }),
    tvBezel: new THREE.MeshStandardMaterial({
      color: 0x121315,
      roughness: 0.38,
      metalness: 0.45,
    }),
    tvScreen: new THREE.MeshStandardMaterial({
      color: 0x1c1411,
      roughness: 0.12,
      metalness: 0.28,
    }),
    studioFloor: new THREE.MeshStandardMaterial({
      map: studioFloorTex,
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.04,
    }),
  };

  // 1. Studio backdrop floor plane (receives shadow from diorama plinth)
  const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(46, 64), materials.studioFloor);
  studioFloor.rotation.x = -Math.PI / 2;
  studioFloor.position.y = -(HALL.plinthHeight + 0.08);
  studioFloor.receiveShadow = true;
  root.add(studioFloor);

  // 2. Architectural Cutaway Shell & Stepped Birch Plinth
  const leftWallGroup = buildDioramaShell(root, materials);

  // 3. Curved Two-Step Stage & Floor Monitors
  buildCurvedStage(root, materials);
  buildStageMonitors(root, materials);

  // 4. Stage Back Wall Details: Pleated Curtains, Architectural Cross, Wall TV
  const crossGlowParts = buildStageBackFeatures(root, materials);

  // 5. Overhead Rigging: Aluminum Box Truss, Two Studio Softboxes, Two PA Speakers + Wall-Mounted Square Softbox
  const softboxParts = buildOverheadTrussAndSoftboxes(root, materials);
  buildWallMountedSquareSoftbox(root, materials, softboxParts);
  buildSuspendedPASpeakers(root, materials);

  // 6. Ceiling Linear LED Batten Lights
  const ceilingParts = buildCeilingLEDs(root, materials);

  // 7. Two Columns x 5 Rows = 10 Detailed Wooden & Metal Pews
  buildSeatingPews(root, materials);

  // Merge static meshes by material/shadow flags and freeze static transforms
  optimizeStaticMeshes(root, [leftWallGroup]);

  // 8. Studio & Interior Lighting Rig
  const lights = buildLightingRig(scene, root, softboxParts, ceilingParts, crossGlowParts);

  return {
    root,
    lights,
    materials,
    softboxParts,
    ceilingParts,
    crossGlowParts,
    leftWallGroup,
  };
}

function buildDioramaShell(root, mat) {
  const { length: L, width: W, height: H, eaveHeight: EH, bevelStartZ: BZ, wallThick: T, plinthHeight: PH, plinthOverhang: PO } = HALL;
  const halfL = L / 2;
  const halfW = W / 2;

  const shellGroup = new THREE.Group();
  shellGroup.name = 'DioramaShell';
  root.add(shellGroup);

  // Outer stepped plinth base (light birch wood)
  const basePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * (T + PO), PH, W + 2 * (T + PO)),
    mat.birch
  );
  basePlinth.position.set(0, -PH / 2 - 0.08, 0);
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;
  shellGroup.add(basePlinth);

  // Inner floor slab (slightly inset above plinth, creates crisp stepped architectural lip)
  const floorTray = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, 0.1, W + 2 * T),
    mat.birchDarker
  );
  floorTray.position.set(0, -0.05, 0);
  floorTray.castShadow = true;
  floorTray.receiveShadow = true;
  shellGroup.add(floorTray);

  // Interior green carpeted floor
  const floorCarpet = new THREE.Mesh(new THREE.PlaneGeometry(L, W), mat.carpet);
  floorCarpet.rotation.x = -Math.PI / 2;
  floorCarpet.position.set(0, 0.002, 0);
  floorCarpet.receiveShadow = true;
  shellGroup.add(floorCarpet);

  // Subtle birch perimeter trim along the two open cutaway floor edges
  const frontCutCurb = new THREE.Mesh(new THREE.BoxGeometry(L + T, 0.075, T), mat.birch);
  frontCutCurb.position.set(-T / 2, 0.0375, halfW + T / 2);
  frontCutCurb.castShadow = true;
  frontCutCurb.receiveShadow = true;
  shellGroup.add(frontCutCurb);

  const rightCutCurb = new THREE.Mesh(new THREE.BoxGeometry(T, 0.075, W + 2 * T), mat.birch);
  rightCutCurb.position.set(halfL + T / 2, 0.0375, 0);
  rightCutCurb.castShadow = true;
  rightCutCurb.receiveShadow = true;
  shellGroup.add(rightCutCurb);

  // 2D Cross-section helper for the room shell (in Z-Y plane, extruded along X)
  // Interior polygon points (in Z, Y):
  // (+halfW, 0) -> (+halfW, H) -> (BZ, H) -> (-halfW, EH) -> (-halfW, 0)

  // A. Solid Stage Back Wall (at X = -halfL, thickness T outward toward -X)
  // Note: rotateY(+PI/2) maps shape (sx, sy, sz) -> world (sz, sy, -sx), so sx = -world_z.
  const backWallShape = new THREE.Shape();
  backWallShape.moveTo(-(halfW + T), 0);
  backWallShape.lineTo(halfW + T, 0);
  backWallShape.lineTo(halfW + T, EH + 0.06);
  backWallShape.lineTo(-(BZ - 0.05), H + T);
  backWallShape.lineTo(-(halfW + T), H + T);
  backWallShape.closePath();

  const backWallGeo = new THREE.ExtrudeGeometry(backWallShape, {
    depth: T,
    bevelEnabled: false,
  });
  backWallGeo.rotateY(Math.PI / 2);
  const backWall = new THREE.Mesh(backWallGeo, mat.exteriorShell);
  backWall.position.set(-halfL - T, 0, 0);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  shellGroup.add(backWall);

  // Interior dark plaster face of stage back wall (normal points +X into the room)
  const backInnerShape = new THREE.Shape();
  backInnerShape.moveTo(-halfW, 0);
  backInnerShape.lineTo(halfW, 0);
  backInnerShape.lineTo(halfW, EH);
  backInnerShape.lineTo(-BZ, H);
  backInnerShape.lineTo(-halfW, H);
  backInnerShape.closePath();

  const backInnerGeo = new THREE.ShapeGeometry(backInnerShape);
  backInnerGeo.rotateY(Math.PI / 2);
  // Normalize UVs across the interior wall face
  const biPos = backInnerGeo.attributes.position;
  const biUv = backInnerGeo.attributes.uv;
  for (let i = 0; i < biPos.count; i++) {
    biUv.setXY(i, (biPos.getZ(i) + halfW) / W, biPos.getY(i) / H);
  }
  biUv.needsUpdate = true;

  const backInner = new THREE.Mesh(backInnerGeo, mat.interiorWall);
  backInner.position.set(-halfL + 0.005, 0, 0);
  backInner.receiveShadow = true;
  shellGroup.add(backInner);

  // Birch cutaway edge facing +Z on the left vertical pillar (stage back wall cut edge)
  const leftPillarCut = new THREE.Mesh(new THREE.BoxGeometry(T + 0.008, H + T, 0.03), mat.birch);
  leftPillarCut.position.set(-halfL - T / 2, (H + T) / 2, halfW + T - 0.01);
  leftPillarCut.castShadow = true;
  leftPillarCut.receiveShadow = true;
  shellGroup.add(leftPillarCut);

  // Also cover the front-facing (+X) vertical thickness of the left birch frame edge so it reads clean from all angles
  const leftPillarFace = new THREE.Mesh(new THREE.BoxGeometry(0.03, H + T, T + 0.008), mat.birch);
  leftPillarFace.position.set(-halfL - 0.01, (H + T) / 2, halfW + T / 2);
  leftPillarFace.castShadow = true;
  leftPillarFace.receiveShadow = true;
  shellGroup.add(leftPillarFace);

  // B. Solid Far Long Wall (at Z = -halfW, vertical up to EH)
  const farWallOut = new THREE.Mesh(
    new THREE.BoxGeometry(L + T, EH + 0.06, T),
    mat.exteriorShell
  );
  farWallOut.position.set(-T / 2, (EH + 0.06) / 2, -halfW - T / 2);
  farWallOut.castShadow = true;
  farWallOut.receiveShadow = true;
  shellGroup.add(farWallOut);

  const farWallInner = new THREE.Mesh(new THREE.PlaneGeometry(L, EH), mat.interiorWall);
  farWallInner.position.set(0, EH / 2, -halfW + 0.004);
  farWallInner.receiveShadow = true;
  shellGroup.add(farWallInner);

  // C. Sloped Chamfered Roof Facet (from (-halfW, EH) to (BZ, H))
  const dz = BZ - -halfW; // positive (~1.53m)
  const dy = H - EH; // positive (~1.33m)
  const slopeLen = Math.hypot(dz, dy);
  const slopeAngle = Math.atan2(dy, dz); // ~41 deg

  const slopeMidZ = (-halfW + BZ) / 2;
  const slopeMidY = (EH + H) / 2;

  const slopeGroup = new THREE.Group();
  slopeGroup.position.set(0, slopeMidY, slopeMidZ);
  slopeGroup.rotation.x = -slopeAngle;

  // Outer shell slab for sloped roof
  const slopeSlab = new THREE.Mesh(
    new THREE.BoxGeometry(L + T, T, slopeLen + 0.14),
    mat.exteriorShell
  );
  slopeSlab.position.set(-T / 2, T / 2, 0);
  slopeSlab.castShadow = true;
  slopeSlab.receiveShadow = true;
  slopeGroup.add(slopeSlab);

  // Interior dark matte face of sloped ceiling
  const slopeInner = new THREE.Mesh(new THREE.PlaneGeometry(L, slopeLen + 0.02), mat.ceilingDark);
  slopeInner.rotation.x = Math.PI / 2;
  slopeInner.position.set(0, -0.003, 0);
  slopeInner.receiveShadow = true;
  slopeGroup.add(slopeInner);
  shellGroup.add(slopeGroup);

  // D. Flat Main Ceiling Slab (from BZ to +halfW + T)
  const flatWidth = halfW + T - BZ;
  const flatMidZ = (BZ + halfW + T) / 2;

  const flatRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(L + T, T, flatWidth),
    mat.exteriorShell
  );
  flatRoofSlab.position.set(-T / 2, H + T / 2, flatMidZ - 0.028);
  flatRoofSlab.castShadow = true;
  flatRoofSlab.receiveShadow = true;
  shellGroup.add(flatRoofSlab);

  const flatCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L, halfW - BZ + 0.02),
    mat.ceilingDark
  );
  flatCeilingInner.rotation.x = Math.PI / 2;
  flatCeilingInner.position.set(0, H - 0.003, (BZ + halfW) / 2);
  flatCeilingInner.receiveShadow = true;
  shellGroup.add(flatCeilingInner);

  // E. Crisp Pale Birch Plywood Cutaway Frame Edges (matching the bright cross-section outline in the photo)
  // 1) Long top cutaway roof edge along Z = +halfW + T
  const topLongCutEdge = new THREE.Mesh(
    new THREE.BoxGeometry(L + T + 0.012, T + 0.006, 0.036),
    mat.birch
  );
  topLongCutEdge.position.set(-T / 2, H + T / 2, halfW + T - 0.008);
  topLongCutEdge.castShadow = true;
  topLongCutEdge.receiveShadow = true;
  shellGroup.add(topLongCutEdge);

  // 2) Front-right cutaway cross-section cap at X = +halfL (flat roof + sloped roof + far wall vertical)
  // Uses sx = -world_z so rotateY(+PI/2) places vertices directly with outward +X normals
  const capShape = new THREE.Shape();
  capShape.moveTo(-(halfW + T), H);
  capShape.lineTo(-BZ, H);
  capShape.lineTo(halfW, EH);
  capShape.lineTo(halfW, 0);
  capShape.lineTo(halfW + T, 0);
  capShape.lineTo(halfW + T, EH + 0.08);
  capShape.lineTo(-(BZ - 0.06), H + T);
  capShape.lineTo(-(halfW + T), H + T);
  capShape.closePath();

  const capGeo = new THREE.ExtrudeGeometry(capShape, {
    depth: 0.032,
    bevelEnabled: false,
  });
  capGeo.rotateY(Math.PI / 2);
  const frontRightCap = new THREE.Mesh(capGeo, mat.birch);
  frontRightCap.position.set(halfL - 0.004, 0, 0);
  frontRightCap.castShadow = true;
  frontRightCap.receiveShadow = true;
  shellGroup.add(frontRightCap);

  // Also add thin birch underside lip on the cantilevered front-left roof edge so it catches light cleanly
  const topUnderLip = new THREE.Mesh(
    new THREE.BoxGeometry(L + T, 0.025, T),
    mat.birchDarker
  );
  topUnderLip.position.set(-T / 2, H + 0.004, halfW + T / 2);
  shellGroup.add(topUnderLip);

  // F. 1:1 Mirrored Left Interior Wall & 45-deg Sloped Ceiling (for symmetric interior renders)
  // Automatically shown when camera is inside the hall, hidden on exterior cutaway views.
  const leftWallGroup = new THREE.Group();
  leftWallGroup.name = 'SymmetricLeftWall';
  leftWallGroup.visible = false;
  shellGroup.add(leftWallGroup);

  const leftWallInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 0.04, EH),
    mat.interiorWall
  );
  leftWallInner.rotation.y = Math.PI;
  leftWallInner.position.set(0, EH / 2, halfW - 0.008);
  leftWallInner.castShadow = false;
  leftWallInner.receiveShadow = true;
  leftWallGroup.add(leftWallInner);

  const leftSlopeGroup = new THREE.Group();
  leftSlopeGroup.position.set(0, slopeMidY, -slopeMidZ);
  leftSlopeGroup.rotation.x = slopeAngle;

  const leftSlopeInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 0.04, slopeLen + 0.04),
    mat.ceilingDark
  );
  leftSlopeInner.rotation.x = Math.PI / 2;
  leftSlopeInner.position.set(0, -0.003, 0);
  leftSlopeInner.castShadow = false;
  leftSlopeInner.receiveShadow = true;
  leftSlopeGroup.add(leftSlopeInner);
  leftWallGroup.add(leftSlopeGroup);

  return leftWallGroup;
}

function buildCurvedStage(root, mat) {
  const { length: L, width: W } = HALL;
  const halfL = L / 2;
  const halfW = W / 2;

  const stageGroup = new THREE.Group();
  stageGroup.name = 'CurvedStage';
  root.add(stageGroup);

  // Helper to create an extruded curved stage deck spanning Z in [-halfW, +halfW]
  // Starting from X = -halfL out to X = frontEdgeX + curveBulge * cos(...)
  function makeStageTier(frontEdgeX, bulge, height, yBottom, carpetMat) {
    const shape = new THREE.Shape();
    const steps = 40;
    shape.moveTo(-halfL, -halfW);
    shape.lineTo(-halfL, halfW);

    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (+halfW) -> 1 (-halfW)
      const z = halfW - t * W;
      const norm = z / halfW; // +1 .. -1
      const x = frontEdgeX + bulge * Math.cos(norm * (Math.PI / 2));
      shape.lineTo(x, z);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: false,
      curveSegments: 32,
    });
    // Extrude is along +Z; rotate -PI/2 around X so shape (x, y) -> world (x, -z) and depth -> +Y!
    geo.rotateX(-Math.PI / 2);

    // Fix UVs for clean carpet tiling on top surface
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getX(i) + halfL) * 0.18, (pos.getZ(i) + halfW) * 0.18);
    }
    uv.needsUpdate = true;

    const mesh = new THREE.Mesh(geo, [carpetMat, mat.stepTrim]);
    mesh.position.y = yBottom;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  // Lower curved step (y = 0 -> 0.20)
  const lowerStep = makeStageTier(-2.42, 0.42, 0.2, 0.001, mat.carpet);
  stageGroup.add(lowerStep);

  // Upper main stage deck (y = 0.20 -> 0.41)
  const upperDeck = makeStageTier(-2.82, 0.4, 0.21, 0.201, mat.stageCarpet);
  stageGroup.add(upperDeck);

  // Crisp dark metallic/rubber nosing strips along both curved lips
  function addCurvedNosing(frontEdgeX, bulge, yTop) {
    const pts = [];
    const segs = 36;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = -halfW + t * W;
      const norm = z / halfW;
      const x = frontEdgeX + bulge * Math.cos(norm * (Math.PI / 2)) + 0.008;
      pts.push(new THREE.Vector3(x, yTop, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.014, 8, false), mat.stepTrim);
    tube.castShadow = true;
    stageGroup.add(tube);
  }

  addCurvedNosing(-2.42, 0.42, 0.198);
  addCurvedNosing(-2.82, 0.4, 0.408);
}

function createWedgeMonitor(mat) {
  const g = new THREE.Group();

  // Slanted floor monitor wedge cross-section (side profile)
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.42, 0);
  shape.lineTo(0.42, 0.11);
  shape.lineTo(0.14, 0.34);
  shape.lineTo(0.02, 0.32);
  shape.lineTo(0, 0.22);
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.62,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  bodyGeo.translate(-0.21, 0, -0.31);

  const body = new THREE.Mesh(bodyGeo, mat.speakerBox);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // Recessed perforated steel grille on the angled front face
  const grilleAngle = Math.atan2(0.34 - 0.11, 0.42 - 0.14);
  const grilleLen = Math.hypot(0.42 - 0.14, 0.34 - 0.11);
  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(grilleLen * 0.88, 0.014, 0.54),
    mat.speakerGrille
  );
  grille.position.set(0.075, 0.228, 0);
  grille.rotation.z = -grilleAngle;
  grille.castShadow = true;
  g.add(grille);

  // Side recessed carry handles
  const handleGeo = new THREE.BoxGeometry(0.12, 0.06, 0.018);
  for (const side of [-1, 1]) {
    const handle = new THREE.Mesh(handleGeo, mat.darkMetal);
    handle.position.set(-0.02, 0.13, side * 0.315);
    g.add(handle);
  }

  return g;
}

function buildStageMonitors(root, mat) {
  const stageY = 0.412;

  // Left floor wedge monitor (clean stage surface, no cable)
  const leftMon = createWedgeMonitor(mat);
  leftMon.position.set(-3.12, stageY, 2.02);
  leftMon.rotation.y = Math.PI - 0.32;
  root.add(leftMon);

  // Right floor wedge monitor
  const rightMon = createWedgeMonitor(mat);
  rightMon.position.set(-3.08, stageY, -1.68);
  rightMon.rotation.y = Math.PI + 0.36;
  root.add(rightMon);
}

function buildStageBackFeatures(root, mat) {
  const backX = -HALL.length / 2;
  const halfW = HALL.width / 2;
  const stageY = 0.41;

  // 1. Full-width pleated matte-black fabric drapery covering the ENTIRE stage back wall
  // Conforms cleanly to both the flat ceiling and the 45-degree sloped roof bevel on the -Z side
  const curtainGroup = new THREE.Group();
  curtainGroup.name = 'StageCurtains';

  const zStart = -halfW + 0.03;
  const zEnd = halfW - 0.03;
  const totalWidth = zEnd - zStart;
  const folds = 44;
  const segsZ = folds * 4;
  const segsY = 6;

  // PlaneGeometry in XY mapped via rotation.y = +PI/2 so local +X -> world -Z, local +Z -> world +X
  const curtainGeo = new THREE.PlaneGeometry(totalWidth, 1, segsZ, segsY);
  const cPos = curtainGeo.attributes.position;

  for (let i = 0; i < cPos.count; i++) {
    const lx = cPos.getX(i); // [-totalWidth/2, +totalWidth/2]
    const lyNorm = cPos.getY(i) + 0.5; // [0 (bottom) .. 1 (top)]
    const worldZ = -lx; // after rotateY(+PI/2)

    // Exact roof ceiling height at this worldZ (flat above bevelStartZ, sloped below)
    let topY = HALL.height - 0.025;
    if (worldZ < HALL.bevelStartZ) {
      const t = (HALL.bevelStartZ - worldZ) / (HALL.bevelStartZ - -halfW);
      topY = HALL.height - 0.025 - t * (HALL.height - HALL.eaveHeight);
    }

    const y = stageY + lyNorm * (topY - stageY);
    // Natural organic vertical fabric pleats (slightly softer near top hem)
    const pleatDepth = 0.048 * (0.72 + 0.28 * (1 - lyNorm));
    const wave =
      Math.sin((lx / totalWidth) * folds * Math.PI * 2) * pleatDepth +
      Math.sin((lx / totalWidth) * (folds * 0.37) * Math.PI * 2) * 0.012;

    cPos.setY(i, y);
    cPos.setZ(i, wave);
  }
  curtainGeo.computeVertexNormals();

  const fullCurtain = new THREE.Mesh(curtainGeo, mat.curtain);
  fullCurtain.rotation.y = Math.PI / 2;
  fullCurtain.position.set(backX + 0.09, 0, 0);
  fullCurtain.castShadow = true;
  fullCurtain.receiveShadow = true;
  curtainGroup.add(fullCurtain);

  root.add(curtainGroup);

  // 2. Architectural Cross centered horizontally on the stage back wall (z = 0.0), mounted cleanly in front of the fabric
  const crossGroup = new THREE.Group();
  crossGroup.position.set(backX + 0.21, 2.02, 0.0);

  const vertBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.32, 0.068), mat.crossMetal);
  vertBar.castShadow = true;
  crossGroup.add(vertBar);

  const horizBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.068, 0.78), mat.crossMetal);
  horizBar.position.set(0, 0.24, 0);
  horizBar.castShadow = true;
  crossGroup.add(horizBar);

  // Subtle recessed halo backing behind the cross so its edges rim-light cleanly against the dark curtain
  const glowVert = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.34, 0.088), mat.crossGlow);
  glowVert.position.set(-0.032, 0, 0);
  crossGroup.add(glowVert);

  const glowHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.088, 0.8), mat.crossGlow);
  glowHoriz.position.set(-0.032, 0.24, 0);
  crossGroup.add(glowHoriz);

  // Discreet dark mounting standoffs anchoring cross behind curtain folds
  for (const sy of [-0.42, 0.24]) {
    const standoff = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), mat.darkMetal);
    standoff.rotation.z = Math.PI / 2;
    standoff.position.set(-0.1, sy, 0);
    crossGroup.add(standoff);
  }

  root.add(crossGroup);

  // 3. Ceiling-Suspended Flat-Screen TV on a vertical steel drop pole right over the front edge of the stage (x = -2.45)
  const tvX = -2.45;
  const tvZ = 0.0;
  const tvY = 3.08;
  const tvGroup = new THREE.Group();
  tvGroup.name = 'CeilingSuspendedTV';
  tvGroup.position.set(tvX, tvY, tvZ);

  // Ceiling flange plate bolted to the flat ceiling (y = HALL.height)
  const ceilingOffsetY = HALL.height - tvY;
  const ceilingPlate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.24), mat.darkMetal);
  ceilingPlate.position.set(-0.08, ceilingOffsetY - 0.014, 0);
  tvGroup.add(ceilingPlate);

  // Four corner anchor bolts on ceiling plate
  const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.018, 8);
  for (const bx of [-0.08, 0.08]) {
    for (const bz of [-0.08, 0.08]) {
      const bolt = new THREE.Mesh(boltGeo, mat.aluminum);
      bolt.position.set(-0.08 + bx, ceilingOffsetY - 0.026, bz);
      tvGroup.add(bolt);
    }
  }

  // Telescoping vertical steel ceiling drop pipe (outer upper tube + inner lower tube + locking collar)
  const upperPipeLen = ceilingOffsetY * 0.55;
  const lowerPipeLen = ceilingOffsetY - upperPipeLen + 0.04;
  const upperPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, upperPipeLen, 14),
    mat.darkMetal
  );
  upperPipe.position.set(-0.08, ceilingOffsetY - upperPipeLen / 2, 0);
  upperPipe.castShadow = true;
  tvGroup.add(upperPipe);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.05, 14),
    mat.aluminum
  );
  collar.position.set(-0.08, ceilingOffsetY - upperPipeLen, 0);
  tvGroup.add(collar);

  const lowerPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, lowerPipeLen, 14),
    mat.darkMetal
  );
  lowerPipe.position.set(-0.08, lowerPipeLen / 2 - 0.02, 0);
  lowerPipe.castShadow = true;
  tvGroup.add(lowerPipe);

  // Tilted TV head assembly + VESA bracket
  const tvTiltGroup = new THREE.Group();
  // Slight downward tilt toward the seating area (+X)
  tvTiltGroup.rotation.z = -0.09;
  tvGroup.add(tvTiltGroup);

  const vesaHub = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.14), mat.darkMetal);
  vesaHub.position.set(-0.055, 0, 0);
  tvTiltGroup.add(vesaHub);

  const vesaBar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.06, 0.58), mat.darkMetal);
  vesaBar.position.set(-0.035, 0, 0);
  tvTiltGroup.add(vesaBar);

  for (const rz of [-0.24, 0.24]) {
    const vesaRail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.42, 0.035), mat.darkMetal);
    vesaRail.position.set(-0.025, 0, rz);
    tvTiltGroup.add(vesaRail);
  }

  // Flat-screen TV chassis & glossy display face
  const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.78, 1.36), mat.tvBezel);
  tvFrame.castShadow = true;
  tvFrame.receiveShadow = true;
  tvTiltGroup.add(tvFrame);

  const tvPanel = new THREE.Mesh(new THREE.PlaneGeometry(1.31, 0.73), mat.tvScreen);
  tvPanel.rotation.y = Math.PI / 2;
  tvPanel.position.set(0.026, 0, 0);
  tvTiltGroup.add(tvPanel);

  root.add(tvGroup);

  return {
    glowMeshes: [glowVert, glowHoriz],
    crossPosition: crossGroup.position.clone(),
  };
}

/**
 * Builds a realistic cast-aluminum Half-Coupler O-Clamp with hinged jaw, wing-nut bolt,
 * and downward 5/8" (16mm) Baby Pin spigot clamped directly around a horizontal truss chord.
 */
function createTrussHalfCouplerClamp(mat, chordRadius = 0.018) {
  const clamp = new THREE.Group();
  clamp.name = 'HalfCouplerClamp';

  // Main wrap-around machined aluminum O-collar hugging the Z-axis truss tube
  const collarOuterR = chordRadius + 0.017;
  const collarWidth = 0.046;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(chordRadius + 0.009, 0.011, 10, 22),
    mat.aluminum
  );
  // Torus defaults in XY plane (hole along Z), which matches our Z-axis truss chord!
  ring.scale.set(1, 1, 1.85);
  ring.castShadow = true;
  clamp.add(ring);

  // Side hinge knuckle (-X side)
  const hingeEar = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.024, collarWidth), mat.aluminum);
  hingeEar.position.set(-collarOuterR - 0.004, 0, 0);
  clamp.add(hingeEar);

  const hingePin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0055, 0.0055, collarWidth + 0.01, 8),
    mat.darkMetal
  );
  hingePin.rotation.x = Math.PI / 2;
  hingePin.position.set(-collarOuterR - 0.008, 0, 0);
  clamp.add(hingePin);

  // Opposite locking jaw ears (+X side) + threaded swing bolt + large ergonomic wing-nut / T-handle
  const lockEar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.028, collarWidth * 0.85), mat.aluminum);
  lockEar.position.set(collarOuterR + 0.006, 0.004, 0);
  clamp.add(lockEar);

  const swingBolt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0055, 0.0055, 0.075, 8),
    mat.aluminum
  );
  swingBolt.rotation.z = Math.PI / 2;
  swingBolt.position.set(collarOuterR + 0.026, 0.006, 0);
  clamp.add(swingBolt);

  // Large black ergonomic wing-nut / T-knob for hand-tightening on truss
  const knobHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.013, 0.013, 0.02, 12),
    mat.darkMetal
  );
  knobHub.rotation.z = Math.PI / 2;
  knobHub.position.set(collarOuterR + 0.056, 0.006, 0);
  clamp.add(knobHub);

  const wingBar = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.068, 0.018), mat.darkMetal);
  wingBar.position.set(collarOuterR + 0.062, 0.006, 0);
  wingBar.rotation.x = 0.35;
  clamp.add(wingBar);

  // Lower cast boss + M12 lock nut underneath the collar
  const boss = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.026, 0.042), mat.aluminum);
  boss.position.set(0, -collarOuterR - 0.004, 0);
  clamp.add(boss);

  // Standard 5/8" (16mm) steel Baby Pin spigot extending straight down from the clamp
  const babyPinLen = 0.11;
  const babyPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0095, 0.0095, babyPinLen, 12),
    mat.aluminum
  );
  babyPin.position.set(0, -collarOuterR - 0.014 - babyPinLen / 2, 0);
  babyPin.castShadow = true;
  clamp.add(babyPin);

  // Safety retention groove ring near bottom of baby pin
  const pinCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.013, 0.013, 0.012, 12),
    mat.darkMetal
  );
  pinCollar.position.set(0, -collarOuterR - 0.022, 0);
  clamp.add(pinCollar);

  return {
    group: clamp,
    pinTipY: -collarOuterR - 0.014 - babyPinLen,
  };
}

// Helper: exact tapered rectangular/square softbox hood frustum
// Local convention: +Z = forward (wide diffuser mouth pointing at target), -Z = rear (lamp mount)
// Group 0 = top/left/right plain fabric; Group 1 = bottom baffle with upright unmirrored branding
function createRectangularFrustumGeoForwardZ(backW, backH, frontW, frontH, depth) {
  const hwB = backW / 2;
  const hhB = backH / 2;
  const hwF = frontW / 2;
  const hhF = frontH / 2;
  const zB = -depth / 2;
  const zF = depth / 2;

  const positions = [];
  const uvs = [];

  function pushQuad(a, b, c, d, flipU = false) {
    positions.push(...a, ...b, ...c, ...a, ...c, ...d);
    if (flipU) {
      uvs.push(1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1);
    } else {
      uvs.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    }
  }

  const bTL = [-hwB, hhB, zB];
  const bTR = [hwB, hhB, zB];
  const bBR = [hwB, -hhB, zB];
  const bBL = [-hwB, -hhB, zB];

  const fTL = [-hwF, hhF, zF];
  const fTR = [hwF, hhF, zF];
  const fBR = [hwF, -hhF, zF];
  const fBL = [-hwF, -hhF, zF];

  // Group 0: plain black ripstop panels (18 vertices)
  pushQuad(bTL, bTR, fTR, fTL); // Top
  pushQuad(bBL, bTL, fTL, fBL); // Left
  pushQuad(bTR, bBR, fBR, fTR); // Right

  // Group 1: bottom branded panel (6 vertices), UVs oriented upright & unmirrored when viewed from audience/below
  pushQuad(fBR, fBL, bBL, bBR, false);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.addGroup(0, 18, 0);
  geo.addGroup(18, 6, 1);
  geo.computeVertexNormals();
  return geo;
}

function buildOverheadTrussAndSoftboxes(root, mat) {
  const trussGroup = new THREE.Group();
  trussGroup.name = 'LightingTruss';
  root.add(trussGroup);

  // Stage upper deck front edge at center is x = -2.42; truss is placed exactly 2.00m further into the hall (x = -0.42)
  const trussX = -0.42;
  const trussY = 3.36;
  const trussZStart = -1.68;
  const trussZEnd = 1.68;
  const trussLen = trussZEnd - trussZStart;
  const trussMidZ = (trussZStart + trussZEnd) / 2;
  const halfBox = 0.125;
  const chordRadius = 0.018;

  // 4 main horizontal brushed-aluminum chords running along Z
  const chordGeo = new THREE.CylinderGeometry(chordRadius, chordRadius, trussLen, 10);
  chordGeo.rotateX(Math.PI / 2);

  const corners = [
    [-halfBox, -halfBox],
    [halfBox, -halfBox],
    [-halfBox, halfBox],
    [halfBox, halfBox],
  ];

  for (const [dx, dy] of corners) {
    const chord = new THREE.Mesh(chordGeo, mat.aluminum);
    chord.position.set(trussX + dx, trussY + dy, trussMidZ);
    chord.castShadow = true;
    trussGroup.add(chord);
  }

  // Helper to place cylindrical strut between two 3D points
  const yUp = new THREE.Vector3(0, 1, 0);
  function addStrut(p1, p2, radius = 0.009) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 6), mat.aluminum);
    strut.position.copy(p1).add(p2).multiplyScalar(0.5);
    strut.quaternion.setFromUnitVectors(yUp, dir.normalize());
    trussGroup.add(strut);
  }

  // Zigzag diagonal lacing on all 4 sides + end frames
  const bays = 15;
  const bayLen = trussLen / bays;
  for (let i = 0; i <= bays; i++) {
    const z0 = trussZStart + i * bayLen;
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

  // Ceiling suspension hangers & steel clamps holding the truss nearly flush to the flat roof
  const hangerZs = [-1.46, 0.0, 1.46];
  for (const hz of hangerZs) {
    const rodLen = HALL.height - (trussY + halfBox);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, rodLen, 8), mat.darkMetal);
    rod.position.set(trussX, trussY + halfBox + rodLen / 2, hz);
    trussGroup.add(rod);

    const ceilPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.18), mat.darkMetal);
    ceilPlate.position.set(trussX, HALL.height - 0.014, hz);
    trussGroup.add(ceilPlate);
  }

  const sharedHoodGeo = createRectangularFrustumGeoForwardZ(0.24, 0.22, 0.94, 0.48, 0.44);
  const sharedHoodMaterials = [mat.softboxPlain, mat.softboxHood];

  // Target: exact horizontal & vertical center of the stage (mid-depth X = -4.05, mid-height Y = 1.32, center Z = 0.0)
  const stageAimCenter = new THREE.Vector3(-4.05, 1.32, 0.0);

  const diffuserMeshes = [];
  const lampPositions = [];

  /**
   * Mounts a Bowens LED monolight + rectangular softbox onto the lower aluminum chord
   * using a Half-Coupler O-Clamp + 5/8" Baby Pin + swivel stand-receiver + tilt U-yoke + safety cable.
   * Both fixtures sit on opposite ends (left & right sides) of the truss and converge horizontally
   * and vertically onto `stageAimCenter`.
   */
  function createClampedSoftbox(zPos, chordSideX = 1) {
    const chordWorldX = trussX + chordSideX * halfBox;
    const chordWorldY = trussY - halfBox;

    // 1. Clamp anchor directly on the lower round aluminum chord tube
    const mountAnchor = new THREE.Group();
    mountAnchor.position.set(chordWorldX, chordWorldY, zPos);
    trussGroup.add(mountAnchor);

    const { group: clampGroup, pinTipY } = createTrussHalfCouplerClamp(mat, chordRadius);
    if (chordSideX < 0) {
      clampGroup.rotation.y = Math.PI;
    }
    mountAnchor.add(clampGroup);

    // 2. Swivel receiver & U-yoke assembly sliding onto the vertical 5/8" baby pin
    const pivotWorldY = chordWorldY + pinTipY - 0.16;
    const pivotWorldPos = new THREE.Vector3(chordWorldX, pivotWorldY, zPos);
    const toTarget = new THREE.Vector3().subVectors(stageAimCenter, pivotWorldPos);
    const horizDist = Math.hypot(toTarget.x, toTarget.z);
    const yawAngle = Math.atan2(toTarget.x, toTarget.z);
    const pitchAngle = Math.atan2(-toTarget.y, horizDist);

    const swivelGroup = new THREE.Group();
    swivelGroup.position.set(0, pinTipY, 0);
    swivelGroup.rotation.y = yawAngle;
    mountAnchor.add(swivelGroup);

    // Cylindrical 5/8" baby-pin receiver cup + side T-handle locking screw
    const receiverCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.019, 0.022, 0.072, 14),
      mat.darkMetal
    );
    receiverCup.position.set(0, 0.018, 0);
    swivelGroup.add(receiverCup);

    const receiverLock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.005, 0.005, 0.045, 8),
      mat.aluminum
    );
    receiverLock.rotation.z = Math.PI / 2;
    receiverLock.position.set(0.024, 0.022, 0);
    swivelGroup.add(receiverLock);

    const receiverKnob = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.036, 0.014),
      mat.darkMetal
    );
    receiverKnob.position.set(0.046, 0.022, 0);
    swivelGroup.add(receiverKnob);

    // Heavy-duty U-yoke spanning around the cylindrical LED monolight
    const yokeCrown = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.026, 0.034), mat.darkMetal);
    yokeCrown.position.set(0, -0.022, 0);
    yokeCrown.castShadow = true;
    swivelGroup.add(yokeCrown);

    for (const s of [-1, 1]) {
      const yokeArm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.165, 0.034), mat.darkMetal);
      yokeArm.position.set(s * 0.145, -0.095, 0);
      yokeArm.castShadow = true;
      swivelGroup.add(yokeArm);

      const tiltDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.02, 14),
        mat.aluminum
      );
      tiltDisc.rotation.z = Math.PI / 2;
      tiltDisc.position.set(s * 0.164, -0.16, 0);
      swivelGroup.add(tiltDisc);

      if (s === 1) {
        const tiltHandle = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.068, 0.018), mat.darkMetal);
        tiltHandle.position.set(0.18, -0.175, -0.018);
        tiltHandle.rotation.x = 0.5;
        swivelGroup.add(tiltHandle);
      }
    }

    // 3. Tilted Monolight Body + Bowens Speedring + Rectangular Softbox Hood
    const headPivot = new THREE.Group();
    headPivot.position.set(0, -0.16, 0);
    headPivot.rotation.x = pitchAngle;
    swivelGroup.add(headPivot);

    const lampBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.118, 0.28, 18),
      mat.darkMetal
    );
    lampBody.rotation.x = Math.PI / 2;
    lampBody.position.set(0, 0, -0.02);
    lampBody.castShadow = true;
    headPivot.add(lampBody);

    const speedRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.125, 0.04, 18),
      mat.aluminum
    );
    speedRing.rotation.x = Math.PI / 2;
    speedRing.position.set(0, 0, 0.11);
    headPivot.add(speedRing);

    const backCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.102, 0.055, 16),
      mat.aluminum
    );
    backCap.rotation.x = Math.PI / 2;
    backCap.position.set(0, 0, -0.175);
    headPivot.add(backCap);

    const rearHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.008, 8, 16, Math.PI),
      mat.darkMetal
    );
    rearHandle.position.set(0, 0.095, -0.11);
    rearHandle.rotation.y = Math.PI / 2;
    headPivot.add(rearHandle);

    const hood = new THREE.Mesh(sharedHoodGeo, sharedHoodMaterials);
    hood.position.set(0, 0, 0.34);
    hood.castShadow = true;
    headPivot.add(hood);

    const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.43), mat.softboxDiffuser);
    diffuser.position.set(0, 0, 0.545);
    headPivot.add(diffuser);
    diffuserMeshes.push(diffuser);

    // 4. Braided steel safety cable looping from upper truss chord to the monolight yoke
    const safetyCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-chordSideX * halfBox * 0.2, 2 * halfBox, 0.08),
      new THREE.Vector3(0.06 * chordSideX, halfBox, 0.11),
      new THREE.Vector3(0.08 * chordSideX, -0.06, 0.05),
      new THREE.Vector3(0.0, pinTipY - 0.03, 0.0),
    ]);
    const safetyCable = new THREE.Mesh(
      new THREE.TubeGeometry(safetyCurve, 18, 0.0038, 6, false),
      mat.aluminum
    );
    mountAnchor.add(safetyCable);

    const forwardDir = toTarget.clone().normalize();
    lampPositions.push(pivotWorldPos.clone().addScaledVector(forwardDir, 0.56));
  }

  // Place the two clamped monolights symmetrically on opposite ends & sides of the truss
  createClampedSoftbox(1.32, 1); // Left side of truss, front-lower chord
  createClampedSoftbox(-1.32, -1); // Right side of truss, rear-lower chord

  return {
    diffuserMeshes,
    lampPositions,
    stageAimCenter,
  };
}

/**
 * Adds a third studio LED monolight (same Bowens cylindrical housing, speedring, rear cap/handle,
 * and U-yoke as on the truss) fitted with a 0.62x0.62m SQUARE softbox on a flush 45-degree steel
 * bracket mounted on the upper sloped section of the right wall directly above the `right_wall`
 * camera (x = 2.45). Aimed at the open carpeted zone in front of the stage with zero collisions.
 */
function buildWallMountedSquareSoftbox(root, mat, softboxParts) {
  const wallGroup = new THREE.Group();
  wallGroup.name = 'WallMountedSquareSoftbox';
  root.add(wallGroup);

  // Exact right 45-degree slope geometry matching buildDioramaShell
  const halfW = HALL.width / 2;
  const dz = HALL.bevelStartZ - -halfW; // 1.53
  const dy = HALL.height - HALL.eaveHeight; // 1.34
  const slopeAngle = Math.atan2(dy, dz); // ~41.2 deg

  // Mount at t = 0.78 up the sloped wall directly above the right_wall camera (x = 2.45)
  const t = 0.78;
  const mountX = 2.45;
  const mountZ = -halfW + t * dz;
  const mountY = HALL.eaveHeight + t * dy;

  // Inward normal perpendicular to the right sloped ceiling (pointing down and +Z into room)
  const nY = -Math.cos(slopeAngle);
  const nZ = Math.sin(slopeAngle);
  const armLen = 0.14;

  // 1. Flush 45-degree steel wall flange plate + 4 hex anchor bolts + perpendicular boom + gusset brace
  // Local frame matches slopeGroup (rotation.x = -slopeAngle): local -Y points straight into the room, +Z runs up the slope
  const slopeAnchor = new THREE.Group();
  slopeAnchor.position.set(mountX, mountY, mountZ);
  slopeAnchor.rotation.x = -slopeAngle;
  wallGroup.add(slopeAnchor);

  const flange = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.016, 0.26), mat.darkMetal);
  flange.position.set(0, -0.01, 0);
  flange.castShadow = true;
  flange.receiveShadow = true;
  slopeAnchor.add(flange);

  const boltGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.014, 6);
  for (const bx of [-0.055, 0.055]) {
    for (const bz of [-0.095, 0.095]) {
      const bolt = new THREE.Mesh(boltGeo, mat.aluminum);
      bolt.position.set(bx, -0.02, bz);
      slopeAnchor.add(bolt);
    }
  }

  // Perpendicular steel boom arm extending inward from the 45-degree flange
  const boomArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, armLen, 0.036),
    mat.darkMetal
  );
  boomArm.position.set(0, -0.01 - armLen / 2, 0);
  boomArm.castShadow = true;
  slopeAnchor.add(boomArm);

  // Triangular gusset brace from upper flange to the boom arm
  const braceP1 = new THREE.Vector3(0, -0.012, 0.095);
  const braceP2 = new THREE.Vector3(0, -0.1, 0);
  const braceVec = new THREE.Vector3().subVectors(braceP2, braceP1);
  const brace = new THREE.Mesh(
    new THREE.BoxGeometry(0.024, braceVec.length(), 0.024),
    mat.darkMetal
  );
  brace.position.copy(braceP1).add(braceP2).multiplyScalar(0.5);
  brace.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    braceVec.clone().normalize()
  );
  brace.castShadow = true;
  slopeAnchor.add(brace);

  // 2. Vertical 5/8" (16mm) steel Baby Pin dropping straight down from the boom arm tip in world space
  const tipY = mountY + nY * armLen;
  const tipZ = mountZ + nZ * armLen;

  const tipBoss = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.044, 0.044), mat.darkMetal);
  tipBoss.position.set(mountX, tipY, tipZ);
  wallGroup.add(tipBoss);

  const babyPinLen = 0.065;
  const pinTopY = tipY - 0.022;
  const pinTipY = pinTopY - babyPinLen;
  const babyPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0095, 0.0095, babyPinLen, 12),
    mat.aluminum
  );
  babyPin.position.set(mountX, pinTopY - babyPinLen / 2, tipZ);
  babyPin.castShadow = true;
  wallGroup.add(babyPin);

  const pinCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.013, 0.013, 0.012, 12),
    mat.darkMetal
  );
  pinCollar.position.set(mountX, pinTopY - 0.016, tipZ);
  wallGroup.add(pinCollar);

  // 3. Swivel receiver, U-yoke & Bowens LED monolight (same design as truss fixtures)
  const pivotZ = tipZ;
  const pivotWorldY = pinTipY - 0.14;
  const pivotWorldPos = new THREE.Vector3(mountX, pivotWorldY, pivotZ);
  const frontZoneAim = new THREE.Vector3(-1.05, 1.1, 0.15);
  const toTarget = new THREE.Vector3().subVectors(frontZoneAim, pivotWorldPos);
  const horizDist = Math.hypot(toTarget.x, toTarget.z);
  const yawAngle = Math.atan2(toTarget.x, toTarget.z);
  const pitchAngle = Math.atan2(-toTarget.y, horizDist);

  const swivelGroup = new THREE.Group();
  swivelGroup.position.set(mountX, pinTipY, pivotZ);
  swivelGroup.rotation.y = yawAngle;
  wallGroup.add(swivelGroup);

  const receiverCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.019, 0.022, 0.072, 14),
    mat.darkMetal
  );
  receiverCup.position.set(0, 0.018, 0);
  swivelGroup.add(receiverCup);

  const receiverLock = new THREE.Mesh(
    new THREE.CylinderGeometry(0.005, 0.005, 0.045, 8),
    mat.aluminum
  );
  receiverLock.rotation.z = Math.PI / 2;
  receiverLock.position.set(0.024, 0.022, 0);
  swivelGroup.add(receiverLock);

  const receiverKnob = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.036, 0.014),
    mat.darkMetal
  );
  receiverKnob.position.set(0.046, 0.022, 0);
  swivelGroup.add(receiverKnob);

  // Heavy-duty U-yoke
  const yokeCrown = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.026, 0.034), mat.darkMetal);
  yokeCrown.position.set(0, -0.022, 0);
  yokeCrown.castShadow = true;
  swivelGroup.add(yokeCrown);

  for (const s of [-1, 1]) {
    const yokeArm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.145, 0.034), mat.darkMetal);
    yokeArm.position.set(s * 0.145, -0.088, 0);
    yokeArm.castShadow = true;
    swivelGroup.add(yokeArm);

    const tiltDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.02, 14),
      mat.aluminum
    );
    tiltDisc.rotation.z = Math.PI / 2;
    tiltDisc.position.set(s * 0.164, -0.14, 0);
    swivelGroup.add(tiltDisc);

    if (s === 1) {
      const tiltHandle = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.068, 0.018), mat.darkMetal);
      tiltHandle.position.set(0.18, -0.155, -0.018);
      tiltHandle.rotation.x = 0.5;
      swivelGroup.add(tiltHandle);
    }
  }

  // 4. Tilted Monolight Body + Bowens Speedring + 0.62x0.62m SQUARE Softbox
  const headPivot = new THREE.Group();
  headPivot.position.set(0, -0.14, 0);
  headPivot.rotation.x = pitchAngle;
  swivelGroup.add(headPivot);

  const lampBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.118, 0.28, 18),
    mat.darkMetal
  );
  lampBody.rotation.x = Math.PI / 2;
  lampBody.position.set(0, 0, -0.02);
  lampBody.castShadow = true;
  headPivot.add(lampBody);

  const speedRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.125, 0.125, 0.04, 18),
    mat.aluminum
  );
  speedRing.rotation.x = Math.PI / 2;
  speedRing.position.set(0, 0, 0.11);
  headPivot.add(speedRing);

  const backCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.082, 0.102, 0.055, 16),
    mat.aluminum
  );
  backCap.rotation.x = Math.PI / 2;
  backCap.position.set(0, 0, -0.175);
  headPivot.add(backCap);

  const rearHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.052, 0.008, 8, 16, Math.PI),
    mat.darkMetal
  );
  rearHandle.position.set(0, 0.095, -0.11);
  rearHandle.rotation.y = Math.PI / 2;
  headPivot.add(rearHandle);

  const squareHoodGeo = createRectangularFrustumGeoForwardZ(0.22, 0.22, 0.62, 0.62, 0.42);
  const hood = new THREE.Mesh(squareHoodGeo, [mat.softboxPlain, mat.softboxHood]);
  hood.position.set(0, 0, 0.33);
  hood.castShadow = true;
  headPivot.add(hood);

  const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(0.57, 0.57), mat.softboxDiffuser);
  diffuser.position.set(0, 0, 0.525);
  headPivot.add(diffuser);
  softboxParts.diffuserMeshes.push(diffuser);

  const forwardDir = toTarget.clone().normalize();
  softboxParts.wallSpotInfo = {
    pos: pivotWorldPos.clone().addScaledVector(forwardDir, 0.54),
    target: new THREE.Vector3(-1.05, 0.55, 0.15),
  };
}

/**
 * Minimalist modern matte-black suspended PA speakers oriented HORIZONTALLY (landscape)
 * with opaque full-face perforated steel mesh grille (no visible internal cones/horns),
 * mounted symmetrically over the front edge of the stage flanking the ceiling TV.
 */
function buildSuspendedPASpeakers(root, mat) {
  const paGroup = new THREE.Group();
  paGroup.name = 'SuspendedPASpeakers';
  root.add(paGroup);

  // Tapered trapezoidal horizontal cabinet silhouette in XY plane (narrower rear -X, taller front +X)
  // Extruded along Z (horizontal width = 0.56m)
  const cabShape = new THREE.Shape();
  cabShape.moveTo(-0.17, -0.13);
  cabShape.lineTo(0.17, -0.175);
  cabShape.lineTo(0.17, 0.175);
  cabShape.lineTo(-0.17, 0.13);
  cabShape.closePath();

  const cabWidth = 0.56;
  const cabGeo = new THREE.ExtrudeGeometry(cabShape, {
    depth: cabWidth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  // Center extrusion along Z so cabinet spans [-cabWidth/2, +cabWidth/2] horizontally
  cabGeo.translate(0, 0, -cabWidth / 2);

  function createHorizontalBlackPA() {
    const sp = new THREE.Group();

    // Vertical black steel ceiling mount pole & flange plate (stays upright while cabinet tilts)
    const ceilingOffsetY = HALL.height - 3.28;
    const yokeTopY = 0.23;
    const poleLen = Math.max(0.05, ceilingOffsetY - yokeTopY - 0.015);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.017, 0.017, poleLen, 10),
      mat.darkMetal
    );
    pole.position.set(0, yokeTopY + poleLen / 2, 0);
    sp.add(pole);

    const flange = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.16), mat.darkMetal);
    flange.position.set(0, ceilingOffsetY - 0.014, 0);
    sp.add(flange);

    // Wide horizontal U-yoke embracing the left & right ends of the landscape speaker
    const yokeBar = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, cabWidth + 0.09), mat.darkMetal);
    yokeBar.position.set(0, yokeTopY, 0);
    sp.add(yokeBar);

    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.25, 0.02), mat.darkMetal);
      arm.position.set(0, yokeTopY - 0.125, s * (cabWidth / 2 + 0.038));
      sp.add(arm);

      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 0.028, 10),
        mat.darkMetal
      );
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(0, 0, s * (cabWidth / 2 + 0.032));
      sp.add(bolt);
    }

    // Tilted horizontal matte-black cabinet + full-face opaque perforated steel mesh grille
    const cabPivot = new THREE.Group();
    cabPivot.rotation.z = -0.22; // angled subtly downward toward audience pews
    sp.add(cabPivot);

    const cabinet = new THREE.Mesh(cabGeo, mat.paCabinet);
    cabinet.castShadow = true;
    cabinet.receiveShadow = true;
    cabPivot.add(cabinet);

    // Full-face recessed matte-black perforated acoustic mesh grille (completely hides interior drivers)
    const grille = new THREE.Mesh(
      new THREE.BoxGeometry(0.014, 0.325, cabWidth - 0.025),
      mat.paGrille
    );
    grille.position.set(0.18, 0, 0);
    cabPivot.add(grille);

    return sp;
  }

  // Symmetrical pair of horizontal minimalist black PA speakers right over the front edge of the stage (x = -2.45),
  // flanking the centered ceiling-hung TV (z = 0.0) cleanly under the flat ceiling (bevelStartZ = -1.72)
  const leftPA = createHorizontalBlackPA();
  leftPA.position.set(-2.45, 3.28, 1.38);
  leftPA.rotation.y = -0.16;
  paGroup.add(leftPA);

  const rightPA = createHorizontalBlackPA();
  rightPA.position.set(-2.45, 3.28, -1.38);
  rightPA.rotation.y = 0.16;
  paGroup.add(rightPA);
}

function buildCeilingLEDs(root, mat) {
  const ledGroup = new THREE.Group();
  ledGroup.name = 'CeilingLEDs';
  root.add(ledGroup);

  const tubeMeshes = [];
  // All 4 utility ceiling LED battens aligned cleanly in ONE straight centerline along the hall (z = 0.0),
  // spaced cleanly clear of the stage-edge TV plate (x = -2.45) and 2m-offset truss (x = -0.42)
  const fixturePositions = [
    { x: -3.95, z: 0.0, len: 1.15 },
    { x: -1.45, z: 0.0, len: 1.05 },
    { x: 1.45, z: 0.0, len: 1.18 },
    { x: 3.75, z: 0.0, len: 1.18 },
  ];

  for (const fx of fixturePositions) {
    const g = new THREE.Group();
    g.position.set(fx.x, HALL.height - 0.032, fx.z);

    const housing = new THREE.Mesh(new THREE.BoxGeometry(fx.len + 0.08, 0.028, 0.09), mat.darkMetal);
    housing.position.y = 0.014;
    g.add(housing);

    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(fx.len, 0.028, 0.068), mat.ledTube);
    diffuser.position.y = -0.008;
    g.add(diffuser);
    tubeMeshes.push(diffuser);

    for (const s of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.094), mat.aluminum);
      cap.position.set(s * (fx.len / 2 + 0.02), 0.004, 0);
      g.add(cap);
    }

    ledGroup.add(g);
  }

  return {
    tubeMeshes,
    fixturePositions,
  };
}

function createSinglePew(mat, seedOffset = 0) {
  const pew = new THREE.Group();
  const width = 2.28;
  const seatHeight = 0.45;
  const seatDepth = 0.42;
  const legProfile = 0.032;

  // 1. Upholstered dark seat cushion
  const seat = new THREE.Mesh(new THREE.BoxGeometry(seatDepth, 0.055, width), mat.pewSeat);
  seat.position.set(0, seatHeight, 0);
  seat.castShadow = true;
  seat.receiveShadow = true;
  pew.add(seat);

  const seatTop = new THREE.Mesh(
    new THREE.BoxGeometry(seatDepth - 0.03, 0.016, width - 0.03),
    mat.pewSeat
  );
  seatTop.position.set(0, seatHeight + 0.031, 0);
  pew.add(seatTop);

  // 2. Continuous warm lacquered two-plank wooden backrest
  const backTilt = -0.17;
  const backGroup = new THREE.Group();
  backGroup.position.set(seatDepth / 2 + 0.035, seatHeight + 0.27, 0);
  backGroup.rotation.z = backTilt;

  const woodMat = mat.pewWood;
  const plankGeoUpper = new THREE.BoxGeometry(0.036, 0.165, width - 0.04);
  const plankGeoLower = new THREE.BoxGeometry(0.036, 0.155, width - 0.04);

  for (const geo of [plankGeoUpper, plankGeoLower]) {
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) + seedOffset * 0.17, uv.getY(i) + seedOffset * 0.23);
    }
    uv.needsUpdate = true;
  }

  const upperPlank = new THREE.Mesh(plankGeoUpper, woodMat);
  upperPlank.position.set(0, 0.095, 0);
  upperPlank.castShadow = true;
  upperPlank.receiveShadow = true;
  backGroup.add(upperPlank);

  const lowerPlank = new THREE.Mesh(plankGeoLower, woodMat);
  lowerPlank.position.set(0, -0.085, 0);
  lowerPlank.castShadow = true;
  lowerPlank.receiveShadow = true;
  backGroup.add(lowerPlank);

  // Outer left & right steel backrest uprights (cleanly framing ends)
  for (const pz of [-width / 2 + 0.018, width / 2 - 0.018]) {
    const endPost = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.44, 0.03), mat.pewMetal);
    endPost.position.set(0.004, -0.02, pz);
    endPost.castShadow = true;
    backGroup.add(endPost);
  }

  pew.add(backGroup);

  // 3. Three tubular steel leg frames (left end, center, right end)
  const legZs = [-width / 2 + 0.06, 0, width / 2 - 0.06];
  for (const lz of legZs) {
    // Front leg (-X side)
    const frontLeg = new THREE.Mesh(
      new THREE.BoxGeometry(legProfile, seatHeight, legProfile),
      mat.pewMetal
    );
    frontLeg.position.set(-seatDepth / 2 + 0.04, seatHeight / 2, lz);
    frontLeg.castShadow = true;
    pew.add(frontLeg);

    // Rear leg (+X side, slightly splayed back)
    const rearLeg = new THREE.Mesh(
      new THREE.BoxGeometry(legProfile, seatHeight + 0.02, legProfile),
      mat.pewMetal
    );
    rearLeg.position.set(seatDepth / 2 - 0.02, seatHeight / 2, lz);
    rearLeg.rotation.z = -0.08;
    rearLeg.castShadow = true;
    pew.add(rearLeg);

    // Under-seat rail connecting front & rear legs
    const topRail = new THREE.Mesh(
      new THREE.BoxGeometry(seatDepth - 0.02, legProfile, legProfile),
      mat.pewMetal
    );
    topRail.position.set(0.01, seatHeight - 0.038, lz);
    pew.add(topRail);

    // Lower side stretcher bar
    const lowRail = new THREE.Mesh(
      new THREE.BoxGeometry(seatDepth - 0.02, 0.022, 0.022),
      mat.pewMetal
    );
    lowRail.position.set(0.01, 0.14, lz);
    pew.add(lowRail);
  }

  // Long horizontal tie-bar connecting all 3 leg frames near the floor
  const longStretcher = new THREE.Mesh(
    new THREE.BoxGeometry(0.024, 0.024, width - 0.12),
    mat.pewMetal
  );
  longStretcher.position.set(0.04, 0.14, 0);
  pew.add(longStretcher);

  return pew;
}

function buildSeatingPews(root, mat) {
  const pewsGroup = new THREE.Group();
  pewsGroup.name = 'SeatingPews';
  root.add(pewsGroup);

  // Two columns (left +Z, right -Z) x 5 rows = 10 pews (first two rows closest to stage removed)
  const rows = 5;
  const firstRowX = 0.5;
  const rowSpacing = 0.96;
  const columnZs = [1.58, -1.58]; // ~0.88m center aisle, ~0.53m side margins

  let idx = 0;
  for (let r = 0; r < rows; r++) {
    const x = firstRowX + r * rowSpacing;
    for (let c = 0; c < columnZs.length; c++) {
      const pew = createSinglePew(mat, idx++);
      pew.position.set(x, 0.002, columnZs[c]);
      pewsGroup.add(pew);
    }
  }
}

function buildLightingRig(scene, root, softboxParts, ceilingParts, crossGlowParts) {
  // Subtle ambient hemisphere fill so dark charcoal plaster & green carpet stay rich, never pure crushed black
  const hemiLight = new THREE.HemisphereLight(0xdce6e0, 0x1e2620, 0.42);
  root.add(hemiLight);

  // Studio key directional light from upper front-left illuminating the pale birch cutaway shell & plinth
  const studioKey = new THREE.DirectionalLight(0xfff4e6, 1.35);
  studioKey.position.set(9.5, 11.5, 10.5);
  studioKey.castShadow = true;
  studioKey.shadow.mapSize.set(2048, 2048);
  studioKey.shadow.camera.near = 2;
  studioKey.shadow.camera.far = 34;
  studioKey.shadow.camera.left = -9.5;
  studioKey.shadow.camera.right = 9.5;
  studioKey.shadow.camera.top = 9.5;
  studioKey.shadow.camera.bottom = -9.5;
  studioKey.shadow.bias = -0.0004;
  studioKey.shadow.normalBias = 0.025;
  root.add(studioKey);

  // Subtle cool rim directional light from rear-right to separate the outer birch edges from the dark backdrop
  const studioRim = new THREE.DirectionalLight(0xcbd8e4, 0.36);
  studioRim.position.set(-8.0, 6.5, -9.0);
  root.add(studioRim);

  // Two real SpotLights emitted from the two truss softboxes converging on the center of the stage
  const softboxLights = [];
  const aimTarget = softboxParts.stageAimCenter || new THREE.Vector3(-4.05, 1.0, 0.0);

  softboxParts.lampPositions.forEach((pos) => {
    const spot = new THREE.SpotLight(0xfff1dc, 44, 16, Math.PI / 3.1, 0.65, 1.45);
    spot.position.copy(pos);
    spot.target.position.set(aimTarget.x, 0.72, aimTarget.z);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.0006;
    spot.shadow.normalBias = 0.02;
    spot.userData.baseIntensity = 44;
    root.add(spot);
    root.add(spot.target);
    softboxLights.push(spot);
  });

  // Real SpotLight emitted from the wall-mounted square softbox toward the empty zone before the stage
  if (softboxParts.wallSpotInfo) {
    const wallSpot = new THREE.SpotLight(0xfff1dc, 38, 16, Math.PI / 3.1, 0.65, 1.45);
    wallSpot.position.copy(softboxParts.wallSpotInfo.pos);
    wallSpot.target.position.copy(softboxParts.wallSpotInfo.target);
    wallSpot.castShadow = true;
    wallSpot.shadow.mapSize.set(1024, 1024);
    wallSpot.shadow.bias = -0.0006;
    wallSpot.shadow.normalBias = 0.02;
    wallSpot.userData.baseIntensity = 38;
    root.add(wallSpot);
    root.add(wallSpot.target);
    softboxLights.push(wallSpot);
  }

  // Overhead ceiling LED point lights aligned directly beneath the straight centerline of LED fixtures
  const ceilingLights = [];
  const ceilingLightCoords = [
    { x: -3.95, y: HALL.height - 0.22, z: 0.0, intensity: 9.0 },
    { x: -1.45, y: HALL.height - 0.22, z: 0.0, intensity: 11.5 },
    { x: 1.45, y: HALL.height - 0.22, z: 0.0, intensity: 12.5 },
    { x: 3.75, y: HALL.height - 0.22, z: 0.0, intensity: 11.5 },
  ];

  for (const cl of ceilingLightCoords) {
    const pt = new THREE.PointLight(0xf6f8fc, cl.intensity, 13.5, 1.6);
    pt.position.set(cl.x, cl.y, cl.z);
    pt.userData.baseIntensity = cl.intensity;
    root.add(pt);
    ceilingLights.push(pt);
  }

  // Subtle warm-neutral grazing light dedicated to the architectural cross on the dark back wall
  const crossLight = new THREE.PointLight(0xdce8e0, 2.8, 3.6, 1.8);
  crossLight.position.set(
    crossGlowParts.crossPosition.x + 0.35,
    crossGlowParts.crossPosition.y + 0.15,
    crossGlowParts.crossPosition.z
  );
  root.add(crossLight);

  return {
    hemiLight,
    studioKey,
    studioRim,
    softboxLights,
    ceilingLights,
    crossLight,
  };
}

export const hall1Definition = {
  id: 'hall-1',
  name: 'Камерный зал',
  shortName: 'Зал 1',
  subtitle: 'Архитектурный разрез · масштаб 1:1',
  meta: '10.8×6.5×3.6 м · сцена, ферма, скамьи',
  badge: '01',
  iconType: 'chamber',
  hasWindows: false,
  hasLedScreen: false,
  hasHdri: false,
  hasDmxConsole: false,
  fogDensity: 0.022,
  cameraBounds: {
    xMin: -5.0,
    xMax: 5.0,
    zMin: -2.9,
    zMax: 2.9,
    yMin: 0.65,
    yMaxAud: 3.35,
    yMaxBs: 3.35,
    prosceniumX: -5.4,
  },
  controls: {
    minDistance: 1.6,
    maxDistance: 28,
  },
  defaultPreset: 'hero',
  cameraPresets: {
    hero: {
      label: '3D-модель',
      pos: new THREE.Vector3(12.2, 2.55, 11.9),
      target: new THREE.Vector3(-0.2, 1.32, -0.25),
      fov: 33,
    },
    cam1: {
      label: 'Камера 1',
      pos: new THREE.Vector3(4.85, 1.86, 0.0),
      target: new THREE.Vector3(-3.4, 1.82, 0.0),
      fov: 38,
    },
    cam2: {
      label: 'Камера 2',
      pos: new THREE.Vector3(2.45, 1.98, -2.94),
      target: new THREE.Vector3(-3.65, 1.78, 0.12),
      fov: 45,
    },
    cam3: {
      label: 'Камера 3',
      pos: new THREE.Vector3(2.8, 1.88, 2.55),
      target: new THREE.Vector3(-4.1, 1.65, 0.0),
      fov: 35,
    },
    cam4: {
      label: 'Камера 4',
      pos: new THREE.Vector3(-0.65, 3.02, 0.0),
      target: new THREE.Vector3(-4.3, 1.45, 0.0),
      fov: 50,
    },
  },
  animationShots: [
    {
      id: 'crane_left',
      label: 'Кран слева',
      duration: 7.0,
      type: 'crane',
      fromPos: [2.4, 1.3, 2.55],
      toPos: [0.8, 2.75, 2.05],
      arcOffset: [0.25, 0.25, 0.2],
      fromTarget: [-3.6, 1.55, -0.25],
      toTarget: [-4.05, 1.55, 0.1],
      fromFov: 40,
      toFov: 38,
    },
    {
      id: 'truss_front',
      label: 'Ферма',
      duration: 4.5,
      type: 'static',
      fromPos: [-0.65, 3.02, 0.0],
      toPos: [-0.65, 3.02, 0.0],
      fromTarget: [-4.3, 1.45, 0.0],
      toTarget: [-4.3, 1.45, 0.0],
      fromFov: 50,
      toFov: 50,
    },
    {
      id: 'dolly_rear',
      label: 'Тележка сзади',
      duration: 7.0,
      type: 'dolly',
      fromPos: [4.85, 1.86, -1.75],
      toPos: [4.85, 1.86, 1.75],
      fromTarget: [-3.5, 1.65, 0.25],
      toTarget: [-3.5, 1.65, -0.25],
      fromFov: 40,
      toFov: 40,
    },
    {
      id: 'crane_right',
      label: 'Кран справа (дальний)',
      duration: 7.5,
      type: 'crane',
      fromPos: [4.1, 1.25, -2.75],
      toPos: [2.25, 2.85, -1.75],
      arcOffset: [0.3, 0.25, -0.25],
      fromTarget: [-3.6, 1.5, 0.25],
      toTarget: [-4.05, 1.55, -0.15],
      fromFov: 43,
      toFov: 39,
    },
  ],
  build(scene) {
    const built = buildWorshipHallScene(scene);
    const { root, lights, materials, leftWallGroup } = built;

    return {
      root,
      lights,
      materials,
      applyState({ lightMode = 'stage' }) {
        const stageOn = lightMode === 'both' || lightMode === 'stage';
        const houseOn = lightMode === 'both' || lightMode === 'house';

        let exposure = 1.08;
        let envIntensity = 0.34;
        let hemi = 0.44;
        let studioKey = 1.38;
        let studioRim = 0.38;
        let softboxMult = 1.0;
        let ceilingMult = 1.0;
        let crossMult = 1.0;

        if (lightMode === 'stage') {
          exposure = 0.98;
          envIntensity = 0.18;
          hemi = 0.18;
          studioKey = 0.52;
          studioRim = 0.24;
          softboxMult = 1.45;
          ceilingMult = 0;
          crossMult = 1.8;
        } else if (lightMode === 'house') {
          exposure = 1.14;
          envIntensity = 0.45;
          hemi = 0.62;
          studioKey = 1.45;
          studioRim = 0.44;
          softboxMult = 0;
          ceilingMult = 1.35;
          crossMult = 0;
        }

        lights.hemiLight.intensity = hemi;
        lights.studioKey.intensity = studioKey;
        lights.studioRim.intensity = studioRim;

        lights.softboxLights.forEach((spot) => {
          const base = spot.userData.baseIntensity || 44;
          spot.visible = stageOn;
          spot.intensity = stageOn ? base * softboxMult : 0;
        });
        materials.softboxDiffuser.emissiveIntensity = stageOn ? 2.2 * softboxMult : 0.04;

        lights.ceilingLights.forEach((pt) => {
          pt.visible = houseOn;
          pt.intensity = houseOn ? pt.userData.baseIntensity * ceilingMult : 0;
        });
        materials.ledTube.emissiveIntensity = houseOn
          ? 3.4 * Math.max(0.45, ceilingMult)
          : 0.06;

        lights.crossLight.visible = stageOn;
        lights.crossLight.intensity = stageOn ? 2.8 * crossMult : 0;
        materials.crossGlow.emissiveIntensity = stageOn ? 0.9 * crossMult : 0.0;

        return { exposure, envIntensity };
      },
      updateVisibility(camPos) {
        if (leftWallGroup) {
          leftWallGroup.visible =
            camPos.z < HALL.width / 2 - 0.02 &&
            camPos.x < HALL.length / 2 + 0.15 &&
            camPos.y < HALL.height + 0.1;
        }
      },
      dispose() {
        disposeObject3D(root);
      },
    };
  },
};
