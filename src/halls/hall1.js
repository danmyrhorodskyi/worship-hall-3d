import * as THREE from 'three';
import { computeCutawayVisibility } from '../utils/cutaway.js';
import {
  applyRgbwToColor,
  buildFreeColorLedParFixture,
  kelvinToColor,
} from '../utils/fixtures.js';
import { disposeObject3D, optimizeStaticMeshes } from '../utils/optimize.js';
import {
  createBirchPlywoodTextures,
  createBoothScreenTextures,
  createCarpetTextures,
  createDarkWallTexture,
  createFreeColorBadgeTexture,
  createFreeColorLedFaceTexture,
  createPewWoodTextures,
  createSoftboxHoodTexture,
  createSpeakerGrilleTexture,
  createStageCurtainTextures,
  createStudioFloorTexture,
  createTvStandbyTexture,
} from '../textures.js';

/**
 * Hall interior dimensions (meters)
 * X-axis: -9.0 (stage back wall) -> +9.0 (rear entrance wall)
 * Z-axis: -3.25 (solid far long wall) -> +3.25 (left long wall with two single doors)
 * Y-axis: 0 (floor) -> 3.60 (flat ceiling), with symmetric roof bevels outside ±1.72
 */
export const HALL = {
  length: 18.0,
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
  const curtainTex = createStageCurtainTextures();
  const freeColorFaceTex = createFreeColorLedFaceTexture();
  const freeColorBadgeTex = createFreeColorBadgeTexture();
  const tvStandbyTex = createTvStandbyTexture();
  const boothScreenTex = createBoothScreenTextures();

  // Dynamic 16:9 canvas texture driven by the booth FreeShow laptop
  const tvFreeshowCanvas = document.createElement('canvas');
  tvFreeshowCanvas.width = 1024;
  tvFreeshowCanvas.height = 576;
  const tvFreeshowTex = new THREE.CanvasTexture(tvFreeshowCanvas);
  tvFreeshowTex.colorSpace = THREE.SRGBColorSpace;
  tvFreeshowTex.wrapS = THREE.ClampToEdgeWrapping;
  tvFreeshowTex.wrapT = THREE.ClampToEdgeWrapping;
  tvFreeshowTex.anisotropy = 8;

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
    doorLeaf: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0x7c5b42,
      roughness: 0.56,
      metalness: 0.04,
    }),
    doorPanelInset: new THREE.MeshStandardMaterial({
      map: birchTex.map,
      color: 0x674a35,
      roughness: 0.62,
      metalness: 0.04,
    }),
    doorFrame: new THREE.MeshStandardMaterial({
      color: 0x24211e,
      roughness: 0.52,
      metalness: 0.18,
    }),
    curtain: new THREE.MeshPhysicalMaterial({
      map: curtainTex.map,
      bumpMap: curtainTex.bumpMap,
      bumpScale: 0.008,
      roughnessMap: curtainTex.roughnessMap,
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.0,
      sheen: 0.72,
      sheenRoughness: 0.58,
      sheenColor: new THREE.Color(0x4c535a),
      vertexColors: true,
      side: THREE.DoubleSide,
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
    softboxTrussDiffuser: new THREE.MeshStandardMaterial({
      color: 0x484b4f,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.52,
      envMapIntensity: 0.15,
      side: THREE.DoubleSide,
    }),
    softboxWallDiffuser: new THREE.MeshStandardMaterial({
      color: 0x484b4f,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.52,
      envMapIntensity: 0.15,
      side: THREE.DoubleSide,
    }),
    ledTube: new THREE.MeshStandardMaterial({
      color: 0x42464b,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.45,
      envMapIntensity: 0.12,
    }),
    crossMetal: new THREE.MeshStandardMaterial({
      color: 0x26292a,
      roughness: 0.34,
      metalness: 0.78,
    }),
    crossGlow: new THREE.MeshStandardMaterial({
      color: 0x1a1d1f,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.45,
      envMapIntensity: 0.08,
    }),
    freeColorBadge: new THREE.MeshStandardMaterial({
      map: freeColorBadgeTex,
      color: 0xffffff,
      roughness: 0.45,
      metalness: 0.05,
    }),
    tvBezel: new THREE.MeshStandardMaterial({
      color: 0x121315,
      roughness: 0.38,
      metalness: 0.45,
    }),
    tvOffMat: new THREE.MeshStandardMaterial({
      color: 0x151416,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.12,
      metalness: 0.28,
    }),
    tvStandbyMat: new THREE.MeshStandardMaterial({
      map: tvStandbyTex,
      emissiveMap: tvStandbyTex,
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      roughness: 0.62,
      metalness: 0.04,
    }),
    tvFreeshowMat: new THREE.MeshStandardMaterial({
      map: tvFreeshowTex,
      emissiveMap: tvFreeshowTex,
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.92,
      roughness: 0.42,
      metalness: 0.06,
    }),
    tvHoleMat: new THREE.MeshBasicMaterial({
      color: 0x000000,
      opacity: 0,
      transparent: false,
      blending: THREE.NoBlending,
      fog: false,
      toneMapped: false,
      side: THREE.FrontSide,
    }),
    boothDeskTop: new THREE.MeshStandardMaterial({
      color: 0x1c1f22,
      roughness: 0.72,
      metalness: 0.1,
    }),
    studioFloor: new THREE.MeshStandardMaterial({
      map: studioFloorTex,
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.04,
    }),
  };

  // Per-station screen/panel materials so hovering highlights each device cleanly
  const boothScreenMats = {};
  for (const key of ['freeshow', 'lighting', 'atem', 'multiview', 'ytmusic', 'x32']) {
    const tex = boothScreenTex[key];
    const isX32 = key === 'x32';
    boothScreenMats[key] = new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: isX32 ? 0.34 : 0.82,
      roughness: isX32 ? 0.48 : 0.24,
      metalness: isX32 ? 0.18 : 0.08,
    });
  }

  // Per-fixture unique emissive materials for the 4 Free Color RGBW LED PARs
  const freeColorFaceMats = Array.from({ length: 4 }, () =>
    new THREE.MeshStandardMaterial({
      map: freeColorFaceTex,
      emissiveMap: freeColorFaceTex,
      color: 0x383c42,
      emissive: 0x000000,
      emissiveIntensity: 0.0,
      roughness: 0.24,
      metalness: 0.22,
    })
  );

  // 1. Studio backdrop floor plane (receives shadow from diorama plinth)
  const studioFloor = new THREE.Mesh(new THREE.CircleGeometry(48, 64), materials.studioFloor);
  studioFloor.rotation.x = -Math.PI / 2;
  studioFloor.position.y = -(HALL.plinthHeight + 0.08);
  studioFloor.receiveShadow = true;
  root.add(studioFloor);

  // 2. Architectural 4-Wall + Roof Smart Cutaway Shell, Doors & Stepped Birch Plinth
  const { wallNegX, wallPosX, wallNegZ, wallPosZ, roofGroup } = buildDioramaShell(root, materials);

  // 3. Curved Two-Step Stage & Floor Monitors (floor-resting inside root)
  buildCurvedStage(root, materials);
  buildStageMonitors(root, materials);

  // 4. Stage Back Wall Details: Realistic Pleated Drapery & Cross (wallNegX) + Ceiling-Suspended TV (roofGroup)
  const { curtainGroup, crossGlowParts, tvPanel, tvInfo } = buildStageBackFeatures(
    wallNegX,
    materials,
    roofGroup
  );

  // 5. Four Free Color RGBW LED PARs (2 ceiling-mounted inside roofGroup + 2 floor-standing on stage) aimed at cross center
  const crossAimCenter = new THREE.Vector3(crossGlowParts.crossPosition.x, 2.08, 0.0);
  const freeColorTips = buildChamberFreeColorLeds(
    root,
    roofGroup,
    materials,
    freeColorFaceMats,
    crossAimCenter
  );

  // 6. Overhead Rigging: Truss, Bi-Color Softboxes, PA Speakers (roofGroup) + Wall-Mounted Softbox (wallNegZ)
  const softboxParts = buildOverheadTrussAndSoftboxes(roofGroup, materials);
  buildWallMountedSquareSoftbox(wallNegZ, materials, softboxParts);
  buildSuspendedPASpeakers(roofGroup, materials);

  // 7. Ceiling Linear LED Batten Lights (roofGroup)
  const ceilingParts = buildCeilingLEDs(roofGroup, materials);

  // 8. Two Columns x 10 Rows = 20 Detailed Wooden & Metal Pews
  buildSeatingPews(root, materials);

  // 9. Clean Raised Rear FOH Sound/Media Booth with ONLY the 6 interactive clickable stations
  const { boothInteractiveGroup, boothStations } = buildRearBooth(
    root,
    materials,
    boothScreenMats
  );

  // Merge static meshes inside each dynamic wall/roof group independently, preserving curtain vertex colors, swappable TV panel, and raycastable booth stations
  optimizeStaticMeshes(wallNegX, [curtainGroup]);
  optimizeStaticMeshes(wallPosX, []);
  optimizeStaticMeshes(wallNegZ, []);
  optimizeStaticMeshes(wallPosZ, []);
  optimizeStaticMeshes(roofGroup, [tvPanel]);
  optimizeStaticMeshes(root, [
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
    tvPanel,
    boothInteractiveGroup,
  ]);

  // 10. Studio & Interior Lighting Rig
  const lights = buildLightingRig(
    scene,
    root,
    softboxParts,
    ceilingParts,
    crossGlowParts,
    freeColorTips,
    crossAimCenter,
    tvInfo
  );

  const ledMeta = {
    screenX: tvInfo.tvX,
    screenCenterY: tvInfo.tvY,
    screenW: tvInfo.screenW,
    screenH: tvInfo.screenH,
    displayMesh: tvPanel,
  };

  return {
    root,
    lights,
    materials,
    freeColorFaceMats,
    softboxParts,
    ceilingParts,
    crossGlowParts,
    ledMeta,
    boothInteractiveGroup,
    boothStations,
    boothScreenMats,
    boothScreenTex,
    tvFreeshowCanvas,
    tvFreeshowTex,
    wallNegX,
    wallPosX,
    wallNegZ,
    wallPosZ,
    roofGroup,
  };
}

