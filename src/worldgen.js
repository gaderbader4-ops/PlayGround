// Procedural terrain: a hand-tuned panorama near spawn + rolling wilderness beyond.
import { B, isCross, isOpaque } from './blocks.js';
import { fbm2, hash2i, clamp, lerp, smoothstep } from './math.js';

export const CH = 16;
export const WH = 80;
export const SEA = 30;
export const WATER_TOP = 0.86;

export const SPAWN = { x: 17.5, z: 1.5, lakeX: -12, lakeZ: 1 };
export const ISLAND = { x: -6, z: -2, r: 5.5 };

const gauss = (dx, dz, sx, sz) => Math.exp(-((dx * dx) / (2 * sx * sx) + (dz * dz) / (2 * sz * sz)));

export function rawHeight(wx, wz, seed) {
  const c = fbm2(wx * 0.0072 + 13.1, wz * 0.0072 - 4.3, 5, seed);
  const r = fbm2(wx * 0.021 + 41.7, wz * 0.021 + 17.2, 4, seed + 37);
  const d = fbm2(wx * 0.07 - 9.1, wz * 0.07 + 5.6, 2, seed + 91);
  let h = 29 + c * 9 + r * 3.4 + d * 0.9;

  // Calm lake basin west of spawn.
  const ld = Math.hypot((wx - SPAWN.lakeX) / 27, (wz - SPAWN.lakeZ) / 22);
  if (ld < 1.18) {
    const k = smoothstep(1.18, 0.55, ld);
    const basin = 24.2 + d * 0.9 + smoothstep(0.55, 0.0, ld) * 1.5;
    h = lerp(h, Math.min(h, basin), k * 0.96);
  }

  // Backdrop mountains framing the sunset, kept outside the lake floor.
  const upl = smoothstep(0.8, 1.12, ld);
  const g1 = gauss(wx + 54, wz + 21, 15, 13);
  const g2 = gauss(wx + 49, wz - 32, 14, 15);
  const g3 = gauss(wx + 45, wz + 50, 12, 12);
  h += upl * (g1 * 32 + g2 * 27 + g3 * 16) * (0.82 + 0.18 * r);

  // Island for the crystal spire.
  const id = Math.hypot(wx - ISLAND.x, wz - ISLAND.z);
  if (id < ISLAND.r + 0.5) {
    const k = smoothstep(ISLAND.r + 0.5, 2.2, id);
    h = lerp(h, 32.6 + d * 0.4, k);
  }

  // Gentle meadow at spawn.
  const sd = Math.hypot(wx - SPAWN.x, wz - SPAWN.z);
  if (sd < 10.5) {
    const k = smoothstep(10.5, 2.4, sd);
    h = lerp(h, 35.2 + d * 0.5, k * 0.92);
  }
  return h;
}

export function heightAt(wx, wz, seed) {
  return clamp(Math.floor(rawHeight(wx, wz, seed)), 3, WH - 10);
}

