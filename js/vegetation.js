// Low-poly desert vegetation. Everything is merged per plant and drawn as instanced
// meshes, so hundreds of palms, cacti and agaves cost only a handful of draw calls.
import { clamp, lerp, smoothstep, mulberry32, TAU } from './utils.js';
import { WATER_Y, LAKE, ROAD_HALF, WORLD_BOUND } from './routes.js';

export function tp(THREE, geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], order = 'XYZ') {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(p[0], p[1], p[2]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(r[0], r[1], r[2], order)),
    new THREE.Vector3(s[0], s[1], s[2])
  );
  return { geo, color, matrix: m };
}

export function mergeColored(THREE, parts) {
  const positions = [], normals = [], colors = [];
  const c = new THREE.Color();
  for (const part of parts) {
    let g = part.geo.index ? part.geo.toNonIndexed() : part.geo.clone();
    if (part.matrix) g.applyMatrix4(part.matrix);
    const p = g.attributes.position, n = g.attributes.normal;
    c.set(part.color === undefined ? 0xffffff : part.color);
    for (let i = 0; i < p.count; i++) {
      positions.push(p.getX(i), p.getY(i), p.getZ(i));
      normals.push(n.getX(i), n.getY(i), n.getZ(i));
      colors.push(c.r, c.g, c.b);
    }
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  out.computeBoundingSphere();
  return out;
}

function makePalmGeometry(THREE) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.18, 0.34, 5.7, 7, 3);
  trunk.translate(0, 2.85, 0);
  parts.push(tp(THREE, trunk, 0x76513a, [0, 0, 0], [0, 0, -0.055]));
  // Trunk segment rings for a little texture up close.
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.CylinderGeometry(0.27 - i * 0.025, 0.3 - i * 0.025, 0.16, 7, 1, true);
    parts.push(tp(THREE, ring, 0x5a3c29, [-0.055 * (i * 1.25), 0.8 + i * 1.25, 0]));
  }
  const crown = new THREE.SphereGeometry(0.52, 8, 6);
  parts.push(tp(THREE, crown, 0x4f6b2c, [-0.33, 5.62, 0], [0, 0, 0], [1, 0.72, 1]));

  const leafColors = [0x2d8d49, 0x3ba556, 0x267a40, 0x4bb45e];
  const count = 10;
  for (let j = 0; j < count; j++) {
    const leaf = new THREE.ConeGeometry(0.48, 3.9 + (j % 3) * 0.35, 4, 1);
    leaf.rotateX(Math.PI / 2);
    leaf.translate(0, 0, 1.7);
    leaf.scale(1, 0.2, 1);
    const yaw = (j / count) * TAU + (j % 2) * 0.18;
    const droop = 0.12 + (j % 3) * 0.2 + (j % 2) * 0.08;
    const m = new THREE.Matrix4().makeTranslation(-0.33, 5.62, 0)
      .multiply(new THREE.Matrix4().makeRotationY(yaw))
      .multiply(new THREE.Matrix4().makeRotationX(droop));
    parts.push({ geo: leaf, color: leafColors[j % leafColors.length], matrix: m });
  }
  const nutGeo = new THREE.SphereGeometry(0.22, 7, 5);
  parts.push(tp(THREE, nutGeo, 0x6a4427, [-0.1, 5.32, 0.28]));
  parts.push(tp(THREE, nutGeo, 0x7b5230, [0.16, 5.28, -0.22]));
  parts.push(tp(THREE, nutGeo, 0x5c3a20, [-0.42, 5.3, -0.2]));
  return mergeColored(THREE, parts);
}