function buildDioramaShell(root, mat) {
  const {
    length: L,
    width: W,
    height: H,
    eaveHeight: EH,
    bevelStartZ: BZ,
    wallThick: T,
    plinthHeight: PH,
    plinthOverhang: PO,
  } = HALL;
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

  // Inner floor slab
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

  // Shared symmetric gable/chamfer cross-section polygon for end walls (-X and +X)
  const endOuterShape = new THREE.Shape();
  endOuterShape.moveTo(-(halfW + T), 0);
  endOuterShape.lineTo(halfW + T, 0);
  endOuterShape.lineTo(halfW + T, EH + 0.06);
  endOuterShape.lineTo(-BZ, H + T);
  endOuterShape.lineTo(BZ, H + T);
  endOuterShape.lineTo(-(halfW + T), EH + 0.06);
  endOuterShape.closePath();

  const endInnerShape = new THREE.Shape();
  endInnerShape.moveTo(-halfW, 0);
  endInnerShape.lineTo(halfW, 0);
  endInnerShape.lineTo(halfW, EH);
  endInnerShape.lineTo(-BZ, H);
  endInnerShape.lineTo(BZ, H);
  endInnerShape.lineTo(-halfW, EH);
  endInnerShape.closePath();

  function buildNormalizedEndInnerGeo(rotY) {
    const g = new THREE.ShapeGeometry(endInnerShape);
    g.rotateY(rotY);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, (pos.getZ(i) + halfW) / W, pos.getY(i) / H);
    }
    uv.needsUpdate = true;
    return g;
  }

  // A. wallNegX — Solid Stage Back Wall (X = -halfL, thickness T outward toward -X)
  const wallNegX = new THREE.Group();
  wallNegX.name = 'Hall1WallNegX';
  shellGroup.add(wallNegX);

  const backWallGeo = new THREE.ExtrudeGeometry(endOuterShape, {
    depth: T,
    bevelEnabled: false,
  });
  backWallGeo.rotateY(Math.PI / 2);
  const backWall = new THREE.Mesh(backWallGeo, mat.exteriorShell);
  backWall.position.set(-halfL - T, 0, 0);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  wallNegX.add(backWall);

  const backInner = new THREE.Mesh(buildNormalizedEndInnerGeo(Math.PI / 2), mat.interiorWall);
  backInner.position.set(-halfL + 0.005, 0, 0);
  backInner.receiveShadow = true;
  wallNegX.add(backInner);

  // Reusable solid architectural single door (0.90 x 2.08m default), interior face pointing local +Z
  function buildSingleDoor(width = 0.9, height = 2.08, wallThick = T) {
    const group = new THREE.Group();
    const jambT = 0.048;
    const frameD = wallThick + 0.016;
    const trimW = 0.06;
    const trimD = 0.016;

    // Dark metal threshold plate across doorway bottom
    const threshold = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.012, wallThick + 0.02),
      mat.darkMetal
    );
    threshold.position.set(0, 0.006, 0);
    threshold.receiveShadow = true;
    group.add(threshold);

    // Full-depth jambs & header spanning wall thickness
    const header = new THREE.Mesh(new THREE.BoxGeometry(width, jambT, frameD), mat.doorFrame);
    header.position.set(0, height - jambT / 2, 0);
    header.castShadow = true;
    header.receiveShadow = true;
    group.add(header);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(jambT, height, frameD), mat.doorFrame);
      jamb.position.set(side * (width / 2 - jambT / 2), height / 2, 0);
      jamb.castShadow = true;
      jamb.receiveShadow = true;
      group.add(jamb);
    }

    // Architrave casing trim on BOTH interior (+Z) and exterior (-Z) wall faces
    for (const face of [-1, 1]) {
      const tz = face * (wallThick / 2 + 0.012);
      const topTrim = new THREE.Mesh(
        new THREE.BoxGeometry(width + trimW * 2 - 0.02, trimW, trimD),
        mat.doorFrame
      );
      topTrim.position.set(0, height + trimW / 2 - 0.015, tz);
      topTrim.castShadow = true;
      group.add(topTrim);

      for (const side of [-1, 1]) {
        const sideTrim = new THREE.Mesh(
          new THREE.BoxGeometry(trimW, height + 0.005, trimD),
          mat.doorFrame
        );
        sideTrim.position.set(side * (width / 2 + trimW / 2 - 0.018), height / 2, tz);
        sideTrim.castShadow = true;
        group.add(sideTrim);
      }
    }

    // Solid door leaf recessed slightly toward exterior (-Z)
    const leafW = width - jambT * 2;
    const leafH = height - jambT - 0.014;
    const leafZ = 0.02;
    const leafThick = 0.048;
    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(leafW, leafH, leafThick),
      mat.doorLeaf
    );
    leaf.position.set(0, 0.012 + leafH / 2, leafZ);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    group.add(leaf);

    // Subtle recessed two-panel architectural molding on both faces
    const panelSpecs = [
      { y: 1.44, h: 0.78 },
      { y: 0.56, h: 0.62 },
    ];
    for (const face of [-1, 1]) {
      const pz = leafZ + face * (leafThick / 2 + 0.004);
      for (const spec of panelSpecs) {
        const inset = new THREE.Mesh(
          new THREE.BoxGeometry(leafW - 0.16, spec.h, 0.008),
          mat.doorPanelInset
        );
        inset.position.set(0, spec.y, pz);
        inset.receiveShadow = true;
        group.add(inset);

        const railTop = new THREE.Mesh(
          new THREE.BoxGeometry(leafW - 0.14, 0.018, 0.012),
          mat.doorFrame
        );
        railTop.position.set(0, spec.y + spec.h / 2 + 0.004, pz);
        group.add(railTop);

        const railBot = new THREE.Mesh(
          new THREE.BoxGeometry(leafW - 0.14, 0.018, 0.012),
          mat.doorFrame
        );
        railBot.position.set(0, spec.y - spec.h / 2 - 0.004, pz);
        group.add(railBot);
      }
    }

    // Brushed-aluminum bottom kickplate on interior (+Z) face
    const kick = new THREE.Mesh(
      new THREE.BoxGeometry(leafW - 0.06, 0.15, 0.006),
      mat.aluminum
    );
    kick.position.set(0, 0.09, leafZ + leafThick / 2 + 0.004);
    group.add(kick);

    // Three dark-metal barrel hinges on hinge edge (+X)
    const hingeX = leafW / 2 - 0.002;
    for (const hy of [0.34, 1.04, 1.74]) {
      const hinge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, 0.085, 8),
        mat.darkMetal
      );
      hinge.position.set(hingeX, hy, leafZ + leafThick / 2 + 0.008);
      group.add(hinge);
    }

    // Brushed-aluminum escutcheon plate + lever handle on BOTH interior (+Z) and exterior (-Z) faces
    const lockX = -leafW / 2 + 0.105;
    const lockY = 1.0;
    for (const face of [-1, 1]) {
      const baseZ = leafZ + face * (leafThick / 2);
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.165, 0.01),
        mat.aluminum
      );
      plate.position.set(lockX, lockY, baseZ + face * 0.006);
      group.add(plate);

      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0085, 0.0085, 0.034, 8),
        mat.aluminum
      );
      neck.rotation.x = Math.PI / 2;
      neck.position.set(lockX, lockY + 0.022, baseZ + face * 0.024);
      group.add(neck);

      const lever = new THREE.Mesh(
        new THREE.BoxGeometry(0.115, 0.018, 0.02),
        mat.aluminum
      );
      lever.position.set(lockX + 0.048, lockY + 0.022, baseZ + face * 0.04);
      group.add(lever);
    }

    return group;
  }

  // Matching architectural double door (1.56 x 2.08m default), interior face pointing local +Z
  function buildDoubleDoor(width = 1.56, height = 2.08, wallThick = T) {
    const group = new THREE.Group();
    const jambT = 0.048;
    const frameD = wallThick + 0.016;
    const trimW = 0.06;
    const trimD = 0.016;
    const centerGap = 0.012;

    const threshold = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.012, wallThick + 0.02),
      mat.darkMetal
    );
    threshold.position.set(0, 0.006, 0);
    threshold.receiveShadow = true;
    group.add(threshold);

    const header = new THREE.Mesh(new THREE.BoxGeometry(width, jambT, frameD), mat.doorFrame);
    header.position.set(0, height - jambT / 2, 0);
    header.castShadow = true;
    header.receiveShadow = true;
    group.add(header);

    for (const side of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(jambT, height, frameD), mat.doorFrame);
      jamb.position.set(side * (width / 2 - jambT / 2), height / 2, 0);
      jamb.castShadow = true;
      jamb.receiveShadow = true;
      group.add(jamb);
    }

    for (const face of [-1, 1]) {
      const tz = face * (wallThick / 2 + 0.012);
      const topTrim = new THREE.Mesh(
        new THREE.BoxGeometry(width + trimW * 2 - 0.02, trimW, trimD),
        mat.doorFrame
      );
      topTrim.position.set(0, height + trimW / 2 - 0.015, tz);
      topTrim.castShadow = true;
      group.add(topTrim);

      for (const side of [-1, 1]) {
        const sideTrim = new THREE.Mesh(
          new THREE.BoxGeometry(trimW, height + 0.005, trimD),
          mat.doorFrame
        );
        sideTrim.position.set(side * (width / 2 + trimW / 2 - 0.018), height / 2, tz);
        sideTrim.castShadow = true;
        group.add(sideTrim);
      }
    }

    const leafW = (width - jambT * 2 - centerGap) / 2;
    const leafH = height - jambT - 0.014;
    const leafZ = 0.02;
    const leafThick = 0.048;
    const panelSpecs = [
      { y: 1.44, h: 0.78 },
      { y: 0.56, h: 0.62 },
    ];

    for (const side of [-1, 1]) {
      const leafX = side * (leafW / 2 + centerGap / 2);
      const leaf = new THREE.Mesh(
        new THREE.BoxGeometry(leafW, leafH, leafThick),
        mat.doorLeaf
      );
      leaf.position.set(leafX, 0.012 + leafH / 2, leafZ);
      leaf.castShadow = true;
      leaf.receiveShadow = true;
      group.add(leaf);

      for (const face of [-1, 1]) {
        const pz = leafZ + face * (leafThick / 2 + 0.004);
        for (const spec of panelSpecs) {
          const inset = new THREE.Mesh(
            new THREE.BoxGeometry(leafW - 0.16, spec.h, 0.008),
            mat.doorPanelInset
          );
          inset.position.set(leafX, spec.y, pz);
          inset.receiveShadow = true;
          group.add(inset);

          const railTop = new THREE.Mesh(
            new THREE.BoxGeometry(leafW - 0.14, 0.018, 0.012),
            mat.doorFrame
          );
          railTop.position.set(leafX, spec.y + spec.h / 2 + 0.004, pz);
          group.add(railTop);

          const railBot = new THREE.Mesh(
            new THREE.BoxGeometry(leafW - 0.14, 0.018, 0.012),
            mat.doorFrame
          );
          railBot.position.set(leafX, spec.y - spec.h / 2 - 0.004, pz);
          group.add(railBot);
        }
      }

      const kick = new THREE.Mesh(
        new THREE.BoxGeometry(leafW - 0.06, 0.15, 0.006),
        mat.aluminum
      );
      kick.position.set(leafX, 0.09, leafZ + leafThick / 2 + 0.004);
      group.add(kick);

      const hingeX = side * (leafW + centerGap / 2 - 0.002);
      for (const hy of [0.34, 1.04, 1.74]) {
        const hinge = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.085, 8),
          mat.darkMetal
        );
        hinge.position.set(hingeX, hy, leafZ + leafThick / 2 + 0.008);
        group.add(hinge);
      }

      const lockX = side * (centerGap / 2 + 0.095);
      const lockY = 1.0;
      for (const face of [-1, 1]) {
        const baseZ = leafZ + face * (leafThick / 2);
        const plate = new THREE.Mesh(
          new THREE.BoxGeometry(0.036, 0.165, 0.01),
          mat.aluminum
        );
        plate.position.set(lockX, lockY, baseZ + face * 0.006);
        group.add(plate);

        const neck = new THREE.Mesh(
          new THREE.CylinderGeometry(0.0085, 0.0085, 0.034, 8),
          mat.aluminum
        );
        neck.rotation.x = Math.PI / 2;
        neck.position.set(lockX, lockY + 0.022, baseZ + face * 0.024);
        group.add(neck);

        const lever = new THREE.Mesh(
          new THREE.BoxGeometry(0.115, 0.018, 0.02),
          mat.aluminum
        );
        lever.position.set(lockX + side * 0.048, lockY + 0.022, baseZ + face * 0.04);
        group.add(lever);
      }
    }

    // Vertical center astragal strip sealing the meeting seam on both faces
    for (const face of [-1, 1]) {
      const astragal = new THREE.Mesh(
        new THREE.BoxGeometry(0.026, leafH, 0.012),
        mat.doorFrame
      );
      astragal.position.set(0, 0.012 + leafH / 2, leafZ + face * (leafThick / 2 + 0.005));
      group.add(astragal);
    }

    return group;
  }

  const doorW = 0.9;
  const doorH = 2.08;
  const rearDoorW = 1.56;

  // B. wallPosX — Solid Rear Entrance Wall (X = +halfL, thickness T outward toward +X) with DOUBLE door past booth
  const wallPosX = new THREE.Group();
  wallPosX.name = 'Hall1WallPosX';
  shellGroup.add(wallPosX);

  const rearDoorZ = 1.52; // opening Z in [0.74, 2.30], trim [0.68, 2.36], clear of booth (+0.44) & roof bevel

  const rearOuterShape = new THREE.Shape();
  rearOuterShape.moveTo(-(halfW + T), 0);
  rearOuterShape.lineTo(rearDoorZ - rearDoorW / 2, 0);
  rearOuterShape.lineTo(rearDoorZ - rearDoorW / 2, doorH);
  rearOuterShape.lineTo(rearDoorZ + rearDoorW / 2, doorH);
  rearOuterShape.lineTo(rearDoorZ + rearDoorW / 2, 0);
  rearOuterShape.lineTo(halfW + T, 0);
  rearOuterShape.lineTo(halfW + T, EH + 0.06);
  rearOuterShape.lineTo(-BZ, H + T);
  rearOuterShape.lineTo(BZ, H + T);
  rearOuterShape.lineTo(-(halfW + T), EH + 0.06);
  rearOuterShape.closePath();

  const rearInnerShape = new THREE.Shape();
  rearInnerShape.moveTo(-halfW, 0);
  rearInnerShape.lineTo(rearDoorZ - rearDoorW / 2, 0);
  rearInnerShape.lineTo(rearDoorZ - rearDoorW / 2, doorH);
  rearInnerShape.lineTo(rearDoorZ + rearDoorW / 2, doorH);
  rearInnerShape.lineTo(rearDoorZ + rearDoorW / 2, 0);
  rearInnerShape.lineTo(halfW, 0);
  rearInnerShape.lineTo(halfW, EH);
  rearInnerShape.lineTo(-BZ, H);
  rearInnerShape.lineTo(BZ, H);
  rearInnerShape.lineTo(-halfW, EH);
  rearInnerShape.closePath();

  const rearWallGeo = new THREE.ExtrudeGeometry(rearOuterShape, {
    depth: T,
    bevelEnabled: false,
  });
  rearWallGeo.rotateY(-Math.PI / 2);
  const rearWall = new THREE.Mesh(rearWallGeo, mat.exteriorShell);
  rearWall.position.set(halfL + T, 0, 0);
  rearWall.castShadow = true;
  rearWall.receiveShadow = true;
  wallPosX.add(rearWall);

  const rearInnerGeo = new THREE.ShapeGeometry(rearInnerShape);
  rearInnerGeo.rotateY(-Math.PI / 2);
  const rPos = rearInnerGeo.attributes.position;
  const rUv = rearInnerGeo.attributes.uv;
  for (let i = 0; i < rPos.count; i++) {
    rUv.setXY(i, (rPos.getZ(i) + halfW) / W, rPos.getY(i) / H);
  }
  rUv.needsUpdate = true;
  const rearInner = new THREE.Mesh(rearInnerGeo, mat.interiorWall);
  rearInner.position.set(halfL - 0.005, 0, 0);
  rearInner.receiveShadow = true;
  wallPosX.add(rearInner);

  const rearDoor = buildDoubleDoor(rearDoorW, doorH, T);
  rearDoor.rotation.y = -Math.PI / 2;
  rearDoor.position.set(halfL + T / 2, 0, rearDoorZ);
  wallPosX.add(rearDoor);

  // Shared slope geometry params for symmetric -Z and +Z chamfered eaves
  const dz = BZ - -halfW; // ~1.53m
  const dy = H - EH; // ~1.34m
  const slopeLen = Math.hypot(dz, dy);
  const slopeAngle = Math.atan2(dy, dz);
  const slopeMidZ = (-halfW + BZ) / 2;
  const slopeMidY = (EH + H) / 2;

  // C. wallNegZ — Far Long Wall (Z = -halfW) + -Z sloped chamfered roof facet
  const wallNegZ = new THREE.Group();
  wallNegZ.name = 'Hall1WallNegZ';
  shellGroup.add(wallNegZ);

  const farWallOut = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, EH + 0.08, T),
    mat.exteriorShell
  );
  farWallOut.position.set(0, (EH + 0.08) / 2, -halfW - T / 2);
  farWallOut.castShadow = true;
  farWallOut.receiveShadow = true;
  wallNegZ.add(farWallOut);

  const farWallInner = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.04, EH), mat.interiorWall);
  farWallInner.position.set(0, EH / 2, -halfW + 0.004);
  farWallInner.receiveShadow = true;
  wallNegZ.add(farWallInner);

  const rightSlopeGroup = new THREE.Group();
  rightSlopeGroup.position.set(0, slopeMidY, slopeMidZ);
  rightSlopeGroup.rotation.x = -slopeAngle;

  const rightSlopeSlab = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, T, slopeLen + 0.24),
    mat.exteriorShell
  );
  rightSlopeSlab.position.set(0, T / 2, 0);
  rightSlopeSlab.castShadow = true;
  rightSlopeSlab.receiveShadow = true;
  rightSlopeGroup.add(rightSlopeSlab);

  const rightSlopeInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 0.04, slopeLen + 0.04),
    mat.ceilingDark
  );
  rightSlopeInner.rotation.x = Math.PI / 2;
  rightSlopeInner.position.set(0, -0.003, 0);
  rightSlopeInner.receiveShadow = true;
  rightSlopeGroup.add(rightSlopeInner);
  wallNegZ.add(rightSlopeGroup);

  // D. wallPosZ — Left Long Wall (Z = +halfW) + +Z sloped roof + TWO identical single doors (stage-side & rear walkway)
  const wallPosZ = new THREE.Group();
  wallPosZ.name = 'Hall1WallPosZ';
  shellGroup.add(wallPosZ);

  const leftDoorX = -5.32; // X in [-5.77, -4.87], right beside lower stage step (-6.02)
  const leftRearDoorX = 7.35; // X in [6.90, 7.80], cleanly in rear walkway behind Row 10 (+5.94)

  const leftWallOutShape = new THREE.Shape();
  leftWallOutShape.moveTo(-(halfL + T), 0);
  leftWallOutShape.lineTo(leftDoorX - doorW / 2, 0);
  leftWallOutShape.lineTo(leftDoorX - doorW / 2, doorH);
  leftWallOutShape.lineTo(leftDoorX + doorW / 2, doorH);
  leftWallOutShape.lineTo(leftDoorX + doorW / 2, 0);
  leftWallOutShape.lineTo(leftRearDoorX - doorW / 2, 0);
  leftWallOutShape.lineTo(leftRearDoorX - doorW / 2, doorH);
  leftWallOutShape.lineTo(leftRearDoorX + doorW / 2, doorH);
  leftWallOutShape.lineTo(leftRearDoorX + doorW / 2, 0);
  leftWallOutShape.lineTo(halfL + T, 0);
  leftWallOutShape.lineTo(halfL + T, EH + 0.08);
  leftWallOutShape.lineTo(-(halfL + T), EH + 0.08);
  leftWallOutShape.closePath();

  const leftWallOutGeo = new THREE.ExtrudeGeometry(leftWallOutShape, {
    depth: T,
    bevelEnabled: false,
  });
  const leftWallOut = new THREE.Mesh(leftWallOutGeo, mat.exteriorShell);
  leftWallOut.position.set(0, 0, halfW);
  leftWallOut.castShadow = true;
  leftWallOut.receiveShadow = true;
  wallPosZ.add(leftWallOut);

  // Inner face rotated PI around Y negates shape X, so cutouts MUST be listed in ascending negated-X order:
  // first -leftRearDoorX ([-7.80, -6.90]), then -leftDoorX ([+4.87, +5.77])
  const leftWallInnerShape = new THREE.Shape();
  leftWallInnerShape.moveTo(-halfL, 0);
  leftWallInnerShape.lineTo(-leftRearDoorX - doorW / 2, 0);
  leftWallInnerShape.lineTo(-leftRearDoorX - doorW / 2, doorH);
  leftWallInnerShape.lineTo(-leftRearDoorX + doorW / 2, doorH);
  leftWallInnerShape.lineTo(-leftRearDoorX + doorW / 2, 0);
  leftWallInnerShape.lineTo(-leftDoorX - doorW / 2, 0);
  leftWallInnerShape.lineTo(-leftDoorX - doorW / 2, doorH);
  leftWallInnerShape.lineTo(-leftDoorX + doorW / 2, doorH);
  leftWallInnerShape.lineTo(-leftDoorX + doorW / 2, 0);
  leftWallInnerShape.lineTo(halfL, 0);
  leftWallInnerShape.lineTo(halfL, EH);
  leftWallInnerShape.lineTo(-halfL, EH);
  leftWallInnerShape.closePath();

  const leftWallInnerGeo = new THREE.ShapeGeometry(leftWallInnerShape);
  const liPos = leftWallInnerGeo.attributes.position;
  const liUv = leftWallInnerGeo.attributes.uv;
  for (let i = 0; i < liPos.count; i++) {
    liUv.setXY(i, (liPos.getX(i) + halfL) / L, liPos.getY(i) / EH);
  }
  liUv.needsUpdate = true;
  leftWallInnerGeo.rotateY(Math.PI);

  const leftWallInner = new THREE.Mesh(leftWallInnerGeo, mat.interiorWall);
  leftWallInner.position.set(0, 0, halfW - 0.004);
  leftWallInner.receiveShadow = true;
  wallPosZ.add(leftWallInner);

  const leftDoor = buildSingleDoor(doorW, doorH, T);
  leftDoor.rotation.y = Math.PI;
  leftDoor.position.set(leftDoorX, 0, halfW + T / 2);
  wallPosZ.add(leftDoor);

  const leftRearDoor = buildSingleDoor(doorW, doorH, T);
  leftRearDoor.rotation.y = Math.PI;
  leftRearDoor.position.set(leftRearDoorX, 0, halfW + T / 2);
  wallPosZ.add(leftRearDoor);

  const leftSlopeGroup = new THREE.Group();
  leftSlopeGroup.position.set(0, slopeMidY, -slopeMidZ);
  leftSlopeGroup.rotation.x = slopeAngle;

  const leftSlopeSlab = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, T, slopeLen + 0.24),
    mat.exteriorShell
  );
  leftSlopeSlab.position.set(0, T / 2, 0);
  leftSlopeSlab.castShadow = true;
  leftSlopeSlab.receiveShadow = true;
  leftSlopeGroup.add(leftSlopeSlab);

  const leftSlopeInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 0.04, slopeLen + 0.04),
    mat.ceilingDark
  );
  leftSlopeInner.rotation.x = Math.PI / 2;
  leftSlopeInner.position.set(0, -0.003, 0);
  leftSlopeInner.receiveShadow = true;
  leftSlopeGroup.add(leftSlopeInner);
  wallPosZ.add(leftSlopeGroup);

  // E. roofGroup — Flat Central Roof Slab & Ceiling Inner Face (plus all ceiling-suspended gear)
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Hall1RoofGroup';
  shellGroup.add(roofGroup);

  const flatSpanZ = -2 * BZ; // 3.44m centered at Z = 0
  const flatRoofSlab = new THREE.Mesh(
    new THREE.BoxGeometry(L + 2 * T, T, flatSpanZ + 0.12),
    mat.exteriorShell
  );
  flatRoofSlab.position.set(0, H + T / 2, 0);
  flatRoofSlab.castShadow = true;
  flatRoofSlab.receiveShadow = true;
  roofGroup.add(flatRoofSlab);

  const flatCeilingInner = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 0.04, flatSpanZ + 0.04),
    mat.ceilingDark
  );
  flatCeilingInner.rotation.x = Math.PI / 2;
  flatCeilingInner.position.set(0, H - 0.003, 0);
  flatCeilingInner.receiveShadow = true;
  roofGroup.add(flatCeilingInner);

  return { wallNegX, wallPosX, wallNegZ, wallPosZ, roofGroup };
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
  const lowerStep = makeStageTier(-6.02, 0.42, 0.2, 0.001, mat.carpet);
  stageGroup.add(lowerStep);

  // Upper main stage deck (y = 0.20 -> 0.41)
  const upperDeck = makeStageTier(-6.42, 0.4, 0.21, 0.201, mat.stageCarpet);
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

  addCurvedNosing(-6.02, 0.42, 0.198);
  addCurvedNosing(-6.42, 0.4, 0.408);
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
  leftMon.position.set(-6.72, stageY, 2.02);
  leftMon.rotation.y = Math.PI - 0.32;
  root.add(leftMon);

  // Right floor wedge monitor
  const rightMon = createWedgeMonitor(mat);
  rightMon.position.set(-6.68, stageY, -1.68);
  rightMon.rotation.y = Math.PI + 0.36;
  root.add(rightMon);
}

