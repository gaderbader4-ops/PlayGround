// Chunk storage, block edits, glow lights and persistence helpers.
import { B, emitsLight } from './blocks.js';
import { CH, WH, SPAWN, ISLAND, SEA, WATER_TOP, generateChunk, heightAt, makeStructures } from './worldgen.js';

const GLOW_COLOR = [1.9, 0.95, 0.36];
const CRYSTAL_COLOR = [0.28, 1.05, 1.65];

export class World {
  constructor(seed) {
    this.seed = seed | 0;
    this.chunks = new Map();
    this.edits = new Map();
    this.editsByChunk = new Map();
    this.structures = makeStructures(this.seed);
    const sy = heightAt(Math.floor(SPAWN.x), Math.floor(SPAWN.z), this.seed) + 1;
    this.spawn = { x: SPAWN.x, y: sy, z: SPAWN.z };
  }

  key(cx, cz) { return cx + ',' + cz; }

  loadEdits(obj) {
    if (!obj || typeof obj !== 'object') return;
    for (const k of Object.keys(obj)) {
      const [x, y, z] = k.split(',').map(Number);
      const id = obj[k] | 0;
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) continue;
      this.addEdit(x, y, z, id);
    }
  }

  exportEdits() {
    const out = {};
    for (const [k, v] of this.edits) out[k] = v;
    return out;
  }

  addEdit(wx, wy, wz, id) {
    this.edits.set(wx + ',' + wy + ',' + wz, id);
    const ck = this.key(Math.floor(wx / CH), Math.floor(wz / CH));
    let arr = this.editsByChunk.get(ck);
    if (!arr) { arr = []; this.editsByChunk.set(ck, arr); }
    const existing = arr.find((e) => e[0] === wx && e[1] === wy && e[2] === wz);
    if (existing) existing[3] = id;
    else arr.push([wx, wy, wz, id]);
  }

  hasChunk(cx, cz) { return this.chunks.has(this.key(cx, cz)); }
  getChunk(cx, cz) { return this.chunks.get(this.key(cx, cz)); }

  ensureChunk(cx, cz) {
    const k = this.key(cx, cz);
    let c = this.chunks.get(k);
    if (c) return c;
    const g = generateChunk(this, cx, cz);
    c = { cx, cz, blocks: g.blocks, hmap: g.hmap, maxY: g.maxY, meshDirty: true, lights: [], opaque: null, water: null };
    this.chunks.set(k, c);
    this.scanLights(c);
    // Neighbours need a rebuild so border faces connect seamlessly.
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = this.chunks.get(this.key(cx + dx, cz + dz));
      if (n) n.meshDirty = true;
    }
    return c;
  }

  getBlock(wx, wy, wz) {
    if (wy < 0) return B.STONE;
    if (wy >= WH) return B.AIR;
    const x = Math.floor(wx), z = Math.floor(wz);
    const cx = Math.floor(x / CH), cz = Math.floor(z / CH);
    const c = this.chunks.get(cx + ',' + cz);
    if (!c) return B.AIR;
    const lx = x - cx * CH, lz = z - cz * CH;
    return c.blocks[(wy * CH + lz) * CH + lx];
  }

  setBlock(wx, wy, wz, id, record = true) {
    if (wy < 0 || wy >= WH) return false;
    wx = Math.floor(wx); wy = Math.floor(wy); wz = Math.floor(wz);
    const cx = Math.floor(wx / CH), cz = Math.floor(wz / CH);
    const c = this.getChunk(cx, cz);
    if (!c) return false;
    const lx = wx - cx * CH, lz = wz - cz * CH;
    const i = (wy * CH + lz) * CH + lx;
    const old = c.blocks[i];
    if (old === id) return false;
    c.blocks[i] = id;
    if (id !== B.AIR && wy + 1 > c.maxY) c.maxY = wy + 1;
    if (record) this.addEdit(wx, wy, wz, id);
    if (emitsLight(old) || emitsLight(id)) this.scanLights(c);
    c.meshDirty = true;
    if (lx === 0) { const n = this.getChunk(cx - 1, cz); if (n) n.meshDirty = true; }
    if (lx === CH - 1) { const n = this.getChunk(cx + 1, cz); if (n) n.meshDirty = true; }
    if (lz === 0) { const n = this.getChunk(cx, cz - 1); if (n) n.meshDirty = true; }
    if (lz === CH - 1) { const n = this.getChunk(cx, cz + 1); if (n) n.meshDirty = true; }
    return true;
  }

  scanLights(chunk) {
    const lights = [];
    const ox = chunk.cx * CH, oz = chunk.cz * CH;
    const max = Math.min(chunk.maxY + 1, WH);
    for (let y = 0; y < max; y++) {
      for (let z = 0; z < CH; z++) {
        for (let x = 0; x < CH; x++) {
          const id = chunk.blocks[(y * CH + z) * CH + x];
          if (id === B.GLOWSTONE || id === B.CRYSTAL) {
            const range = id === B.CRYSTAL ? 10.5 : 12.5;
            lights.push([ox + x + 0.5, y + 0.5, oz + z + 0.5, range, id]);
          }
        }
      }
    }
    chunk.lights = lights;
  }

  collectLights(px, py, pz, maxLights = 8, maxDist = 26) {
    const positions = new Float32Array(maxLights * 4);
    const colors = new Float32Array(maxLights * 3);
    const found = [];
    const pcx = Math.floor(px / CH), pcz = Math.floor(pz / CH);
    for (let dz = -2; dz <= 2; dz++) {
      for (let dx = -2; dx <= 2; dx++) {
        const c = this.chunks.get((pcx + dx) + ',' + (pcz + dz));
        if (!c) continue;
        for (const L of c.lights) {
          const d = Math.hypot(L[0] - px, L[1] - py, L[2] - pz);
          if (d < maxDist + L[3]) found.push([d, L]);
        }
      }
    }
    found.sort((a, b) => a[0] - b[0]);
    const n = Math.min(found.length, maxLights);
    for (let i = 0; i < n; i++) {
      const L = found[i][1];
      positions[i * 4] = L[0]; positions[i * 4 + 1] = L[1]; positions[i * 4 + 2] = L[2]; positions[i * 4 + 3] = L[3];
      const col = L[4] === B.CRYSTAL ? CRYSTAL_COLOR : GLOW_COLOR;
      colors[i * 3] = col[0]; colors[i * 3 + 1] = col[1]; colors[i * 3 + 2] = col[2];
    }
    return { positions, colors, count: n };
  }
}

export { CH, WH, SEA, WATER_TOP, SPAWN, ISLAND };
