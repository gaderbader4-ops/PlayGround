// Procedural 16x16 pixel-art texture atlas (8x8 tiles, rendered at 32px each) and isometric hotbar icons.
import { T, BLOCKS } from './blocks.js';

export const ATLAS_TILES = 8;
export const TILE_PX = 32;
export const ATLAS_PX = ATLAS_TILES * TILE_PX;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const pick = (r, pal) => pal[Math.min(pal.length - 1, Math.floor(r() * pal.length))];

function paintTile(ctx, tile, fn) {
  const ox = (tile % ATLAS_TILES) * TILE_PX, oy = Math.floor(tile / ATLAS_TILES) * TILE_PX;
  const px = (x, y, col, a = 1) => {
    if (x < 0 || x > 15 || y < 0 || y > 15) return;
    ctx.fillStyle = typeof col === 'string' ? col : css(col, a);
    ctx.fillRect(ox + x * 2, oy + y * 2, 2, 2);
  };
  fn(px);
}

export function createAtlasCanvas() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = ATLAS_PX;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  const greens = [[84, 156, 58], [98, 172, 64], [74, 142, 54], [114, 188, 72], [130, 200, 82], [66, 130, 50]];
  const grassBlade = [[112, 186, 72], [134, 204, 86], [88, 160, 60], [70, 136, 52], [150, 214, 96]];
  const dirtPal = [[108, 76, 48], [94, 65, 41], [120, 86, 54], [82, 56, 36], [130, 96, 62], [100, 70, 44]];
  const stonePal = [[118, 124, 130], [108, 114, 121], [128, 134, 140], [100, 106, 113], [138, 144, 150]];
  const sandPal = [[220, 203, 146], [212, 194, 135], [228, 212, 158], [201, 181, 120], [236, 222, 170]];

  // 0 — grass top
  paintTile(ctx, T.GRASS_TOP, (px) => {
    const r = rng(101);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, greens));
    for (let i = 0; i < 7; i++) {
      const x = 1 + Math.floor(r() * 14), y = 1 + Math.floor(r() * 13);
      px(x, y, [154, 218, 100]); px(x, y + 1, [68, 132, 52]);
    }
  });

  // 1 — grass side
  paintTile(ctx, T.GRASS_SIDE, (px) => {
    const r = rng(102);
    const depths = [];
    for (let x = 0; x < 16; x++) depths.push(3 + Math.floor(r() * 3));
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      if (y < depths[x]) px(x, y, pick(r, y === depths[x] - 1 ? [72, 140, 54] : greens));
      else if (y === depths[x]) px(x, y, [66, 112, 46]);
      else px(x, y, pick(r, dirtPal));
    }
  });

  // 2 — dirt
  paintTile(ctx, T.DIRT, (px) => {
    const r = rng(103);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, dirtPal));
    for (let i = 0; i < 5; i++) { const x = 1 + Math.floor(r() * 13), y = 1 + Math.floor(r() * 13); px(x, y, [150, 112, 74]); px(x + 1, y, [84, 58, 38]); }
  });

  // 3 — stone
  paintTile(ctx, T.STONE, (px) => {
    const r = rng(104);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, stonePal));
    const cracks = [
      [[3, 4], [4, 4], [5, 5], [5, 6], [6, 6], [7, 7], [7, 8], [8, 8]],
      [[11, 2], [11, 3], [12, 4], [12, 5], [11, 6]],
      [[2, 11], [3, 11], [4, 12], [5, 12], [6, 13]],
      [[12, 11], [13, 12], [13, 13], [14, 13]],
      [[8, 11], [9, 11], [10, 10]],
    ];
    for (const line of cracks) for (const [x, y] of line) { px(x, y, [84, 90, 97]); px(x, y - 1, [142, 148, 154]); }
  });

  // 4 — sand
  paintTile(ctx, T.SAND, (px) => {
    const r = rng(105);
    for (let y = 0; y < 16; y++) {
      const ripple = Math.floor(2.2 + Math.sin(y * 1.1 + 0.7) * 1.6);
      for (let x = 0; x < 16; x++) {
        const c = (x + ripple) % 8 === 0 ? [196, 176, 114] : pick(r, sandPal);
        px(x, y, c);
      }
    }
    for (let i = 0; i < 6; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), [166, 142, 92]);
  });

  // 5 — log side
  paintTile(ctx, T.LOG_SIDE, (px) => {
    const r = rng(106);
    const colShade = [0, 1, 2, 0, 3, 1, 0, 2, 3, 0, 1, 2, 0, 3, 1, 2];
    const shades = [[110, 76, 44], [96, 65, 37], [124, 88, 52], [70, 46, 26]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      let c = shades[colShade[x]];
      if (r() < 0.22) c = r() < 0.5 ? [88, 59, 34] : [132, 95, 57];
      if (x === 3 || x === 10) c = [66, 43, 24];
      px(x, y, c);
    }
    const knotY = 6 + Math.floor(r() * 4);
    for (let x = 6; x <= 9; x++) { px(x, knotY, [62, 40, 22]); px(x, knotY + 1, [62, 40, 22]); if (x > 6 && x < 9) { px(x, knotY - 1, [120, 84, 50]); px(x, knotY + 2, [120, 84, 50]); } }
  });

  // 6 — log top
  paintTile(ctx, T.LOG_TOP, (px) => {
    const r = rng(107);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const d = Math.hypot(x - 7.5, y - 7.5) / 10.6;
      const wobble = Math.sin(x * 1.3 + y * 0.7) * 0.035;
      const ring = Math.floor((d + wobble) * 6.5);
      let c;
      if (d > 0.88) c = [88, 59, 34];
      else if (ring <= 1) c = [124, 88, 52];
      else c = ring % 2 === 0 ? [176, 134, 82] : [146, 106, 63];
      if (d < 0.9 && r() < 0.12) c = [136, 98, 58];
      px(x, y, c);
    }
    for (const [x, y] of [[7, 7], [8, 8], [7, 8], [8, 7]]) px(x, y, [106, 72, 42]);
  });

  // 7 — leaves
  paintTile(ctx, T.LEAVES, (px) => {
    const r = rng(108);
    const pal = [[31, 86, 38], [42, 108, 46], [56, 132, 54], [74, 154, 62], [92, 174, 72], [24, 68, 34]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, pal));
    for (let i = 0; i < 14; i++) { const x = 1 + Math.floor(r() * 13), y = 1 + Math.floor(r() * 12); px(x, y, [112, 186, 82]); px(x + 1, y + 1, [26, 72, 34]); }
  });

  // 8 — planks
  paintTile(ctx, T.PLANKS, (px) => {
    const r = rng(109);
    for (let y = 0; y < 16; y++) {
      const board = Math.floor(y / 4);
      const seamX = [3, 10, 5, 12][board];
      for (let x = 0; x < 16; x++) {
        let c = board % 2 ? [184, 140, 86] : [172, 128, 77];
        if (y % 4 === 3) c = [112, 78, 44];
        else if (y % 4 === 0) c = [198, 154, 99];
        else if (x === seamX) c = [104, 72, 40];
        else if (r() < 0.2) c = board % 2 ? [160, 118, 70] : [150, 110, 64];
        px(x, y, c);
      }
    }
    for (const [x, y] of [[7, 1], [12, 5], [2, 9], [7, 13]]) { px(x, y, [124, 88, 50]); px(x + 1, y, [124, 88, 50]); }
  });

  // 9 — brick
  paintTile(ctx, T.BRICK, (px) => {
    const r = rng(110);
    for (let y = 0; y < 16; y++) {
      const row = Math.floor(y / 4);
      const off = row % 2 ? 4 : 0;
      for (let x = 0; x < 16; x++) {
        const mortar = y % 4 === 3 || (x + off) % 8 === 0;
        if (mortar) { px(x, y, [196, 186, 168]); continue; }
        const brickId = Math.floor((x + off) / 8) + row * 3;
        const v = Math.sin(brickId * 12.9898) * 0.5 + 0.5;
        let c = [150 + v * 26, 70 + v * 16, 52 + v * 12];
        if (y % 4 === 0) c = [c[0] + 18, c[1] + 14, c[2] + 10];
        if (r() < 0.12) c = [c[0] - 18, c[1] - 10, c[2] - 8];
        px(x, y, c);
      }
    }
  });

  // 10 — glowstone
  paintTile(ctx, T.GLOWSTONE, (px) => {
    const r = rng(111);
    const pal = [[255, 206, 92], [255, 232, 142], [255, 246, 204], [238, 164, 58], [206, 122, 40], [255, 218, 118]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, pal));
    for (const [x, y] of [[4, 4], [11, 5], [7, 10], [12, 12], [3, 11]]) {
      px(x, y, [255, 253, 232]); px(x + 1, y, [255, 240, 178]); px(x, y + 1, [255, 240, 178]); px(x + 1, y + 1, [252, 212, 108]);
    }
  });

  // 11 — water swatch
  paintTile(ctx, T.WATER, (px) => {
    const r = rng(112);
    const pal = [[48, 130, 196], [60, 150, 214], [40, 114, 180], [88, 178, 232], [34, 100, 164]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, ((x + y * 2) % 7 === 0) ? [110, 196, 240] : pick(r, pal));
  });

  // 12 — poppy
  paintTile(ctx, T.FLOWER_RED, (px) => {
    const r = rng(113);
    px(7, 8, [64, 126, 52]); px(8, 9, [64, 126, 52]); px(7, 10, [54, 112, 46]); px(7, 11, [54, 112, 46]); px(8, 12, [54, 112, 46]); px(7, 13, [64, 126, 52]); px(7, 14, [54, 112, 46]); px(8, 15, [54, 112, 46]);
    px(5, 11, [70, 140, 56]); px(6, 11, [84, 158, 62]); px(4, 10, [84, 158, 62]);
    px(9, 12, [70, 140, 56]); px(10, 12, [84, 158, 62]); px(11, 11, [84, 158, 62]);
    const petals = [[6, 3], [7, 2], [8, 2], [9, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [6, 6], [7, 6], [8, 6], [9, 6], [7, 3], [8, 3]];
    for (const [x, y] of petals) px(x, y, pick(r, [[222, 52, 52], [238, 74, 68], [188, 34, 42]]));
    px(7, 4, [255, 214, 92]); px(8, 4, [255, 226, 120]); px(7, 5, [255, 198, 72]); px(8, 5, [72, 30, 32]);
    px(6, 3, [255, 118, 104]); px(9, 3, [255, 118, 104]);
  });

  // 13 — dandelion
  paintTile(ctx, T.FLOWER_YELLOW, (px) => {
    px(7, 8, [58, 118, 48]); px(8, 9, [58, 118, 48]); px(7, 10, [50, 104, 42]); px(7, 11, [50, 104, 42]); px(8, 12, [50, 104, 42]); px(7, 13, [58, 118, 48]); px(7, 14, [50, 104, 42]); px(8, 15, [50, 104, 42]);
    px(5, 12, [74, 146, 56]); px(6, 11, [88, 162, 64]); px(9, 12, [74, 146, 56]); px(10, 11, [88, 162, 64]);
    const petals = [[6, 3], [7, 2], [8, 2], [9, 3], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [6, 6], [7, 6], [8, 6], [9, 6]];
    for (const [x, y] of petals) px(x, y, ((x + y) % 3 === 0) ? [255, 238, 128] : [248, 206, 62]);
    for (const [x, y] of [[7, 3], [8, 3], [7, 4], [8, 4], [7, 5], [8, 5]]) px(x, y, [232, 162, 42]);
    px(7, 4, [255, 248, 180]); px(8, 4, [255, 222, 98]);
  });

  // 14 — tall grass
  paintTile(ctx, T.TALL_GRASS, (px) => {
    const r = rng(114);
    const blades = [
      [3, 8, -1], [5, 5, -1], [6, 9, 1], [8, 4, 0], [9, 3, 1], [10, 7, 1], [12, 6, 1], [13, 10, -1], [2, 12, 0], [7, 11, 0],
    ];
    const pal = [[70, 140, 54], [92, 168, 64], [112, 188, 74], [60, 124, 48], [130, 198, 84]];
    for (const [bx, top, lean] of blades) {
      const base = [92, 168, 64];
      for (let y = 15; y >= top; y--) {
        const t = (15 - y) / (15 - top + 1);
        const x = bx + Math.round(lean * t * 1.5);
        px(x, y, y === top ? [148, 208, 92] : pick(r, pal));
      }
      px(Math.max(0, bx + lean), top, [158, 216, 100]);
      px(Math.min(15, bx + (lean ? 1 : 0)), 15, [96, 160, 62]);
    }
  });

  // 15 — glass (alpha cutout)
  paintTile(ctx, T.GLASS, (px) => {
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const border = x === 0 || x === 15 || y === 0 || y === 15;
      if (border) px(x, y, [208, 240, 252], 0.86);
      else if (x === 1 || x === 14 || y === 1 || y === 14) px(x, y, [160, 224, 246], 0.32);
      else px(x, y, [150, 220, 245], 0.045);
    }
    const streaks = [[4, 10], [5, 9], [6, 8], [7, 7], [8, 6], [9, 5], [10, 4], [11, 3], [8, 10], [9, 9], [10, 8], [11, 7], [3, 5], [4, 4]];
    for (const [x, y] of streaks) px(x, y, [255, 255, 255], 0.78);
    px(12, 11, [255, 255, 255], 0.7); px(11, 12, [255, 255, 255], 0.55);
  });

  // 16 — stone bricks
  paintTile(ctx, T.STONE_BRICK, (px) => {
    const r = rng(116);
    for (let y = 0; y < 16; y++) {
      const row = Math.floor(y / 4), off = row % 2 ? 4 : 0;
      for (let x = 0; x < 16; x++) {
        const mortar = y % 4 === 3 || (x + off) % 8 === 0;
        if (mortar) { px(x, y, [72, 80, 88]); continue; }
        const bid = Math.floor((x + off) / 8) + row * 5;
        const v = Math.sin(bid * 9.7) * 0.5 + 0.5;
        let c = [110 + v * 18, 118 + v * 18, 127 + v * 18];
        if (y % 4 === 0) c = [c[0] + 22, c[1] + 22, c[2] + 22];
        if (y % 4 === 2) c = [c[0] - 12, c[1] - 12, c[2] - 12];
        if (r() < 0.1) c = [c[0] - 14, c[1] - 14, c[2] - 10];
        px(x, y, c);
      }
    }
  });

  // 17 — crystal
  paintTile(ctx, T.CRYSTAL, (px) => {
    const r = rng(117);
    const facet = (x, y) => {
      const a = x + y, b = x - y + 16;
      if (a < 11) return 0;
      if (b < 12) return 1;
      if (a > 21) return 2;
      if (b > 21) return 3;
      return 4;
    };
    const pal = [
      [[74, 192, 246], [104, 226, 255], [62, 156, 232]],
      [[112, 236, 255], [150, 248, 255], [88, 210, 250]],
      [[92, 122, 248], [132, 114, 255], [72, 94, 220]],
      [[134, 104, 250], [174, 132, 255], [98, 76, 214]],
      [[70, 202, 250], [96, 224, 255], [118, 158, 255]],
    ];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, pal[facet(x, y)]));
    const streaks = [[4, 4], [5, 3], [6, 4], [7, 5], [8, 6], [9, 5], [10, 4], [5, 7], [4, 8], [10, 8], [11, 7], [6, 9], [7, 8], [9, 9], [10, 10]];
    for (const [x, y] of streaks) px(x, y, [224, 255, 255]);
    for (const [x, y] of [[3, 3], [12, 4], [3, 12], [12, 12], [7, 12], [8, 3]]) px(x, y, [255, 255, 255]);
    for (let i = 0; i < 8; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), [44, 86, 196]);
  });

  // 18 — snow
  paintTile(ctx, T.SNOW, (px) => {
    const r = rng(118);
    const pal = [[238, 244, 253], [226, 235, 248], [250, 252, 255], [212, 226, 244], [242, 248, 255]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, pal));
    for (let i = 0; i < 5; i++) px(Math.floor(r() * 16), Math.floor(r() * 16), [255, 255, 255]);
  });

  // 19 — gravel
  paintTile(ctx, T.GRAVEL, (px) => {
    const r = rng(119);
    const pal = [[128, 124, 120], [102, 98, 96], [152, 146, 140], [112, 104, 96], [86, 84, 86], [138, 130, 122]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, pick(r, pal));
    for (let i = 0; i < 8; i++) { const x = Math.floor(r() * 14), y = Math.floor(r() * 14); px(x, y, [170, 164, 156]); px(x + 1, y + 1, [72, 70, 72]); }
  });

  return cv;
}