// Scenic set pieces, authored as block lists anchored to terrain height.
export function makeStructures(seed) {
  const list = [];
  {
    const cx = ISLAND.x, cz = ISLAND.z;
    const baseY = heightAt(cx, cz, seed);
    const blocks = [];
    const put = (x, y, z, id) => blocks.push([cx + x, y, cz + z, id]);
    const floorY = baseY + 1;
    for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) {
      const corner = Math.abs(dx) === 2 && Math.abs(dz) === 2;
      put(dx, floorY, dz, corner ? B.GLOWSTONE : B.STONE_BRICK);
    }
    const arms = [0, 6, 0, 5, 0, 7, 0, 4];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    dirs.forEach(([dx, dz], i) => {
      const top = arms[i];
      for (let y = 1; y <= top; y++) put(dx, floorY + y, dz, B.CRYSTAL);
    });
    for (let y = 1; y <= 10; y++) put(0, floorY + y, 0, B.CRYSTAL);
    put(1, floorY + 1, 1, B.CRYSTAL);
    put(-1, floorY + 1, -1, B.CRYSTAL);
    put(1, floorY + 2, 1, B.GLOWSTONE);
    put(-1, floorY + 2, -1, B.GLOWSTONE);
    list.push({ name: 'spire', cx, cz, blocks });
  }
  for (const [cx, cz] of [[26, 15], [13, 21]]) {
    const baseY = heightAt(cx, cz, seed);
    if (baseY <= SEA + 1 || baseY > 52) continue;
    const blocks = [];
    const put = (x, y, z, id) => blocks.push([cx + x, y, cz + z, id]);
    const fy = baseY + 1;
    for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) {
      const edge = Math.abs(dx) === 2 || Math.abs(dz) === 2;
      put(dx, fy, dz, edge ? B.STONE_BRICK : B.STONE_BRICK);
    }
    for (const [px, pz] of [[-2, -2], [2, -2], [2, 2], [-2, 2]]) {
      for (let y = 1; y <= 3; y++) put(px, fy + y, pz, B.STONE_BRICK);
      put(px, fy + 4, pz, B.GLOWSTONE);
    }
    put(0, fy + 1, 0, B.STONE_BRICK);
    put(0, fy + 2, 0, B.CRYSTAL);
    put(0, fy + 3, 0, B.GLOWSTONE);
    list.push({ name: 'shrine', cx, cz, blocks });
  }
  return list;
}

function treeAt(world, wx, wz) {
  const { seed, structures } = world;
  const h = heightAt(wx, wz, seed);
  if (h <= SEA + 1 || h > 49) return 0;
  if (Math.hypot(wx - SPAWN.x, wz - SPAWN.z) < 6.2) return 0;
  if (Math.hypot(wx - ISLAND.x, wz - ISLAND.z) < 8.5) return 0;
  // Keep the hero sightline open: frame it with trees on both sides.
  if (wx > -3 && wx < 14 && Math.abs(wz - 1) < 3.4) return 0;
  for (const s of structures) if (Math.hypot(wx - s.cx, wz - s.cz) < 5.2) return 0;
  const forest = fbm2(wx * 0.028 + 200.3, wz * 0.028 - 80.7, 2, seed + 301);
  const nearSpawn = 1 - smoothstep(6, 26, Math.hypot(wx - SPAWN.x, wz - SPAWN.z));
  const chance = 0.004 + smoothstep(-0.18, 0.3, forest) * 0.034 + nearSpawn * 0.012;
  const r = hash2i(wx, wz, seed + 901);
  if (r > chance) return 0;
  return 4 + Math.floor(hash2i(wx, wz, seed + 77) * 3);
}