function buildStageBackFeatures(root, mat, ceilingParent = root) {
  const backX = -HALL.length / 2;
  const halfW = HALL.width / 2;
  const bevelZ = Math.abs(HALL.bevelStartZ);
  const stageY = 0.41;

  // 1. High-resolution acoustic velvet/molton drapery covering the ENTIRE stage back wall
  const curtainGroup = new THREE.Group();
  curtainGroup.name = 'StageCurtains';

  const zStart = -halfW + 0.03;
  const zEnd = halfW - 0.03;
  const totalWidth = zEnd - zStart;
  const folds = 20; // ~32cm broad natural acoustic drape pitch
  const segsZ = 220;
  const segsY = 28;

  // PlaneGeometry in XY mapped via rotation.y = +PI/2 so local +X -> world -Z, local +Z -> world +X
  const curtainGeo = new THREE.PlaneGeometry(totalWidth, 1, segsZ, segsY);
  const cPos = curtainGeo.attributes.position;
  const cColors = new Float32Array(cPos.count * 3);

  for (let i = 0; i < cPos.count; i++) {
    const lx = cPos.getX(i); // [-totalWidth/2, +totalWidth/2]
    const u = lx / totalWidth + 0.5; // [0 .. 1]
    const lyNorm = cPos.getY(i) + 0.5; // [0 (bottom) .. 1 (top)]
    const worldZ = -lx; // after rotateY(+PI/2)

    // Exact symmetric roof ceiling height at this worldZ
    const absZ = Math.abs(worldZ);
    let topY = HALL.height - 0.028;
    if (absZ > bevelZ) {
      const t = (absZ - bevelZ) / (halfW - bevelZ);
      topY = HALL.height - 0.028 - t * (HALL.height - HALL.eaveHeight);
    }

    const y = stageY + lyNorm * (topY - stageY);

    // Non-uniform phase warp + per-fold depth variation for organic non-repetitive folds
    const uWarped = u + 0.017 * Math.sin(u * 13.7 + 0.6) + 0.01 * Math.sin(u * 29.3 + 2.1);
    const drift = (1 - lyNorm) * (0.018 * Math.sin(u * 19.1 + 1.2) + 0.011 * Math.cos(u * 9.3));
    const phase = (uWarped + drift) * folds * Math.PI * 2;
    const rawWave = Math.sin(phase) + 0.2 * Math.sin(2 * phase - 0.45);
    const waveNorm = rawWave / 1.2; // roughly [-1 .. +1]

    const depthVar = 0.95 + 0.19 * Math.sin(u * 11.4 + 0.8) * Math.cos(u * 7.1 + 1.5);
    // Pinch-pleated tighter near top header track, fuller & softer near bottom hem
    const topPinch = lyNorm > 0.88 ? 0.68 + 0.32 * (1 - (lyNorm - 0.88) / 0.12) : 1.0;
    const bottomFullness = 1.0 + Math.pow(Math.max(0, 1 - lyNorm), 2.2) * 0.18;
    const pleatDepth = 0.058 * depthVar * topPinch * bottomFullness;
    const secondarySoft = Math.sin(u * 41.0 + lyNorm * 2.2) * 0.008 * (1 - lyNorm * 0.5);

    const waveZ = waveNorm * pleatDepth + secondarySoft;
    cPos.setY(i, y);
    cPos.setZ(i, waveZ);

    // Baked fold-valley AO + top track & bottom hem contact darkening
    const foldT = Math.max(0, Math.min(1, waveNorm * 0.5 + 0.5));
    let ao = 0.44 + foldT * 0.6; // valleys 0.44 .. crests 1.04
    const topTrackAo = lyNorm > 0.92 ? 0.7 + 0.3 * (1 - (lyNorm - 0.92) / 0.08) : 1.0;
    const botHemAo = lyNorm < 0.08 ? 0.65 + 0.35 * (lyNorm / 0.08) : 1.0;
    ao = Math.min(1.06, ao * topTrackAo * botHemAo);
    cColors[i * 3] = ao;
    cColors[i * 3 + 1] = ao;
    cColors[i * 3 + 2] = ao;
  }

  curtainGeo.setAttribute('color', new THREE.BufferAttribute(cColors, 3));
  curtainGeo.computeVertexNormals();

  const fullCurtain = new THREE.Mesh(curtainGeo, mat.curtain);
  fullCurtain.rotation.y = Math.PI / 2;
  fullCurtain.position.set(backX + 0.105, 0, 0);
  fullCurtain.castShadow = true;
  fullCurtain.receiveShadow = true;
  curtainGroup.add(fullCurtain);

  // Slim matte-black aluminum curtain track rail following flat center & sloped roof edges
  const trackX = backX + 0.105;
  const trackOffset = 0.022;
  function addTrackSegment(p1, p2) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.036, 0.026, len + 0.02),
      mat.darkMetal
    );
    rail.position.copy(p1).add(p2).multiplyScalar(0.5);
    const zAxis = new THREE.Vector3(0, 0, 1);
    rail.quaternion.setFromUnitVectors(zAxis, dir.normalize());
    curtainGroup.add(rail);
  }
  const tFlatY = HALL.height - trackOffset;
  const tEaveY = HALL.eaveHeight - trackOffset;
  addTrackSegment(
    new THREE.Vector3(trackX, tFlatY, -bevelZ),
    new THREE.Vector3(trackX, tFlatY, bevelZ)
  );
  addTrackSegment(
    new THREE.Vector3(trackX, tEaveY, -halfW + 0.03),
    new THREE.Vector3(trackX, tFlatY, -bevelZ)
  );
  addTrackSegment(
    new THREE.Vector3(trackX, tFlatY, bevelZ),
    new THREE.Vector3(trackX, tEaveY, halfW - 0.03)
  );

  root.add(curtainGroup);

  // 2. Architectural Cross centered horizontally (z = 0.0) with ~9.5cm air gap in front of curtain crests
  const crossGroup = new THREE.Group();
  crossGroup.position.set(backX + 0.27, 2.02, 0.0);

  const vertBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.32, 0.068), mat.crossMetal);
  vertBar.castShadow = true;
  crossGroup.add(vertBar);

  const horizBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.068, 0.78), mat.crossMetal);
  horizBar.position.set(0, 0.24, 0);
  horizBar.castShadow = true;
  crossGroup.add(horizBar);

  // Rear RGB LED diffuser strips nestled behind the cross metal bars (start dark OFF)
  const glowVert = new THREE.Mesh(new THREE.BoxGeometry(0.016, 1.32, 0.074), mat.crossGlow);
  glowVert.position.set(-0.031, 0, 0);
  crossGroup.add(glowVert);

  const glowHoriz = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.074, 0.78), mat.crossGlow);
  glowHoriz.position.set(-0.031, 0.24, 0);
  crossGroup.add(glowHoriz);

  // Discreet dark mounting standoffs anchoring cross solidly behind curtain folds
  for (const sy of [-0.42, 0.24]) {
    const standoff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8),
      mat.darkMetal
    );
    standoff.rotation.z = Math.PI / 2;
    standoff.position.set(-0.13, sy, 0);
    crossGroup.add(standoff);
  }

  root.add(crossGroup);

  // 3. Ceiling-Suspended 16:9 Flat-Screen TV over front edge of stage (x = -6.05)
  const tvX = -6.05;
  const tvZ = 0.0;
  const tvY = 3.08;
  const screenW = 1.312;
  const screenH = 0.738;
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

  // Telescoping vertical steel ceiling drop pipe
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

  // Flat-screen TV chassis & exact 16:9 display face (excluded from merging for standby/hole-punch swaps)
  const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.788, 1.364), mat.tvBezel);
  tvFrame.castShadow = true;
  tvFrame.receiveShadow = true;
  tvTiltGroup.add(tvFrame);

  const tvPanel = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), mat.tvOffMat);
  tvPanel.name = 'Hall1TvDisplayFace';
  tvPanel.rotation.y = Math.PI / 2;
  tvPanel.position.set(0.026, 0, 0);
  tvTiltGroup.add(tvPanel);

  ceilingParent.add(tvGroup);

  return {
    curtainGroup,
    crossGlowParts: {
      glowMeshes: [glowVert, glowHoriz],
      crossPosition: crossGroup.position.clone(),
    },
    tvPanel,
    tvInfo: { tvX, tvY, screenW, screenH },
  };
}