// ---------- Block icons & particle colors ----------
const tintCache = new Map();
function tintedTile(atlas, tile, mult, key) {
  const k = tile + ':' + key;
  if (tintCache.has(k)) return tintCache.get(k);
  const c = document.createElement('canvas');
  c.width = c.height = TILE_PX;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  const sx = (tile % ATLAS_TILES) * TILE_PX, sy = Math.floor(tile / ATLAS_TILES) * TILE_PX;
  x.drawImage(atlas, sx, sy, TILE_PX, TILE_PX, 0, 0, TILE_PX, TILE_PX);
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = `rgba(4,8,14,${1 - mult})`;
  x.fillRect(0, 0, TILE_PX, TILE_PX);
  tintCache.set(k, c);
  return c;
}

export function createBlockIcon(atlas, blockId, size = 96) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const def = BLOCKS[blockId];
  const S = size;
  const Tp = [S * 0.5, S * 0.06], Rp = [S * 0.94, S * 0.28], Cp = [S * 0.5, S * 0.5], Lp = [S * 0.06, S * 0.28];
  const L2 = [S * 0.06, S * 0.76], C2 = [S * 0.5, S * 0.95], R2 = [S * 0.94, S * 0.76];
  const drawFace = (img, O, U, V, tint) => {
    const a = (U[0] - O[0]) / TILE_PX, b = (U[1] - O[1]) / TILE_PX;
    const c = (V[0] - O[0]) / TILE_PX, d = (V[1] - O[1]) / TILE_PX;
    ctx.save();
    ctx.setTransform(a, b, c, d, O[0], O[1]);
    ctx.drawImage(tintedTile(atlas, img, tint, 'tint' + tint), 0, 0);
    ctx.restore();
  };
  // Top face: O=T, U=R, V=L. Left: O=L, U=C, V=L2. Right: O=C, U=R, V=C2.
  drawFace(def.tiles.top, Tp, Rp, Lp, 1);
  drawFace(def.tiles.side, Lp, Cp, L2, 0.76);
  drawFace(def.tiles.side, Cp, Rp, C2, 0.52);
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = Math.max(1, S * 0.014);
  ctx.beginPath(); ctx.moveTo(Tp[0], Tp[1]); ctx.lineTo(Rp[0], Rp[1]); ctx.lineTo(R2[0], R2[1]); ctx.lineTo(C2[0], C2[1]); ctx.lineTo(L2[0], L2[1]); ctx.lineTo(Lp[0], Lp[1]); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(Lp[0], Lp[1]); ctx.lineTo(Cp[0], Cp[1]); ctx.lineTo(Rp[0], Rp[1]); ctx.moveTo(Cp[0], Cp[1]); ctx.lineTo(C2[0], C2[1]); ctx.stroke();
  return cv;
}

const avgCache = new Map();
export function tileAverageLinear(atlas, tile, sampleCtx = null) {
  if (avgCache.has(tile)) return avgCache.get(tile);
  const c = sampleCtx || (() => {
    const tmp = document.createElement('canvas');
    tmp.width = tmp.height = ATLAS_PX;
    const x = tmp.getContext('2d', { willReadFrequently: true });
    x.drawImage(atlas, 0, 0);
    return x;
  })();
  const sx = (tile % ATLAS_TILES) * TILE_PX, sy = Math.floor(tile / ATLAS_TILES) * TILE_PX;
  const data = c.getImageData(sx, sy, TILE_PX, TILE_PX).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 110) continue;
    r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  n = n || 1;
  const lin = (v) => Math.pow((v / 255) / 1, 2.2);
  const col = [lin(r / n) * 1.15, lin(g / n) * 1.15, lin(b / n) * 1.15];
  avgCache.set(tile, col);
  return col;
}

export function blockParticleColor(atlas, blockId) {
  const def = BLOCKS[blockId] || BLOCKS[1];
  return tileAverageLinear(atlas, def.tiles.side);
}
