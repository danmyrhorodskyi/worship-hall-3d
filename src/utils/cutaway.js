/**
 * Shared smart 4-wall + ceiling cutaway visibility calculator.
 *
 * Rules:
 * - Inside the building interior volume: ALL 4 walls and the ceiling stay visible.
 * - Directly overhead (or above roof footprint): ONLY the ceiling hides so all 4 walls
 *   remain readable as an architectural floorplan.
 * - Outside facing a single wall within ±22° (|n| <= sin(22°) ≈ 0.375): ONLY that wall hides.
 * - Outside at a diagonal corner angle: BOTH facing walls hide.
 * - Outside high and diagonal: BOTH facing walls AND the ceiling hide.
 */
export function computeCutawayVisibility(camPos, dims, enabled = true) {
  const {
    halfL,
    halfW,
    wallThick = 0.2,
    audHeight,
    bsHeight = audHeight,
    prosceniumX = -Infinity,
    centerY = audHeight * 0.5,
  } = dims;

  const ceilY = camPos.x < prosceniumX ? bsHeight : audHeight;

  // 1. Strictly inside the building -> show all 4 walls + ceiling
  const insideX = camPos.x >= -halfL - 0.04 && camPos.x <= halfL + 0.04;
  const insideZ = camPos.z >= -halfW - 0.04 && camPos.z <= halfW + 0.04;
  const insideY = camPos.y >= -0.25 && camPos.y <= ceilY + 0.04;

  const isInside = insideX && insideZ && insideY;

  // 2. Direction & elevation relative to hall center
  const vx = camPos.x;
  const vy = camPos.y - centerY;
  const vz = camPos.z;
  const horizDist = Math.hypot(vx, vz);
  const safeHoriz = Math.max(0.001, horizDist);
  const nx = vx / safeHoriz;
  const nz = vz / safeHoriz;

  if (!enabled) {
    return {
      inside: isInside,
      posX: true,
      negX: true,
      posZ: true,
      negZ: true,
      roof: true,
      nx: isInside ? 0 : nx,
      nz: isInside ? 0 : nz,
      enabled: false,
    };
  }

  if (isInside) {
    return {
      inside: true,
      posX: true,
      negX: true,
      posZ: true,
      negZ: true,
      roof: true,
      nx: 0,
      nz: 0,
      enabled: true,
    };
  }

  const elevRad = Math.atan2(vy, safeHoriz);

  const SIDE_TOL = 0.375; // sin(22 deg)
  const ROOF_HIDE_ELEV = 0.46; // ~26.4 deg
  const TOP_ONLY_ELEV = 1.18; // ~67.6 deg

  const overFootprint =
    camPos.x >= -halfL - wallThick &&
    camPos.x <= halfL + wallThick &&
    camPos.z >= -halfW - wallThick &&
    camPos.z <= halfW + wallThick &&
    camPos.y > ceilY;

  const hideRoof = overFootprint || (camPos.y > bsHeight + 0.35 && elevRad > ROOF_HIDE_ELEV);

  if (overFootprint || elevRad > TOP_ONLY_ELEV) {
    return {
      inside: false,
      posX: true,
      negX: true,
      posZ: true,
      negZ: true,
      roof: false,
      nx,
      nz,
      enabled: true,
    };
  }

  let hidePosX = camPos.x > halfL + 0.04 && nx > SIDE_TOL;
  let hideNegX = camPos.x < -halfL - 0.04 && nx < -SIDE_TOL;
  let hidePosZ = camPos.z > halfW + 0.04 && nz > SIDE_TOL;
  let hideNegZ = camPos.z < -halfW - 0.04 && nz < -SIDE_TOL;

  // Grazing-angle fallback when horizontally outside and none crossed SIDE_TOL
  if (!hidePosX && !hideNegX && !hidePosZ && !hideNegZ) {
    if (camPos.z > halfW + 0.04) hidePosZ = true;
    else if (camPos.z < -halfW - 0.04) hideNegZ = true;
    else if (camPos.x > halfL + 0.04) hidePosX = true;
    else if (camPos.x < -halfL - 0.04) hideNegX = true;
  }

  return {
    inside: false,
    posX: !hidePosX,
    negX: !hideNegX,
    posZ: !hidePosZ,
    negZ: !hideNegZ,
    roof: !hideRoof,
    nx,
    nz,
    enabled: true,
  };
}