/**
 * Adds 4 Free Color RGBW LED PAR fixtures matching Hall 2:
 * - 0 (ВЛ) & 1 (ВП): ceiling-mounted on flat ceiling section inside roofGroup
 * - 2 (НЛ) & 3 (НП): floor-standing on splayed dual scissor yokes on the stage deck
 * All 4 converge onto the center of the architectural cross.
 */
function buildChamberFreeColorLeds(root, roofGroup, mat, freeColorFaceMats, crossAimCenter) {
  const fxX = -HALL.length / 2 + 0.38; // -7.92, ~20cm forward of curtain crests with clean yoke clearance
  const sideZ = 1.52;
  const stageY = 0.412;

  const configs = [
    { parent: roofGroup, pos: new THREE.Vector3(fxX, HALL.height, sideZ), ceiling: true }, // 0: ВЛ
    { parent: roofGroup, pos: new THREE.Vector3(fxX, HALL.height, -sideZ), ceiling: true }, // 1: ВП
    { parent: root, pos: new THREE.Vector3(fxX, stageY, sideZ), ceiling: false }, // 2: НЛ
    { parent: root, pos: new THREE.Vector3(fxX, stageY, -sideZ), ceiling: false }, // 3: НП
  ];

  const tips = [];

  configs.forEach((cfg, i) => {
    const mount = new THREE.Group();
    mount.name = `ChamberFreeColor_${i}`;
    mount.position.copy(cfg.pos);
    cfg.parent.add(mount);

    let pivotLocalY;
    let swivelGroup;

    if (cfg.ceiling) {
      // Compact matte-black ceiling anchor plate + 4 aluminum corner bolts flush at ceiling
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.14), mat.darkMetal);
      plate.position.set(0, -0.008, 0);
      plate.castShadow = true;
      mount.add(plate);

      const boltGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.01, 6);
      for (const bx of [-0.048, 0.048]) {
        for (const bz of [-0.048, 0.048]) {
          const bolt = new THREE.Mesh(boltGeo, mat.aluminum);
          bolt.position.set(bx, -0.018, bz);
          mount.add(bolt);
        }
      }

      // Short swivel stud down from ceiling plate
      const stud = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.014, 0.03, 10),
        mat.darkMetal
      );
      stud.position.set(0, -0.031, 0);
      mount.add(stud);

      pivotLocalY = -0.203;
      const pivotWorldPos = new THREE.Vector3(cfg.pos.x, cfg.pos.y + pivotLocalY, cfg.pos.z);
      const toTarget = new THREE.Vector3().subVectors(crossAimCenter, pivotWorldPos);
      const horizDist = Math.hypot(toTarget.x, toTarget.z);
      const aimDir = toTarget.clone().normalize();
      tips.push(pivotWorldPos.clone().addScaledVector(aimDir, 0.1));

      swivelGroup = new THREE.Group();
      swivelGroup.position.set(0, -0.045, 0);
      swivelGroup.rotation.y = Math.atan2(toTarget.x, toTarget.z);
      mount.add(swivelGroup);

      // Hanging dual split U-yoke down to pivot
      const yokeRelY = pivotLocalY - -0.045; // -0.158
      const outerCrown = new THREE.Mesh(new THREE.BoxGeometry(0.325, 0.02, 0.026), mat.darkMetal);
      outerCrown.position.set(0, -0.01, 0);
      swivelGroup.add(outerCrown);

      const innerCrown = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.018, 0.024), mat.darkMetal);
      innerCrown.position.set(0, -0.032, -0.048);
      innerCrown.rotation.x = 0.24;
      swivelGroup.add(innerCrown);

      for (const s of [-1, 1]) {
        const outerArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.018, Math.abs(yokeRelY) + 0.016, 0.024),
          mat.darkMetal
        );
        outerArm.position.set(s * 0.154, yokeRelY / 2, 0);
        swivelGroup.add(outerArm);

        const innerArm = new THREE.Mesh(
          new THREE.BoxGeometry(0.016, Math.abs(yokeRelY) - 0.01, 0.022),
          mat.darkMetal
        );
        innerArm.position.set(s * 0.142, yokeRelY / 2 - 0.008, -0.024);
        innerArm.rotation.x = -0.26;
        swivelGroup.add(innerArm);

        const knob = new THREE.Mesh(
          new THREE.CylinderGeometry(0.026, 0.026, 0.024, 10),
          mat.darkMetal
        );
        knob.rotation.z = Math.PI / 2;
        knob.position.set(s * 0.17, yokeRelY, 0);
        swivelGroup.add(knob);
      }

      const headPivot = buildFreeColorLedParFixture(mat, freeColorFaceMats[i]);
      headPivot.position.set(0, yokeRelY, 0);
      headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
      swivelGroup.add(headPivot);
    } else {
      // Floor-standing splayed dual scissor-yoke resting squarely on the stage deck (local Y = 0)
      pivotLocalY = 0.175;
      const pivotWorldPos = new THREE.Vector3(cfg.pos.x, cfg.pos.y + pivotLocalY, cfg.pos.z);
      const toTarget = new THREE.Vector3().subVectors(crossAimCenter, pivotWorldPos);
      const horizDist = Math.hypot(toTarget.x, toTarget.z);
      const aimDir = toTarget.clone().normalize();
      tips.push(pivotWorldPos.clone().addScaledVector(aimDir, 0.1));

      swivelGroup = new THREE.Group();
      swivelGroup.position.set(0, 0, 0);
      swivelGroup.rotation.y = Math.atan2(toTarget.x, toTarget.z);
      mount.add(swivelGroup);

      const splayRad = 0.44;
      const legHalfSpanZ = Math.sin(splayRad) * pivotLocalY;
      const armLen = Math.hypot(pivotLocalY - 0.012, legHalfSpanZ);

      for (const splaySign of [-1, 1]) {
        // Horizontal base bar + two rubber floor pads resting flush at Y = 0
        const barZ = splaySign * legHalfSpanZ;
        const baseBar = new THREE.Mesh(
          new THREE.BoxGeometry(0.328, 0.016, 0.024),
          mat.darkMetal
        );
        baseBar.position.set(0, 0.01, barZ);
        baseBar.castShadow = true;
        swivelGroup.add(baseBar);

        for (const s of [-1, 1]) {
          const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(0.014, 0.015, 0.008, 8),
            mat.darkMetal
          );
          pad.position.set(s * 0.135, 0.004, barZ);
          swivelGroup.add(pad);

          const pBot = new THREE.Vector3(s * 0.152, 0.014, barZ);
          const pTop = new THREE.Vector3(s * 0.152, pivotLocalY, 0);
          const dir = new THREE.Vector3().subVectors(pTop, pBot);
          const arm = new THREE.Mesh(
            new THREE.BoxGeometry(0.018, armLen, 0.022),
            mat.darkMetal
          );
          arm.position.copy(pBot).add(pTop).multiplyScalar(0.5);
          arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
          arm.castShadow = true;
          swivelGroup.add(arm);
        }
      }

      for (const s of [-1, 1]) {
        const knob = new THREE.Mesh(
          new THREE.CylinderGeometry(0.026, 0.026, 0.026, 10),
          mat.darkMetal
        );
        knob.rotation.z = Math.PI / 2;
        knob.position.set(s * 0.17, pivotLocalY, 0);
        swivelGroup.add(knob);
      }

      const headPivot = buildFreeColorLedParFixture(mat, freeColorFaceMats[i]);
      headPivot.position.set(0, pivotLocalY, 0);
      headPivot.rotation.x = Math.atan2(-toTarget.y, horizDist);
      swivelGroup.add(headPivot);
    }
  });

  return tips;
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

  // Stage upper deck front edge at center is x = -6.02; truss is placed exactly 2.00m further into the hall (x = -4.02)
  const trussX = -4.02;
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

  // Target: exact horizontal & vertical center of the stage (mid-depth X = -7.65, mid-height Y = 1.32, center Z = 0.0)
  const stageAimCenter = new THREE.Vector3(-7.65, 1.32, 0.0);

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

    const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.43), mat.softboxTrussDiffuser);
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

  // Mount at t = 0.78 up the sloped wall directly above the right_wall camera (x = -1.15)
  const t = 0.78;
  const mountX = -1.15;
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
  const frontZoneAim = new THREE.Vector3(-4.65, 1.1, 0.15);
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

  const diffuser = new THREE.Mesh(new THREE.PlaneGeometry(0.57, 0.57), mat.softboxWallDiffuser);
  diffuser.position.set(0, 0, 0.525);
  headPivot.add(diffuser);
  softboxParts.diffuserMeshes.push(diffuser);

  const forwardDir = toTarget.clone().normalize();
  softboxParts.wallSpotInfo = {
    pos: pivotWorldPos.clone().addScaledVector(forwardDir, 0.54),
    target: new THREE.Vector3(-4.65, 0.55, 0.15),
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

  // Symmetrical pair of horizontal minimalist black PA speakers right over the front edge of the stage (x = -6.05),
  // flanking the centered ceiling-hung TV (z = 0.0) cleanly under the flat ceiling (bevelStartZ = -1.72)
  const leftPA = createHorizontalBlackPA();
  leftPA.position.set(-6.05, 3.28, 1.38);
  leftPA.rotation.y = -0.16;
  paGroup.add(leftPA);

  const rightPA = createHorizontalBlackPA();
  rightPA.position.set(-6.05, 3.28, -1.38);
  rightPA.rotation.y = 0.16;
  paGroup.add(rightPA);
}

