import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Merges static single-material meshes inside `root` into draw-call-efficient buffers
 * while staying in `root`'s local coordinate frame.
 */
export function optimizeStaticMeshes(root, excludeRoots = []) {
  root.updateMatrixWorld(true);
  const rootInverse = root.matrixWorld.clone().invert();

  const excludeSet = new Set();
  for (const ex of excludeRoots) {
    if (!ex) continue;
    ex.traverse((obj) => excludeSet.add(obj));
  }

  const buckets = new Map();
  root.traverse((obj) => {
    if (!obj.isMesh || excludeSet.has(obj)) return;
    if (Array.isArray(obj.material)) return;
    if (obj.matrixWorld.determinant() < 0) return;

    const key = `${obj.material.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        material: obj.material,
        castShadow: obj.castShadow,
        receiveShadow: obj.receiveShadow,
        meshes: [],
      };
      buckets.set(key, bucket);
    }
    bucket.meshes.push(obj);
  });

  const mergedGroup = new THREE.Group();
  mergedGroup.name = 'MergedStaticGeometry';
  root.add(mergedGroup);

  const removedGeometries = new Set();
  const relMatrix = new THREE.Matrix4();

  for (const bucket of buckets.values()) {
    if (bucket.meshes.length < 2) continue;

    const tempGeos = [];
    let canMerge = true;

    for (const mesh of bucket.meshes) {
      if (!mesh.geometry || !mesh.geometry.attributes?.position) {
        canMerge = false;
        break;
      }
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      if (!g.attributes.normal) {
        g.computeVertexNormals();
      }
      if (!g.attributes.uv) {
        g.setAttribute(
          'uv',
          new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)
        );
      }
      for (const attrName of Object.keys(g.attributes)) {
        if (attrName !== 'position' && attrName !== 'normal' && attrName !== 'uv') {
          g.deleteAttribute(attrName);
        }
      }
      g.morphAttributes = {};
      relMatrix.multiplyMatrices(rootInverse, mesh.matrixWorld);
      g.applyMatrix4(relMatrix);
      tempGeos.push(g);
    }

    if (!canMerge || tempGeos.length < 2) {
      for (const g of tempGeos) g.dispose();
      continue;
    }

    const merged = mergeGeometries(tempGeos, false);
    for (const g of tempGeos) g.dispose();

    if (!merged) continue;

    const mergedMesh = new THREE.Mesh(merged, bucket.material);
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    mergedGroup.add(mergedMesh);

    for (const mesh of bucket.meshes) {
      mesh.parent?.remove(mesh);
      removedGeometries.add(mesh.geometry);
    }
  }

  // Dispose only geometries no longer referenced by any remaining mesh
  const keptGeometries = new Set();
  root.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      keptGeometries.add(obj.geometry);
    }
  });
  for (const geo of removedGeometries) {
    if (!keptGeometries.has(geo)) {
      geo.dispose();
    }
  }

  // Prune empty non-excluded groups bottom-up
  function pruneEmptyGroups(node) {
    if (!node.children || node.children.length === 0) return;
    for (let i = node.children.length - 1; i >= 0; i--) {
      const child = node.children[i];
      pruneEmptyGroups(child);
      if (
        child.isGroup &&
        child !== mergedGroup &&
        !excludeSet.has(child) &&
        child.children.length === 0
      ) {
        node.remove(child);
      }
    }
  }
  pruneEmptyGroups(root);

  // Freeze matrices on static meshes and groups
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (obj.isMesh || obj.isGroup) {
      obj.matrixAutoUpdate = false;
    }
  });
}

const TEXTURE_KEYS = ['map', 'bumpMap', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap'];

/**
 * Recursively removes `root` from its parent and disposes all unique geometries,
 * materials, and textures under it to prevent GPU leaks when switching halls.
 */
export function disposeObject3D(root) {
  if (!root) return;

  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (obj.geometry) {
      geometries.add(obj.geometry);
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        materials.add(m);
        for (const key of TEXTURE_KEYS) {
          if (m[key] && typeof m[key].dispose === 'function') {
            textures.add(m[key]);
          }
        }
      }
    }
    if (obj.isLight && obj.shadow && obj.shadow.map) {
      obj.shadow.map.dispose();
      obj.shadow.map = null;
    }
  });

  root.parent?.remove(root);

  for (const tex of textures) tex.dispose();
  for (const mat of materials) mat.dispose();
  for (const geo of geometries) geo.dispose();
}