function makeCactusGeometry(THREE) {
  const parts = [];
  const green = 0x3c8252, light = 0x4c9660, dark = 0x2f6e45;
  const trunk = new THREE.CylinderGeometry(0.29, 0.36, 3.5, 8, 4);
  parts.push(tp(THREE, trunk, green, [0, 1.75, 0]));
  parts.push(tp(THREE, new THREE.SphereGeometry(0.29, 8, 6), light, [0, 3.5, 0]));

  // Left arm.
  parts.push(tp(THREE, new THREE.CylinderGeometry(0.2, 0.22, 1.4, 7, 2), green, [-0.74, 2.25, 0]));
  parts.push(tp(THREE, new THREE.CylinderGeometry(0.2, 0.2, 0.62, 7, 1), green, [-0.45, 1.64, 0], [0, 0, Math.PI / 2]));
  parts.push(tp(THREE, new THREE.SphereGeometry(0.2, 7, 5), light, [-0.74, 2.95, 0]));

  // Right arm, a little higher.
  parts.push(tp(THREE, new THREE.CylinderGeometry(0.18, 0.2, 1.15, 7, 2), dark, [0.7, 2.2, 0]));
  parts.push(tp(THREE, new THREE.CylinderGeometry(0.19, 0.19, 0.58, 7, 1), dark, [0.44, 1.68, 0], [0, 0, Math.PI / 2]));
  parts.push(tp(THREE, new THREE.SphereGeometry(0.19, 7, 5), green, [0.7, 2.78, 0]));

  // Tiny desert blossoms.
  parts.push(tp(THREE, new THREE.SphereGeometry(0.085, 6, 4), 0xff5c8d, [0.1, 3.8, 0.08]));
  parts.push(tp(THREE, new THREE.SphereGeometry(0.07, 6, 4), 0xffc04d, [-0.82, 3.14, 0.1]));
  return mergeColored(THREE, parts);
}

function makeAgaveGeometry(THREE) {
  const parts = [];
  const cols = [0x5d9882, 0x4b8670, 0x71aa94, 0x518d77];
  const count = 10;
  for (let i = 0; i < count; i++) {
    const leaf = new THREE.ConeGeometry(0.18, 1.35 + (i % 3) * 0.3, 4, 1);
    leaf.translate(0, 0.7, 0);
    const angle = (i / count) * TAU + (i % 2) * 0.2;
    const tilt = 0.58 + (i % 3) * 0.17;
    const m = new THREE.Matrix4().makeTranslation(0, 0.04, 0)
      .multiply(new THREE.Matrix4().makeRotationY(angle))
      .multiply(new THREE.Matrix4().makeRotationZ(tilt));
    parts.push({ geo: leaf, color: cols[i % cols.length], matrix: m });
  }
  const center = new THREE.ConeGeometry(0.12, 1.25, 5, 1);
  center.translate(0, 0.7, 0);
  parts.push(tp(THREE, center, 0x82b9a2));
  return mergeColored(THREE, parts);
}

function makeBushGeometry(THREE) {
  const parts = [];
  const base = new THREE.IcosahedronGeometry(0.62, 0);
  const cols = [0x6d793a, 0x7b8546, 0x596a31, 0x858b4b];
  const defs = [
    [0, 0.42, 0, 1.0, 0.72, 1.0], [0.5, 0.32, 0.2, 0.7, 0.55, 0.7],
    [-0.45, 0.3, -0.15, 0.66, 0.52, 0.66], [0.1, 0.55, -0.4, 0.52, 0.45, 0.52]
  ];
  defs.forEach((d, i) => {
    parts.push(tp(THREE, base, cols[i % cols.length], [d[0], d[1], d[2]], [i, i * 1.7, 0], [d[3], d[4], d[5]]));
  });
  return mergeColored(THREE, parts);
}