function buildCeilingLEDs(root, mat) {
  const ledGroup = new THREE.Group();
  ledGroup.name = 'CeilingLEDs';
  root.add(ledGroup);

  const tubeMeshes = [];
  // 6 utility ceiling LED battens aligned cleanly in ONE straight centerline along the 18.0m hall (z = 0.0),
  // spaced clear of the stage-edge TV plate (x = -6.05) and 2m-offset truss (x = -4.02)
  const fixturePositions = [
    { x: -7.55, z: 0.0, len: 1.15 },
    { x: -5.04, z: 0.0, len: 1.05 },
    { x: -1.95, z: 0.0, len: 1.18 },
    { x: 0.95, z: 0.0, len: 1.18 },
    { x: 3.85, z: 0.0, len: 1.18 },
    { x: 6.95, z: 0.0, len: 1.18 },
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

  // Two columns (left +Z, right -Z) x 10 rows = 20 pews
  const rows = 10;
  const firstRowX = -3.1;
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

/**
 * Clean raised rear FOH sound/media booth with a 1.32m walkway behind Row 10 pews (+5.94 -> +7.26).
 * Contains ONLY the 6 exact interactive clickable stations:
 * freeshow (laptop), lighting (laptop), atem (laptop), multiview (27" monitor), ytmusic (laptop), x32 (console).
 */
function buildRearBooth(root, mat, boothScreenMats) {
  const boothGroup = new THREE.Group();
  boothGroup.name = 'RearFOHBooth';
  root.add(boothGroup);

  const boothInteractiveGroup = new THREE.Group();
  boothInteractiveGroup.name = 'BoothInteractiveStations';
  root.add(boothInteractiveGroup);

  const x0 = 7.26; // 1.32m walkway clear of Row 10 pew backrest (+5.94)
  const x1 = HALL.length / 2 - 0.01; // +8.99 (1cm clear of rear wall)
  const z0 = -HALL.width / 2 + 0.01; // -3.24 (1cm clear of -Z wall)
  const z1 = 0.44; // aligned with inner edge of +Z pew column (1.58 - 1.14)
  const depth = x1 - x0; // 1.73m
  const width = z1 - z0; // 3.68m
  const midX = (x0 + x1) / 2;
  const midZ = (z0 + z1) / 2;
  const platformH = 0.22;

  // 1. Raised carpeted platform riser
  const riserBase = new THREE.Mesh(
    new THREE.BoxGeometry(depth, platformH, width),
    mat.stepTrim
  );
  riserBase.position.set(midX, platformH / 2, midZ);
  riserBase.castShadow = true;
  riserBase.receiveShadow = true;
  boothGroup.add(riserBase);

  const riserCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(depth - 0.02, width - 0.02),
    mat.stageCarpet
  );
  riserCarpet.rotation.x = -Math.PI / 2;
  riserCarpet.position.set(midX, platformH + 0.002, midZ);
  riserCarpet.receiveShadow = true;
  boothGroup.add(riserCarpet);

  // Subtle dark edge nosing along exposed front (x0) and +Z aisle-side (z1) edges
  const frontNosing = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.024, width + 0.01),
    mat.stepTrim
  );
  frontNosing.position.set(x0 + 0.008, platformH - 0.008, midZ);
  boothGroup.add(frontNosing);

  const sideNosing = new THREE.Mesh(
    new THREE.BoxGeometry(depth + 0.01, 0.024, 0.032),
    mat.stepTrim
  );
  sideNosing.position.set(midX, platformH - 0.008, z1 - 0.008);
  boothGroup.add(sideNosing);

  // 2. Architectural wood-slat modesty surround wall (top Y = 1.16m)
  const wallH = 0.94;
  const wallBaseY = platformH;
  const wallMidY = wallBaseY + wallH / 2;
  const wallTopY = wallBaseY + wallH;
  const wallThick = 0.055;

  const frontBack = new THREE.Mesh(
    new THREE.BoxGeometry(wallThick, wallH, width),
    mat.doorPanelInset
  );
  frontBack.position.set(x0 + 0.04, wallMidY, midZ);
  frontBack.castShadow = true;
  frontBack.receiveShadow = true;
  boothGroup.add(frontBack);

  const frontBotRail = new THREE.Mesh(
    new THREE.BoxGeometry(wallThick + 0.018, 0.075, width + 0.01),
    mat.doorFrame
  );
  frontBotRail.position.set(x0 + 0.04, wallBaseY + 0.038, midZ);
  boothGroup.add(frontBotRail);

  const slatPitch = 0.095;
  const slatCount = Math.floor((width - 0.14) / slatPitch);
  for (let i = 0; i <= slatCount; i++) {
    const sz = z0 + 0.08 + i * ((width - 0.16) / Math.max(1, slatCount));
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(0.026, wallH - 0.1, 0.048),
      mat.doorLeaf
    );
    slat.position.set(x0 + 0.008, wallMidY + 0.012, sz);
    slat.castShadow = true;
    slat.receiveShadow = true;
    boothGroup.add(slat);
  }

  const frontCap = new THREE.Mesh(
    new THREE.BoxGeometry(0.125, 0.032, width + 0.02),
    mat.doorFrame
  );
  frontCap.position.set(x0 + 0.042, wallTopY + 0.016, midZ);
  frontCap.castShadow = true;
  frontCap.receiveShadow = true;
  boothGroup.add(frontCap);

  // Side return wall on +Z edge (0.88m long, leaving ~0.84m operator entry opening next to rear double door)
  const sideLen = 0.88;
  const sideMidX = x0 + sideLen / 2 + 0.01;
  const sideBack = new THREE.Mesh(
    new THREE.BoxGeometry(sideLen, wallH, wallThick),
    mat.doorPanelInset
  );
  sideBack.position.set(sideMidX, wallMidY, z1 - 0.04);
  sideBack.castShadow = true;
  sideBack.receiveShadow = true;
  boothGroup.add(sideBack);

  const sideBotRail = new THREE.Mesh(
    new THREE.BoxGeometry(sideLen + 0.01, 0.075, wallThick + 0.018),
    mat.doorFrame
  );
  sideBotRail.position.set(sideMidX, wallBaseY + 0.038, z1 - 0.04);
  boothGroup.add(sideBotRail);

  const sideSlatCount = 8;
  for (let i = 0; i <= sideSlatCount; i++) {
    const sx = x0 + 0.07 + i * ((sideLen - 0.14) / sideSlatCount);
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, wallH - 0.1, 0.026),
      mat.doorLeaf
    );
    slat.position.set(sx, wallMidY + 0.012, z1 - 0.008);
    slat.castShadow = true;
    boothGroup.add(slat);
  }

  const sideCap = new THREE.Mesh(
    new THREE.BoxGeometry(sideLen + 0.02, 0.032, 0.125),
    mat.doorFrame
  );
  sideCap.position.set(sideMidX, wallTopY + 0.016, z1 - 0.042);
  sideCap.castShadow = true;
  boothGroup.add(sideCap);

  const cornerPost = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, wallH + 0.01, 0.085),
    mat.doorFrame
  );
  cornerPost.position.set(x0 + 0.036, wallMidY, z1 - 0.036);
  cornerPost.castShadow = true;
  boothGroup.add(cornerPost);

  // 3. Clean Built-in FOH Operator Desk (no rack, no extra clutter underneath)
  const deskTopY = platformH + 0.74; // 0.96m
  const deskDepth = 0.66;
  const deskX0 = x0 + 0.08; // 7.34
  const deskMidX = deskX0 + deskDepth / 2; // 7.67
  const deskZ0 = z0 + 0.06; // -3.18
  const deskZ1 = z1 - 0.08; // 0.36
  const deskW = deskZ1 - deskZ0; // 3.54
  const deskMidZ = (deskZ0 + deskZ1) / 2; // -1.41

  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(deskDepth, 0.036, deskW),
    mat.boothDeskTop
  );
  deskTop.position.set(deskMidX, deskTopY - 0.018, deskMidZ);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  boothGroup.add(deskTop);

  for (const lz of [deskZ0 + 0.03, -2.22, -0.52, deskZ1 - 0.03]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(deskDepth - 0.08, deskTopY - platformH - 0.03, 0.036),
      mat.darkMetal
    );
    leg.position.set(deskMidX - 0.02, platformH + (deskTopY - platformH - 0.03) / 2, lz);
    leg.castShadow = true;
    boothGroup.add(leg);
  }

  // Helper to tag an entire station group + descendants for Three.js Raycaster picking
  const boothStations = {};
  function tagStation(group, stationId, baseEmissive = 0.82) {
    group.name = `BoothStation_${stationId}`;
    group.traverse((obj) => {
      obj.userData.boothStation = stationId;
    });
    boothStations[stationId] = {
      group,
      mat: boothScreenMats[stationId],
      baseEmissive,
    };
    boothInteractiveGroup.add(group);
  }

  // Reusable laptop builder (local +X faces operator seated behind desk at +X)
  function createBoothLaptop(stationId, xPos, zPos) {
    const g = new THREE.Group();
    g.position.set(xPos, deskTopY, zPos);

    const w = 0.36; // Z width
    const d = 0.24; // X depth

    // Slim anodized aluminum base deck
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(d, 0.014, w),
      mat.darkMetal
    );
    base.position.set(0, 0.007, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // Subtle dark keyboard recess + trackpad
    const kbArea = new THREE.Mesh(
      new THREE.BoxGeometry(0.115, 0.004, 0.29),
      mat.pewMetal
    );
    kbArea.position.set(-0.022, 0.015, 0);
    g.add(kbArea);

    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.062, 0.003, 0.1),
      mat.tvBezel
    );
    trackpad.position.set(0.078, 0.0145, 0);
    g.add(trackpad);

    // Hinge & lid tilted back ~108° facing operator (+X)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(-d / 2 + 0.008, 0.014, 0);
    lidPivot.rotation.z = 0.32;
    g.add(lidPivot);

    const lidH = 0.225;
    const lid = new THREE.Mesh(
      new THREE.BoxGeometry(0.009, lidH, w),
      mat.darkMetal
    );
    lid.position.set(0, lidH / 2, 0);
    lid.castShadow = true;
    lidPivot.add(lid);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.022, lidH - 0.026),
      boothScreenMats[stationId]
    );
    screen.rotation.y = Math.PI / 2;
    screen.position.set(0.006, lidH / 2 + 0.004, 0);
    lidPivot.add(screen);

    // Invisible slightly padded hitbox for easy clicking from orbit/booth camera
    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(d + 0.06, lidH + 0.05, w + 0.04),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.set(-0.01, (lidH + 0.03) / 2, 0);
    g.add(hitbox);

    tagStation(g, stationId, 0.82);
  }

  // Exact 6 stations ordered left-to-right from operator POV inside Booth (+Z is left, -Z is right):
  // 1. FreeShow laptop
  createBoothLaptop('freeshow', 7.71, 0.14);

  // 2. Stage lighting & softboxes control laptop
  createBoothLaptop('lighting', 7.71, -0.36);

  // 3. ATEM Software Control + OBS laptop
  createBoothLaptop('atem', 7.71, -0.86);

  // 4. 27" Widescreen Multiview Monitor
  {
    const mv = new THREE.Group();
    mv.position.set(7.48, deskTopY, -1.47);

    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.014, 0.24),
      mat.darkMetal
    );
    standBase.position.set(0, 0.007, 0);
    mv.add(standBase);

    const standNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.26, 0.048),
      mat.darkMetal
    );
    standNeck.position.set(-0.035, 0.135, 0);
    mv.add(standNeck);

    const monW = 0.58;
    const monH = 0.34;
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, monH, monW),
      mat.tvBezel
    );
    bezel.position.set(0.01, 0.28, 0); // top Y = 0.96 + 0.45 = 1.41m
    bezel.castShadow = true;
    mv.add(bezel);

    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(monW - 0.028, monH - 0.03),
      boothScreenMats.multiview
    );
    panel.rotation.y = Math.PI / 2;
    panel.position.set(0.024, 0.28, 0);
    mv.add(panel);

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, monH + 0.06, monW + 0.04),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.set(0.02, 0.28, 0);
    mv.add(hitbox);

    tagStation(mv, 'multiview', 0.86);
  }

  // 5. YouTube Music laptop
  createBoothLaptop('ytmusic', 7.71, -2.08);

  // 6. Behringer X32 Digital Audio Mixing Console (0.76m wide x 0.50m deep)
  {
    const x32 = new THREE.Group();
    x32.position.set(7.67, deskTopY, -2.78);

    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-0.25, 0);
    bodyShape.lineTo(0.25, 0);
    bodyShape.lineTo(0.25, 0.044);
    bodyShape.lineTo(-0.04, 0.105);
    bodyShape.lineTo(-0.25, 0.145);
    bodyShape.closePath();

    const bodyW = 0.716;
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: bodyW,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 1,
    });
    bodyGeo.translate(0, 0.008, -bodyW / 2);
    const body = new THREE.Mesh(bodyGeo, mat.darkMetal);
    body.castShadow = true;
    body.receiveShadow = true;
    x32.add(body);

    // Iconic Behringer X32 silver molded side cheeks (-Z and +Z), flush with desk at y = 0
    const cheekShape = new THREE.Shape();
    cheekShape.moveTo(-0.255, 0);
    cheekShape.lineTo(0.255, 0);
    cheekShape.lineTo(0.255, 0.056);
    cheekShape.lineTo(-0.04, 0.118);
    cheekShape.lineTo(-0.255, 0.158);
    cheekShape.closePath();
    const cheekGeo = new THREE.ExtrudeGeometry(cheekShape, {
      depth: 0.022,
      bevelEnabled: false,
    });
    for (const s of [-1, 1]) {
      const cheek = new THREE.Mesh(cheekGeo, mat.aluminum);
      cheek.position.set(0, 0.001, s > 0 ? bodyW / 2 + 0.004 : -bodyW / 2 - 0.026);
      cheek.castShadow = true;
      x32.add(cheek);
    }

    // Dark padded armrest bar along front operator edge (+X)
    const armrest = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.032, bodyW + 0.01),
      mat.pewSeat
    );
    armrest.position.set(0.23, 0.04, 0);
    x32.add(armrest);

    // Sloped top deck control surface graphic (mapped with X32 faders, scribble strips, encoders & TFT)
    const deckAngle = Math.atan2(0.145 - 0.044, 0.5);
    const deckLen = Math.hypot(0.5, 0.145 - 0.044);
    const deck = new THREE.Mesh(
      new THREE.PlaneGeometry(bodyW - 0.018, deckLen * 0.94),
      boothScreenMats.x32
    );
    deck.rotation.order = 'YXZ';
    deck.rotation.y = Math.PI / 2;
    deck.rotation.x = -Math.PI / 2 + deckAngle;
    deck.position.set(-0.005, 0.113, 0);
    x32.add(deck);

    // Physical 3D metallic fader caps aligned with painted texture (+Z is texture-left, -Z is texture-right)
    for (let i = 0; i < 16; i++) {
      const fz = 0.325 - i * 0.0265;
      const slide = 0.04 + ((i * 37) % 10) * 0.011;
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.014, 0.011),
        mat.aluminum
      );
      cap.position.set(slide, 0.104 - slide * 0.2, fz);
      cap.rotation.z = -deckAngle;
      x32.add(cap);
    }
    for (let i = 0; i < 9; i++) {
      const fz = -0.125 - i * 0.027;
      const slide = 0.05 + ((i * 23) % 8) * 0.012;
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.018, 0.014, 0.012),
        i === 8 ? mat.doorLeaf : mat.aluminum
      );
      cap.position.set(slide, 0.104 - slide * 0.2, fz);
      cap.rotation.z = -deckAngle;
      x32.add(cap);
    }

    // Physical 3D rotary EQ knobs along the upper-left X32 deck (+Z side matches texture-left)
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 6; c++) {
        const kx = -0.175 + r * 0.046;
        const kz = 0.295 - c * 0.036;
        const knob = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.009, 0.014, 8),
          mat.aluminum
        );
        knob.position.set(kx, 0.154 - r * 0.01, kz);
        knob.rotation.z = -deckAngle;
        x32.add(knob);
      }
    }

    const hitbox = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.22, 0.78),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitbox.position.set(0, 0.1, 0);
    x32.add(hitbox);

    tagStation(x32, 'x32', 0.34);
  }

  // 4. Two low-back dark upholstered swivel operator chairs (clear of booth camera view)
  function addOperatorChair(cx, cz) {
    const chair = new THREE.Group();
    chair.position.set(cx, platformH, cz);
    boothGroup.add(chair);

    for (let k = 0; k < 5; k++) {
      const a = (k * Math.PI * 2) / 5;
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.024, 0.032),
        mat.pewMetal
      );
      spoke.position.set(Math.cos(a) * 0.13, 0.035, Math.sin(a) * 0.13);
      spoke.rotation.y = -a;
      chair.add(spoke);

      const caster = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, 0.024, 8),
        mat.darkMetal
      );
      caster.rotation.x = Math.PI / 2;
      caster.position.set(Math.cos(a) * 0.25, 0.022, Math.sin(a) * 0.25);
      chair.add(caster);
    }

    const column = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.03, 0.38, 10),
      mat.pewMetal
    );
    column.position.set(0, 0.22, 0);
    chair.add(column);

    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.064, 0.45),
      mat.pewSeat
    );
    seat.position.set(0, 0.44, 0);
    seat.castShadow = true;
    chair.add(seat);

    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.28, 0.06),
      mat.pewMetal
    );
    spine.position.set(0.22, 0.57, 0);
    spine.rotation.z = -0.14;
    chair.add(spine);

    const back = new THREE.Mesh(
      new THREE.BoxGeometry(0.058, 0.34, 0.41),
      mat.pewSeat
    );
    back.position.set(0.24, 0.66, 0); // top ~0.83 + 0.22 = 1.05m
    back.rotation.z = -0.14;
    back.castShadow = true;
    chair.add(back);
  }

  addOperatorChair(8.42, -2.35);
  addOperatorChair(8.42, -0.45);

  return { boothGroup, boothInteractiveGroup, boothStations };
}

