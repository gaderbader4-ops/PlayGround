// Chunk -> vertex buffers. Opaque terrain, cutout plants and water share world-space vertices.
import { B, BLOCKS, T, isOpaque, isCross } from './blocks.js';
import { CH, WH, SEA, WATER_TOP } from './worldgen.js';

const TILE = 1 / 8;
const tileUV = [];
for (let t = 0; t < 64; t++) {
  const u0 = (t % 8) * TILE, v0 = Math.floor(t / 8) * TILE, u1 = u0 + TILE, v1 = v0 + TILE;
  // Order matches face corners: bottom-left, bottom-right, top-right, top-left.
  tileUV[t] = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
}

// Normal, vertices (BL, BR, TR, TL) in CCW order, and in-plane axes for AO.
export const FACES = [
  { n: [1, 0, 0], v: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], a: 1, b: 2 },
  { n: [-1, 0, 0], v: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], a: 1, b: 2 },
  { n: [0, 1, 0], v: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], a: 0, b: 2 },
  { n: [0, -1, 0], v: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], a: 0, b: 2 },
  { n: [0, 0, 1], v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], a: 0, b: 1 },
  { n: [0, 0, -1], v: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]], a: 0, b: 1 },
];
const AO_LEVELS = [0.46, 0.64, 0.82, 1.0];

function cornerAO(world, fx, fy, fz, corner, a, b) {
  const sa = corner[a] ? 1 : -1;
  const sb = corner[b] ? 1 : -1;
  const a1 = a === 0 ? sa : 0, a2 = a === 1 ? sa : 0, a3 = a === 2 ? sa : 0;
  const b1 = b === 0 ? sb : 0, b2 = b === 1 ? sb : 0, b3 = b === 2 ? sb : 0;
  const s1 = isOpaque(world.getBlock(fx + a1, fy + a2, fz + a3)) ? 1 : 0;
  const s2 = isOpaque(world.getBlock(fx + b1, fy + b2, fz + b3)) ? 1 : 0;
  if (s1 && s2) return 0;
  const c = isOpaque(world.getBlock(fx + a1 + b1, fy + a2 + b2, fz + a3 + b3)) ? 1 : 0;
  return 3 - (s1 + s2 + c);
}

export function buildChunkGeometry(world, chunk) {
  const ox = chunk.cx * CH, oz = chunk.cz * CH;
  const opaque = [];
  const water = [];
  const blocks = chunk.blocks;
  const maxY = Math.min(chunk.maxY + 1, WH - 1);
  const get = (wx, wy, wz) => world.getBlock(wx, wy, wz);

  for (let y = 0; y <= maxY; y++) {
    for (let z = 0; z < CH; z++) {
      for (let x = 0; x < CH; x++) {
        const id = blocks[(y * CH + z) * CH + x];
        if (id === 0) continue;
        const wx = ox + x, wz = oz + z;
        const def = BLOCKS[id];

        if (id === B.WATER) {
          const wquad = (face, topLift) => {
            const f = FACES[face];
            for (const k of [0, 1, 2, 0, 2, 3]) {
              const c = f.v[k];
              const isTop = c[1] === 1;
              water.push(
                wx + c[0], y + (isTop ? WATER_TOP : 0), wz + c[2],
                topLift && isTop ? 1 : 0,
              );
            }
          };
          const above = get(wx, y + 1, wz);
          if (above !== B.WATER && !isOpaque(above)) wquad(2, true);
          if (get(wx + 1, y, wz) !== B.WATER && !isOpaque(get(wx + 1, y, wz))) wquad(0, false);
          if (get(wx - 1, y, wz) !== B.WATER && !isOpaque(get(wx - 1, y, wz))) wquad(1, false);
          if (get(wx, y, wz + 1) !== B.WATER && !isOpaque(get(wx, y, wz + 1))) wquad(4, false);
          if (get(wx, y, wz - 1) !== B.WATER && !isOpaque(get(wx, y, wz - 1))) wquad(5, false);
          continue;
        }

        if (isCross(id)) {
          const uvs = tileUV[def.tiles.side];
          const lo = 0.1, hi = 0.9, top = 0.96;
          const planes = [
            [[lo, 0, lo], [hi, 0, hi]],
            [[hi, 0, lo], [lo, 0, hi]],
          ];
          for (const [[x0, , z0], [x1, , z1]] of planes) {
            const corners = [[x0, 0, z0, 0], [x1, 0, z1, 0], [x1, top, z1, 1], [x0, top, z0, 1]];
            for (const order of [[0, 1, 2, 0, 2, 3], [0, 2, 1, 0, 3, 2]]) {
              for (const k of order) {
                const c = corners[k];
                const uv = uvs[k];
                opaque.push(wx + c[0], y + c[1], wz + c[2], 0, 1, 0, uv[0], uv[1], 1.0, c[3], 0);
              }
            }
          }
          continue;
        }

        for (let fi = 0; fi < 6; fi++) {
          const f = FACES[fi];
          const nb = get(wx + f.n[0], y + f.n[1], wz + f.n[2]);
          if (isOpaque(nb)) continue;
          if (id === B.GLASS && nb === B.GLASS) continue;
          const tile = fi === 2 ? def.tiles.top : fi === 3 ? def.tiles.bottom : def.tiles.side;
          const uvs = tileUV[tile];
          const fx = wx + f.n[0], fy = y + f.n[1], fz = wz + f.n[2];
          const aos = [0, 0, 0, 0];
          for (let k = 0; k < 4; k++) aos[k] = AO_LEVELS[cornerAO(world, fx, fy, fz, f.v[k], f.a, f.b)];
          const sway = id === B.LEAVES ? 0.3 : 0;
          const emit = def.emit ? 1 : 0;
          for (const k of [0, 1, 2, 0, 2, 3]) {
            const c = f.v[k];
            const uv = uvs[k];
            opaque.push(wx + c[0], y + c[1], wz + c[2], f.n[0], f.n[1], f.n[2], uv[0], uv[1], aos[k], sway, emit);
          }
        }
      }
    }
  }
  return {
    opaque: new Float32Array(opaque),
    water: new Float32Array(water),
  };
}