export function createVegetation(scene, THREE, env, routeSystem) {
  const rng = mulberry32(50125);
  const group = new THREE.Group();
  group.name = 'vegetation';

  function nearRoad(x, z, minDist) {
    const nr = routeSystem.nearestRoad(x, z);
    return nr !== null && nr.dist < minDist;
  }
  function nearFestival(x, z, pad = 0) {
    const dx = (x - 55) / (59 + pad), dz = (z - 158) / (70 + pad);
    if (dx * dx + dz * dz < 1) return true;
    return Math.hypot(x - 78, z - 168) < 25 + pad;
  }
  function onLand(x, z, margin = 1.2) {
    return env.heightAt(x, z) > WATER_Y + margin;
  }

  function addInstances(geo, mat, items, opts = {}) {
    if (!items.length) return null;
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    items.forEach((it, i) => {
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(0, it.rot || 0, 0);
      const s = it.scale || 1;
      dummy.scale.set(s * (it.sx || 1), s * (it.sy || 1), s * (it.sz || 1));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (it.tint !== undefined) mesh.setColorAt(i, color.setScalar(it.tint));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = !!opts.castShadow;
    mesh.receiveShadow = !!opts.receiveShadow;
    mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }

  const foliageMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.0, envMapIntensity: 0.25 });

  // ---- Palms: lush ring around the lagoon + a few framing the festival plateau.
  const palms = [];
  for (let i = 0; i < 90 && palms.length < 30; i++) {
    const a = (i / 30) * TAU + (rng() - 0.5) * 0.4;
    const r = 1.64 + rng() * 0.34;
    const x = LAKE.x + Math.cos(a) * LAKE.sx * r + (rng() - 0.5) * 8;
    const z = LAKE.z + Math.sin(a) * LAKE.sz * r + (rng() - 0.5) * 8;
    if (Math.abs(x) > WORLD_BOUND - 10 || Math.abs(z) > WORLD_BOUND - 10) continue;
    if (!onLand(x, z, 1.0) || nearRoad(x, z, 15) || nearFestival(x, z)) continue;
    if (palms.some(p => Math.hypot(p.x - x, p.z - z) < 9)) continue;
    palms.push({ x, z, y: env.heightAt(x, z), rot: rng() * TAU, scale: 0.86 + rng() * 0.38, tint: 0.86 + rng() * 0.16 });
  }
  for (let i = 0; i < 120 && palms.length < 44; i++) {
    const a = rng() * TAU, r = 62 + rng() * 42;
    const x = 22 + Math.cos(a) * r, z = 165 + Math.sin(a) * r * 0.8;
    if (!onLand(x, z, 1.2) || nearRoad(x, z, 15) || nearFestival(x, z, 4)) continue;
    if (palms.some(p => Math.hypot(p.x - x, p.z - z) < 8)) continue;
    palms.push({ x, z, y: env.heightAt(x, z), rot: rng() * TAU, scale: 0.8 + rng() * 0.34, tint: 0.86 + rng() * 0.16 });
  }
  addInstances(makePalmGeometry(THREE), foliageMat, palms, { castShadow: true });

  // ---- Saguaro cacti scattered over the dry scrub.
  const cacti = [];
  for (let i = 0; i < 700 && cacti.length < 78; i++) {
    const x = (rng() * 2 - 1) * 545, z = (rng() * 2 - 1) * 530;
    if (!onLand(x, z, 2.6) || nearRoad(x, z, 15) || nearFestival(x, z)) continue;
    const lx = (x - LAKE.x) / (LAKE.sx * 1.7), lz = (z - LAKE.z) / (LAKE.sz * 1.7);
    if (Math.hypot(lx, lz) < 1.02) continue; // keep the lake bed clear
    if (x < -160 && z < -300) { if (rng() < 0.72) continue; } // sparser on the volcano
    if (cacti.some(p => Math.hypot(p.x - x, p.z - z) < 7)) continue;
    cacti.push({ x, z, y: env.heightAt(x, z), rot: rng() * TAU, scale: 0.68 + rng() * 0.62, tint: 0.88 + rng() * 0.16 });
  }
  addInstances(makeCactusGeometry(THREE), foliageMat, cacti, { castShadow: true });

  // ---- Blue agave fields (a nod to Jalisco) to the west of the festival.
  const agaves = [];
  for (let i = 0; i < 700 && agaves.length < 165; i++) {
    let x, z;
    if (i % 4 === 0) {
      x = (rng() * 2 - 1) * 520; z = (rng() * 2 - 1) * 500;
    } else {
      const row = Math.floor(rng() * 11) - 5;
      x = -125 + row * 15 + (rng() - 0.5) * 12;
      z = -25 + (rng() - 0.5) * 150;
    }
    if (!onLand(x, z, 2.2) || nearRoad(x, z, 12.5) || nearFestival(x, z)) continue;
    const lx = (x - LAKE.x) / LAKE.sx, lz = (z - LAKE.z) / LAKE.sz;
    if (Math.hypot(lx, lz) < 1.58) continue;
    if (agaves.some(p => Math.hypot(p.x - x, p.z - z) < 2.6)) continue;
    agaves.push({ x, z, y: env.heightAt(x, z), rot: rng() * TAU, scale: 0.75 + rng() * 0.55, tint: 0.86 + rng() * 0.2 });
  }
  addInstances(makeAgaveGeometry(THREE), foliageMat, agaves, {});

  // ---- Scrub bushes.
  const bushes = [];
  for (let i = 0; i < 900 && bushes.length < 190; i++) {
    const x = (rng() * 2 - 1) * 550, z = (rng() * 2 - 1) * 545;
    if (!onLand(x, z, 1.6) || nearRoad(x, z, 12) || nearFestival(x, z, 2)) continue;
    const lx = (x - LAKE.x) / LAKE.sx, lz = (z - LAKE.z) / LAKE.sz;
    if (Math.hypot(lx, lz) < 1.56) continue;
    bushes.push({
      x, z, y: env.heightAt(x, z) + 0.02, rot: rng() * TAU, scale: 0.7 + rng() * 0.75,
      tint: 0.82 + rng() * 0.3, sx: 0.85 + rng() * 0.4, sz: 0.85 + rng() * 0.4
    });
  }
  addInstances(makeBushGeometry(THREE), foliageMat, bushes, {});

  // ---- Boulders and volcanic rock outcrops.
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8f7a6d, roughness: 0.95, metalness: 0, flatShading: true, envMapIntensity: 0.25 });
  const rocks = [];
  for (let i = 0; i < 800 && rocks.length < 105; i++) {
    let x = (rng() * 2 - 1) * 548, z = (rng() * 2 - 1) * 540;
    const nearVolcano = i % 4 === 0;
    if (nearVolcano) {
      const a = rng() * TAU, r = 185 + rng() * 115;
      x = -300 + Math.cos(a) * r; z = -520 + Math.sin(a) * r * 0.85;
    }
    if (Math.abs(x) > 555 || Math.abs(z) > 555) continue;
    if (!onLand(x, z, 0.6) || nearRoad(x, z, 13.5) || nearFestival(x, z, 3)) continue;
    const lx = (x - LAKE.x) / LAKE.sx, lz = (z - LAKE.z) / LAKE.sz;
    if (Math.hypot(lx, lz) < 1.5) continue;
    const s = nearVolcano ? 1.6 + rng() * 3.2 : 0.4 + rng() * 1.6;
    rocks.push({
      x, z, y: env.heightAt(x, z) + s * 0.22, rot: rng() * TAU, scale: s,
      sx: 0.8 + rng() * 0.7, sy: 0.55 + rng() * 0.55, sz: 0.8 + rng() * 0.7,
      tint: 0.74 + rng() * 0.3
    });
  }
  addInstances(rockGeo, rockMat, rocks, { castShadow: false, receiveShadow: false });

  scene.add(group);
  return { group, counts: { palms: palms.length, cacti: cacti.length, agaves: agaves.length, bushes: bushes.length, rocks: rocks.length } };
}