function buildLightingRig(
  scene,
  root,
  softboxParts,
  ceilingParts,
  crossGlowParts,
  freeColorTips = [],
  crossAimCenter = new THREE.Vector3(-8.73, 2.08, 0.0),
  tvInfo = { tvX: -6.05, tvY: 3.08 }
) {
  // Subtle ambient hemisphere fill so dark charcoal plaster & green carpet stay rich, never pure crushed black
  const hemiLight = new THREE.HemisphereLight(0xdce6e0, 0x1e2620, 0.42);
  root.add(hemiLight);

  // Studio key directional light from upper front-left illuminating the pale birch cutaway shell & plinth
  const studioKey = new THREE.DirectionalLight(0xfff4e6, 1.35);
  studioKey.position.set(11.0, 12.5, 11.5);
  studioKey.castShadow = true;
  studioKey.shadow.mapSize.set(2048, 2048);
  studioKey.shadow.camera.near = 2;
  studioKey.shadow.camera.far = 42;
  studioKey.shadow.camera.left = -13.5;
  studioKey.shadow.camera.right = 13.5;
  studioKey.shadow.camera.top = 13.5;
  studioKey.shadow.camera.bottom = -13.5;
  studioKey.shadow.bias = -0.0004;
  studioKey.shadow.normalBias = 0.025;
  root.add(studioKey);

  // Subtle cool rim directional light from rear-right to separate the outer birch edges from the dark backdrop
  const studioRim = new THREE.DirectionalLight(0xcbd8e4, 0.36);
  studioRim.position.set(-10.0, 7.5, -10.5);
  root.add(studioRim);

  // Two real bi-color SpotLights emitted from the two truss softboxes converging on the center of the stage
  const trussSoftboxLights = [];
  const aimTarget = softboxParts.stageAimCenter || new THREE.Vector3(-7.65, 1.0, 0.0);

  softboxParts.lampPositions.forEach((pos) => {
    const spot = new THREE.SpotLight(0xfff1dc, 0, 16, Math.PI / 3.1, 0.65, 1.45);
    spot.position.copy(pos);
    spot.target.position.set(aimTarget.x, 0.72, aimTarget.z);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.bias = -0.0006;
    spot.shadow.normalBias = 0.02;
    spot.userData.baseIntensity = 44;
    spot.visible = false;
    root.add(spot);
    root.add(spot.target);
    trussSoftboxLights.push(spot);
  });

  // Real bi-color SpotLight emitted from the wall-mounted square softbox toward the empty zone before the stage
  let wallSoftboxLight = null;
  if (softboxParts.wallSpotInfo) {
    wallSoftboxLight = new THREE.SpotLight(0xfff1dc, 0, 16, Math.PI / 3.1, 0.65, 1.45);
    wallSoftboxLight.position.copy(softboxParts.wallSpotInfo.pos);
    wallSoftboxLight.target.position.copy(softboxParts.wallSpotInfo.target);
    wallSoftboxLight.castShadow = true;
    wallSoftboxLight.shadow.mapSize.set(1024, 1024);
    wallSoftboxLight.shadow.bias = -0.0006;
    wallSoftboxLight.shadow.normalBias = 0.02;
    wallSoftboxLight.userData.baseIntensity = 38;
    wallSoftboxLight.visible = false;
    root.add(wallSoftboxLight);
    root.add(wallSoftboxLight.target);
  }
  const softboxLights = [
    ...trussSoftboxLights,
    ...(wallSoftboxLight ? [wallSoftboxLight] : []),
  ];

  // 6 overhead ceiling LED point lights aligned directly beneath the straight centerline of LED fixtures
  const ceilingLights = [];
  const ceilingLightCoords = [
    { x: -7.55, y: HALL.height - 0.22, z: 0.0, intensity: 9.0 },
    { x: -5.04, y: HALL.height - 0.22, z: 0.0, intensity: 11.5 },
    { x: -1.95, y: HALL.height - 0.22, z: 0.0, intensity: 12.0 },
    { x: 0.95, y: HALL.height - 0.22, z: 0.0, intensity: 12.0 },
    { x: 3.85, y: HALL.height - 0.22, z: 0.0, intensity: 12.0 },
    { x: 6.95, y: HALL.height - 0.22, z: 0.0, intensity: 11.5 },
  ];

  for (const cl of ceilingLightCoords) {
    const pt = new THREE.PointLight(0xf6f8fc, cl.intensity, 13.5, 1.6);
    pt.position.set(cl.x, cl.y, cl.z);
    pt.userData.baseIntensity = cl.intensity;
    root.add(pt);
    ceilingLights.push(pt);
  }

  // 4 tight-radius rear halo PointLights nestled between cross and velvet curtain + 1 gentle front bevel rim
  const cx = crossGlowParts.crossPosition.x;
  const cy = crossGlowParts.crossPosition.y;
  const cz = crossGlowParts.crossPosition.z;
  const crossLightSpecs = [
    { x: cx - 0.038, y: cy + 0.36, z: cz, dist: 2.8, decay: 2.0, base: 2.6 }, // upper stem
    { x: cx - 0.038, y: cy - 0.34, z: cz, dist: 2.8, decay: 2.0, base: 2.2 }, // lower stem
    { x: cx - 0.038, y: cy + 0.24, z: cz + 0.28, dist: 2.8, decay: 2.0, base: 1.9 }, // left arm
    { x: cx - 0.038, y: cy + 0.24, z: cz - 0.28, dist: 2.8, decay: 2.0, base: 1.9 }, // right arm
    { x: cx + 0.14, y: cy + 0.18, z: cz, dist: 1.8, decay: 2.0, base: 0.55 }, // front rim bounce
  ];
  const crossLights = crossLightSpecs.map((spec) => {
    const pt = new THREE.PointLight(0xfff1dc, 0, spec.dist, spec.decay);
    pt.position.set(spec.x, spec.y, spec.z);
    pt.userData.baseIntensity = spec.base;
    pt.visible = false;
    root.add(pt);
    return pt;
  });

  // 4 individually addressable Free Color RGBW LED PAR SpotLights converging on the center of the cross
  const freeColorLights = freeColorTips.map((tip) => {
    const spot = new THREE.SpotLight(0xfffef8, 0, 7.8, Math.PI / 3.6, 0.78, 1.5);
    spot.position.copy(tip);
    spot.target.position.copy(crossAimCenter);
    spot.castShadow = true;
    spot.shadow.mapSize.set(512, 512);
    spot.shadow.camera.near = 0.25;
    spot.shadow.camera.far = 5.5;
    spot.shadow.bias = -0.0005;
    spot.shadow.normalBias = 0.02;
    spot.userData.baseIntensity = 28;
    spot.visible = false;
    root.add(spot);
    root.add(spot.target);
    return spot;
  });

  // Subtle neutral spill light emitted by the ceiling-suspended TV when powered ON
  const tvScreenLight = new THREE.PointLight(0xd4deec, 0, 6.0, 1.7);
  tvScreenLight.position.set(tvInfo.tvX + 0.7, tvInfo.tvY - 0.33, 0.0);
  tvScreenLight.visible = false;
  root.add(tvScreenLight);

  return {
    hemiLight,
    studioKey,
    studioRim,
    trussSoftboxLights,
    wallSoftboxLight,
    softboxLights,
    ceilingLights,
    crossLights,
    freeColorLights,
    tvScreenLight,
  };
}