export function generateChunk(world, cx, cz) {
  const { seed, structures } = world;
  const ox = cx * CH, oz = cz * CH;
  const blocks = new Uint8Array(CH * WH * CH);
  const hmap = new Int16Array(CH * CH);
  const idx = (x, y, z) => (y * CH + z) * CH + x;
  const set = (x, y, z, id) => {
    if (x < 0 || x >= CH || z < 0 || z >= CH || y < 1 || y >= WH) return;
    blocks[idx(x, y, z)] = id;
  };
  const setIfAir = (x, y, z, id) => {
    if (x < 0 || x >= CH || z < 0 || z >= CH || y < 1 || y >= WH) return;
    const i = idx(x, y, z);
    if (blocks[i] === 0) blocks[i] = id;
  };

  for (let z = 0; z < CH; z++) {
    for (let x = 0; x < CH; x++) {
      const wx = ox + x, wz = oz + z;
      const h = heightAt(wx, wz, seed);
      hmap[z * CH + x] = h;
      let top;
      if (h <= SEA + 1) top = hash2i(wx, wz, seed + 7) < 0.22 && h < SEA - 2 ? B.GRAVEL : B.SAND;
      else if (h >= 56) top = B.SNOW;
      else if (h >= 49) top = B.STONE;
      else top = B.GRASS;
      for (let y = 0; y <= h; y++) {
        let id = B.STONE;
        if (y === h) id = top;
        else if (y > h - 3) id = top === B.SAND || top === B.GRAVEL ? top : top === B.SNOW ? B.SNOW : B.DIRT;
        set(x, y, z, id);
      }
      for (let y = h + 1; y <= SEA; y++) set(x, y, z, B.WATER);
    }
  }

  // Structures.
  for (const s of structures) {
    for (const [wx, y, wz, id] of s.blocks) {
      const lx = wx - ox, lz = wz - oz;
      if (lx >= 0 && lx < CH && lz >= 0 && lz < CH) set(lx, y, lz, id);
    }
  }

  // Trees whose canopies reach into this chunk.
  for (let wz = oz - 2; wz < oz + CH + 2; wz++) {
    for (let wx = ox - 2; wx < ox + CH + 2; wx++) {
      const trunk = treeAt(world, wx, wz);
      if (!trunk) continue;
      const h = heightAt(wx, wz, seed);
      const lx = wx - ox, lz = wz - oz;
      const layers = [
        [1, 2, 0.55], [0, 2, 0.8], [-1, 2, 0.35], [-2, 1, 0.85], [-3, 1, 0.25],
      ];
      for (let y = 1; y <= trunk; y++) set(lx, h + y, lz, B.LOG);
      for (const [dy, rad, cornerKeep] of layers) {
        for (let dz = -rad; dz <= rad; dz++) {
          for (let dx = -rad; dx <= rad; dx++) {
            if (Math.abs(dx) === rad && Math.abs(dz) === rad) {
              if (hash2i(wx + dx, wz + dz, seed + 404 + dy) > cornerKeep) continue;
            }
            if (rad === 2 && Math.abs(dx) + Math.abs(dz) === 4 && hash2i(wx + dx, wz + dz, seed + 505 + dy) < 0.35) continue;
            setIfAir(lx + dx, h + trunk + dy, lz + dz, B.LEAVES);
          }
        }
      }
    }
  }

  // Meadow flora.
  for (let z = 0; z < CH; z++) {
    for (let x = 0; x < CH; x++) {
      const wx = ox + x, wz = oz + z;
      const h = hmap[z * CH + x];
      if (h + 1 >= WH || blocks[idx(x, h + 1, z)] !== 0) continue;
      if (blocks[idx(x, h, z)] !== B.GRASS) continue;
      if (h <= SEA + 1) continue;
      const near = 1 - smoothstep(5, 26, Math.hypot(wx - SPAWN.x, wz - SPAWN.z));
      const r = hash2i(wx, wz, seed + 555);
      const flowerChance = 0.014 + near * 0.028;
      const grassChance = 0.07 + near * 0.15;
      if (r < flowerChance) {
        set(x, h + 1, z, hash2i(wx, wz, seed + 12) < 0.5 ? B.FLOWER_RED : B.FLOWER_YELLOW);
      } else if (r < flowerChance + grassChance) {
        set(x, h + 1, z, B.TALL_GRASS);
      }
    }
  }

  // Edits from previous sessions.
  const edits = world.editsByChunk.get(cx + ',' + cz);
  if (edits) for (const [wx, y, wz, id] of edits) {
    const lx = wx - ox, lz = wz - oz;
    if (lx >= 0 && lx < CH && lz >= 0 && lz < CH && y >= 0 && y < WH) set(lx, y, lz, id);
  }

  let maxY = 0;
  for (let y = WH - 1; y >= 0 && !maxY; y--) {
    for (let i = 0; i < CH * CH; i++) if (blocks[y * CH * CH + i] !== 0) { maxY = y + 1; break; }
  }
  return { blocks, hmap, maxY };
}