export const CHAMBER_CROSS_COLOR_PRESETS = [
  { id: 'warm', label: 'Тёплый', r: 1.0, g: 0.945, b: 0.863 },
  { id: 'neutral', label: 'Белый', r: 1.0, g: 1.0, b: 1.0 },
  { id: 'amber', label: 'Янтарь', r: 1.0, g: 0.62, b: 0.2 },
  { id: 'red', label: 'Красный', r: 1.0, g: 0.22, b: 0.2 },
  { id: 'blue', label: 'Синий', r: 0.2, g: 0.48, b: 1.0 },
  { id: 'purple', label: 'Пурпур', r: 0.68, g: 0.28, b: 1.0 },
];

export const CHAMBER_LED_PRESETS = [
  {
    id: 'off',
    label: 'Выкл',
    leds: Array.from({ length: 4 }, () => ({ dimmer: 0, r: 0, g: 0, b: 0, w: 1 })),
  },
  {
    id: 'white',
    label: 'Белый',
    leds: Array.from({ length: 4 }, () => ({ dimmer: 1, r: 0, g: 0, b: 0, w: 1 })),
  },
  {
    id: 'worship',
    label: 'Поклонение',
    leds: [
      { dimmer: 1.0, r: 0.1, g: 0.28, b: 1.0, w: 0.05 }, // ВЛ
      { dimmer: 1.0, r: 0.56, g: 0.14, b: 1.0, w: 0.05 }, // ВП
      { dimmer: 1.0, r: 0.58, g: 0.16, b: 1.0, w: 0.04 }, // НЛ
      { dimmer: 1.0, r: 0.08, g: 0.36, b: 1.0, w: 0.04 }, // НП
    ],
  },
  {
    id: 'sunset',
    label: 'Закат',
    leds: [
      { dimmer: 1.0, r: 1.0, g: 0.58, b: 0.12, w: 0.1 }, // ВЛ
      { dimmer: 1.0, r: 1.0, g: 0.38, b: 0.08, w: 0.08 }, // ВП
      { dimmer: 1.0, r: 0.94, g: 0.16, b: 0.18, w: 0.04 }, // НЛ
      { dimmer: 1.0, r: 0.86, g: 0.14, b: 0.32, w: 0.04 }, // НП
    ],
  },
];

export const CHAMBER_LED_CHASES = [
  { id: 'chase_wave', label: 'Волна' },
  { id: 'chase_runner', label: 'Бегущий' },
  { id: 'chase_spectrum', label: 'Радуга' },
  { id: 'chase_pulse', label: 'Пульс' },
];

const _tmpChColor = new THREE.Color();
const _whiteColor = new THREE.Color(0xffffff);

export const hall1Definition = {
  id: 'hall-1',
  name: 'Камерный зал',
  shortName: 'Зал 1',
  subtitle: 'Архитектурный разрез · масштаб 1:1',
  meta: '18.0×6.5×3.6 м · сцена, ферма, 10 рядов, пульт',
  badge: '01',
  iconType: 'chamber',
  hasWindows: false,
  hasLedScreen: true,
  screenLabel: 'ТВ-экран',
  hasHdri: false,
  hasDmxConsole: false,
  hasChamberConsole: true,
  hasBooth: true,
  crossColorPresets: CHAMBER_CROSS_COLOR_PRESETS,
  ledPresets: CHAMBER_LED_PRESETS,
  ledChases: CHAMBER_LED_CHASES,
  fogDensity: 0.022,
  cameraBounds: {
    xMin: -8.6,
    xMax: 8.6,
    zMin: -2.9,
    zMax: 2.9,
    yMin: 0.65,
    yMaxAud: 3.35,
    yMaxBs: 3.35,
    prosceniumX: -9.0,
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
      pos: new THREE.Vector3(18.6, 3.8, 18.0),
      target: new THREE.Vector3(0.0, 1.35, -0.25),
      fov: 33,
    },
    section: {
      label: 'Камера 2',
      orbit: true,
      pos: new THREE.Vector3(0.0, 1.72, 38.8),
      target: new THREE.Vector3(0.0, 1.72, 0.0),
      fov: 28,
    },
    cam1: {
      label: 'Камера 3',
      pos: new THREE.Vector3(8.25, 2.04, 0.0),
      target: new THREE.Vector3(-7.0, 1.82, 0.0),
      fov: 34,
    },
    cam2: {
      label: 'Камера 4',
      pos: new THREE.Vector3(-1.15, 1.98, -2.94),
      target: new THREE.Vector3(-7.25, 1.78, 0.12),
      fov: 45,
    },
    booth: {
      label: 'Пульт (Booth)',
      orbit: true,
      isBooth: true,
      pos: new THREE.Vector3(8.86, 1.74, -1.41),
      target: new THREE.Vector3(7.5, 1.04, -1.41),
      fov: 74,
    },
  },
  animationShots: [
    {
      id: 'dolly_rear',
      cameraKey: 'cam1',
      label: 'Тележка сзади',
      duration: 7.0,
      type: 'dolly',
      fromPos: [8.25, 2.02, -1.2],
      toPos: [8.25, 2.02, 1.4],
      fromTarget: [-7.0, 1.75, 0.2],
      toTarget: [-7.0, 1.75, -0.2],
      fromFov: 36,
      toFov: 36,
    },
    {
      id: 'crane_right',
      cameraKey: 'cam2',
      label: 'Кран справа (дальний)',
      duration: 7.5,
      type: 'crane',
      fromPos: [0.5, 1.25, -2.75],
      toPos: [-1.35, 2.85, -1.75],
      arcOffset: [0.3, 0.25, -0.25],
      fromTarget: [-7.2, 1.5, 0.25],
      toTarget: [-7.65, 1.55, -0.15],
      fromFov: 43,
      toFov: 39,
    },
  ],
  build(scene) {
    const built = buildWorshipHallScene(scene);
    const {
      root,
      lights,
      materials,
      freeColorFaceMats,
      ledMeta,
      boothInteractiveGroup,
      boothStations,
      boothScreenMats,
      boothScreenTex,
      tvFreeshowCanvas,
      tvFreeshowTex,
      wallNegX,
      wallPosX,
      wallNegZ,
      wallPosZ,
      roofGroup,
    } = built;

    let cachedLedMult = 1.45;

    const cutawayDims = {
      halfL: HALL.length / 2,
      halfW: HALL.width / 2,
      wallThick: HALL.wallThick,
      audHeight: HALL.height,
      bsHeight: HALL.height,
      prosceniumX: -999,
      centerY: HALL.height * 0.5,
    };

    let lastCutawayState = {
      inside: false,
      posX: true,
      negX: true,
      posZ: true,
      negZ: true,
      roof: true,
      enabled: true,
    };

    function applySoftboxGroup(spotList, diffuserMat, cfg, softboxMult) {
      const dim = Math.max(0, Math.min(1, cfg?.dimmer ?? 0));
      const cct = Math.max(2700, Math.min(6500, cfg?.cct ?? 4500));
      const active = dim > 0.002;
      kelvinToColor(cct, _tmpChColor);

      spotList.forEach((spot) => {
        if (!spot) return;
        const base = spot.userData.baseIntensity || 44;
        spot.visible = active;
        if (active) {
          spot.color.copy(_tmpChColor);
          spot.intensity = base * softboxMult * dim;
        } else {
          spot.intensity = 0;
        }
      });

      if (diffuserMat) {
        if (active) {
          diffuserMat.color.copy(_tmpChColor).lerp(_whiteColor, 0.35);
          diffuserMat.emissive.copy(_tmpChColor);
          diffuserMat.emissiveIntensity = (0.35 + 2.15 * dim) * softboxMult;
          diffuserMat.roughness = 0.28;
          diffuserMat.envMapIntensity = 0.7;
        } else {
          diffuserMat.color.setHex(0x484b4f);
          diffuserMat.emissive.setHex(0x000000);
          diffuserMat.emissiveIntensity = 0.0;
          diffuserMat.roughness = 0.52;
          diffuserMat.envMapIntensity = 0.15;
        }
      }
    }

    function applyChamberLed(i, ch, ledMult) {
      const spot = lights.freeColorLights[i];
      const faceMat = freeColorFaceMats[i];
      const dim = Math.max(0, Math.min(1, ch?.dimmer ?? 0));
      const energy = applyRgbwToColor(_tmpChColor, ch?.r ?? 0, ch?.g ?? 0, ch?.b ?? 0, ch?.w ?? 0);
      const active = dim > 0.002 && energy > 0.002;

      if (spot) {
        spot.visible = active;
        if (active) {
          spot.color.copy(_tmpChColor);
          spot.intensity = spot.userData.baseIntensity * ledMult * dim * energy;
        } else {
          spot.intensity = 0;
        }
      }
      if (faceMat) {
        if (active) {
          faceMat.color.setHex(0xffffff);
          faceMat.emissive.copy(_tmpChColor);
          faceMat.emissiveIntensity = (0.45 + 1.85 * dim) * Math.max(0.7, ledMult * 0.85);
        } else {
          faceMat.color.setHex(0x383c42);
          faceMat.emissive.setHex(0x000000);
          faceMat.emissiveIntensity = 0.0;
        }
      }
    }

    return {
      root,
      lights,
      materials,
      ledMeta,
      boothInteractiveGroup,
      boothStations,
      tvFreeshowCanvas,
      markFreeshowTvUpdated() {
        tvFreeshowTex.needsUpdate = true;
      },
      setBoothHover(stationId) {
        Object.entries(boothStations).forEach(([id, info]) => {
          if (info?.mat) {
            const hovered = id === stationId;
            info.mat.emissiveIntensity = hovered
              ? info.baseEmissive + (id === 'x32' ? 0.38 : 0.52)
              : info.baseEmissive;
          }
        });
      },
      applyState({
        chamberState = null,
        stageDimmer = null,
        houseDimmer = null,
        screenEnabled = false,
        screenHasVideo = false,
        freeshowActive = false,
      }) {
        const hLvl = Math.max(
          0,
          Math.min(1, chamberState?.house?.dimmer ?? houseDimmer ?? 1.0)
        );
        const stageSb = chamberState?.softboxes?.stage || {
          dimmer: stageDimmer ?? 0.0,
          cct: 4500,
        };
        const wallSb = chamberState?.softboxes?.wall || {
          dimmer: stageDimmer ?? 0.0,
          cct: 4500,
        };
        const crossCfg = chamberState?.cross || {
          dimmer: 0.0,
          r: 1.0,
          g: 0.945,
          b: 0.863,
        };
        const leds = chamberState?.leds || CHAMBER_LED_PRESETS[0].leds;

        const houseOn = hLvl > 0.002;
        const sbEnergy = Math.max(
          Math.max(0, Math.min(1, stageSb.dimmer ?? 0)),
          Math.max(0, Math.min(1, wallSb.dimmer ?? 0))
        );
        const ledEnergy = chamberState?.activeChase
          ? 0.85
          : leds.reduce((acc, ch) => {
              const peak = Math.max(
                (ch?.r ?? 0) + (ch?.w ?? 0),
                (ch?.g ?? 0) + (ch?.w ?? 0),
                (ch?.b ?? 0) + (ch?.w ?? 0)
              );
              return acc + Math.max(0, Math.min(1, ch?.dimmer ?? 0)) * Math.min(1, peak);
            }, 0) / 4;
        const stageEnergy = Math.max(sbEnergy, ledEnergy);

        const exposure = 0.98 + hLvl * 0.14;
        const envIntensity = 0.32 + hLvl * 0.16;
        const hemi = 0.44 + hLvl * 0.24;
        const studioKey = 1.05 + hLvl * 0.45 + (1 - hLvl) * 0.15 * stageEnergy;
        const studioRim = 0.38 + hLvl * 0.14;
        const softboxMult = 1.45 - hLvl * 0.42;
        const ceilingMult = 1.32 - stageEnergy * 0.24;
        const crossMult = 1.55 - hLvl * 0.45;
        const ledMult = 1.65 - hLvl * 0.48;
        cachedLedMult = ledMult;

        lights.hemiLight.intensity = hemi;
        lights.studioKey.intensity = studioKey;
        lights.studioRim.intensity = studioRim;

        // Independent Bi-Color softbox groups
        applySoftboxGroup(
          lights.trussSoftboxLights,
          materials.softboxTrussDiffuser,
          stageSb,
          softboxMult
        );
        applySoftboxGroup(
          lights.wallSoftboxLight ? [lights.wallSoftboxLight] : [],
          materials.softboxWallDiffuser,
          wallSb,
          softboxMult
        );

        // Ceiling duty lights (strictly dark when dimmer == 0)
        lights.ceilingLights.forEach((pt) => {
          pt.visible = houseOn;
          pt.intensity = houseOn ? pt.userData.baseIntensity * ceilingMult * hLvl : 0;
        });
        if (houseOn) {
          materials.ledTube.color.setHex(0xffffff);
          materials.ledTube.emissive.setHex(0xf7fbff);
          materials.ledTube.emissiveIntensity = (0.45 + 3.0 * hLvl) * Math.max(0.55, ceilingMult);
          materials.ledTube.roughness = 0.15;
          materials.ledTube.envMapIntensity = 0.8;
        } else {
          materials.ledTube.color.setHex(0x42464b);
          materials.ledTube.emissive.setHex(0x000000);
          materials.ledTube.emissiveIntensity = 0.0;
          materials.ledTube.roughness = 0.45;
          materials.ledTube.envMapIntensity = 0.12;
        }

        // Cross RGB rear backlight halo (strictly dark when dimmer == 0 or RGB == 0)
        const cDim = Math.max(0, Math.min(1, crossCfg.dimmer ?? 0));
        const cR = Math.max(0, Math.min(1, crossCfg.r ?? 1.0));
        const cG = Math.max(0, Math.min(1, crossCfg.g ?? 0.945));
        const cB = Math.max(0, Math.min(1, crossCfg.b ?? 0.863));
        const crossOn = cDim > 0.002 && cR + cG + cB > 0.003;
        _tmpChColor.setRGB(cR, cG, cB, THREE.SRGBColorSpace);

        lights.crossLights.forEach((pt) => {
          pt.visible = crossOn;
          if (crossOn) {
            pt.color.copy(_tmpChColor);
            pt.intensity = pt.userData.baseIntensity * crossMult * cDim;
          } else {
            pt.intensity = 0;
          }
        });
        if (crossOn) {
          materials.crossGlow.color.copy(_tmpChColor).lerp(_whiteColor, 0.3);
          materials.crossGlow.emissive.copy(_tmpChColor);
          materials.crossGlow.emissiveIntensity = (0.65 + 2.65 * cDim) * Math.max(0.85, crossMult * 0.9);
          materials.crossGlow.roughness = 0.28;
          materials.crossGlow.envMapIntensity = 0.45;
        } else {
          materials.crossGlow.color.setHex(0x1a1d1f);
          materials.crossGlow.emissive.setHex(0x000000);
          materials.crossGlow.emissiveIntensity = 0.0;
          materials.crossGlow.roughness = 0.45;
          materials.crossGlow.envMapIntensity = 0.08;
        }

        // 4 Free Color RGBW LED PARs
        if (!chamberState?.activeChase) {
          for (let i = 0; i < 4; i++) {
            applyChamberLed(i, leds[i] || CHAMBER_LED_PRESETS[0].leds[i], ledMult);
          }
        }

        // Ceiling-suspended 16:9 TV state: YouTube hole-punch > FreeShow live slide > standby > off
        if (screenEnabled && screenHasVideo) {
          ledMeta.displayMesh.material = materials.tvHoleMat;
          lights.tvScreenLight.visible = true;
          lights.tvScreenLight.intensity = 3.2;
        } else if (freeshowActive) {
          ledMeta.displayMesh.material = materials.tvFreeshowMat;
          lights.tvScreenLight.visible = true;
          lights.tvScreenLight.intensity = 2.6;
        } else if (!screenEnabled) {
          ledMeta.displayMesh.material = materials.tvOffMat;
          lights.tvScreenLight.visible = false;
          lights.tvScreenLight.intensity = 0;
        } else {
          ledMeta.displayMesh.material = materials.tvStandbyMat;
          lights.tvScreenLight.visible = true;
          lights.tvScreenLight.intensity = 1.4;
        }

        return { exposure, envIntensity };
      },
      applyChase(chaseId, timeSec) {
        const ledMult = cachedLedMult;
        if (chaseId === 'chase_wave') {
          for (let i = 0; i < 4; i++) {
            const phase = timeSec * 2.1 - i * 0.85;
            const wave = 0.5 + 0.5 * Math.sin(phase);
            applyChamberLed(
              i,
              {
                dimmer: 0.35 + 0.65 * wave,
                r: 0.08 + 0.54 * wave,
                g: 0.25 + 0.22 * (1 - wave),
                b: 1.0,
                w: 0.05 + 0.12 * wave,
              },
              ledMult
            );
          }
        } else if (chaseId === 'chase_runner') {
          const head = ((timeSec * 2.4) % 4 + 4) % 4;
          for (let i = 0; i < 4; i++) {
            const d = Math.min(Math.abs(i - head), 4 - Math.abs(i - head));
            const pulse = Math.max(0.08, 1 - d * 0.72);
            applyChamberLed(
              i,
              {
                dimmer: pulse,
                r: 1.0,
                g: 0.48 * pulse + 0.12,
                b: 0.08,
                w: 0.45 * pulse * pulse,
              },
              ledMult
            );
          }
        } else if (chaseId === 'chase_spectrum') {
          for (let i = 0; i < 4; i++) {
            const hue = ((timeSec * 0.2 + i / 4) % 1 + 1) % 1;
            _tmpChColor.setHSL(hue, 0.92, 0.52);
            applyChamberLed(
              i,
              {
                dimmer: 1.0,
                r: _tmpChColor.r,
                g: _tmpChColor.g,
                b: _tmpChColor.b,
                w: 0.04,
              },
              ledMult
            );
          }
        } else if (chaseId === 'chase_pulse') {
          const breath = 0.5 + 0.5 * Math.sin(timeSec * 2.2);
          const odd = 0.5 + 0.5 * Math.sin(timeSec * 2.2 + Math.PI);
          for (let i = 0; i < 4; i++) {
            // Top pair (0,1) alternates with bottom pair (2,3)
            const p = i < 2 ? breath : odd;
            applyChamberLed(
              i,
              {
                dimmer: 0.35 + 0.65 * p,
                r: 0.92 * p + 0.08,
                g: 0.25 * (1 - p),
                b: 0.95 * (1 - p) + 0.18,
                w: 0.18 * p,
              },
              ledMult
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
        Object.values(boothScreenMats).forEach((m) => m?.dispose());
        Object.values(boothScreenTex).forEach((t) => t?.dispose());
        materials.tvFreeshowMat?.dispose();
        tvFreeshowTex?.dispose();
        disposeObject3D(root);
      },
    };
  },
};
