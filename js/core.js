/* ------------------------------------------------------------------
   Afterglow · Tidelight Reach — core constants, helpers & state
------------------------------------------------------------------- */
'use strict';

const TOTAL_FLOORS = 24;
const SECTOR_SIZE = 8;
const START_SPARKS = 3;
const TETHER_TIME = 1.55;
const TETHER_DANGER = 0.74;
const TETHER_COOLDOWN = 0.95;
const SURGE_DURATION = 2.2;
const PERFECT_TOL_BASE = 8.5;
const MIN_OVERLAP = 14;
const TAU = Math.PI * 2;

const SECTORS = [
  { name: 'Driftglass Shallows', short: 'SHALLOWS' },
  { name: 'Aurora Narrows', short: 'NARROWS' },
  { name: 'The Lantern Crown', short: 'CROWN' },
];

const PALETTES = [
  {
    skyTop: '#040a18',
    skyMid: '#0a1c38',
    skyLow: '#143b56',
    horizon: '#3f6f86',
    aurora1: '#5ff5d0',
    aurora2: '#4fb8ff',
    aurora3: '#8d7bff',
    blockTop: '#8fe9d8',
    blockMid: '#2b8fa8',
    blockBottom: '#124a68',
    trim: '#c8fff4',
    window: '#ffe6a3',
    accent: '#7ff5e0',
    accent2: '#ffd27a',
    glow: '#5fe8d0',
  },
  {
    skyTop: '#07081c',
    skyMid: '#15143d',
    skyLow: '#2a2460',
    horizon: '#5b4b8a',
    aurora1: '#9b7bff',
    aurora2: '#ff7fd0',
    aurora3: '#5fe6ff',
    blockTop: '#c3a2ff',
    blockMid: '#6a4bc4',
    blockBottom: '#2a1f6b',
    trim: '#f0d6ff',
    window: '#ffe2b0',
    accent: '#c39bff',
    accent2: '#ff9bd2',
    glow: '#a98bff',
  },
  {
    skyTop: '#0b0a1c',
    skyMid: '#231a3a',
    skyLow: '#4a2f4a',
    horizon: '#8a5a52',
    aurora1: '#ffd27a',
    aurora2: '#ff8f9c',
    aurora3: '#7fe7d4',
    blockTop: '#ffe2a0',
    blockMid: '#d98a4a',
    blockBottom: '#6e3a3a',
    trim: '#fff4cf',
    window: '#fff3c4',
    accent: '#ffd27a',
    accent2: '#ff9b8a',
    glow: '#ffcf7a',
  },
];

/* Tower blocks keep the palette of the sector they were placed in. */
const SECTOR_PALETTES = PALETTES;

const ISLANDS = [
  { x: 0.1, y: 0.38, s: 0.95, seed: 3, alpha: 0.85 },
  { x: 0.88, y: 0.3, s: 0.72, seed: 7, alpha: 0.75 },
  { x: 0.72, y: 0.56, s: 0.55, seed: 11, alpha: 0.65 },
  { x: 0.25, y: 0.6, s: 0.5, seed: 15, alpha: 0.6 },
  { x: 0.93, y: 0.66, s: 0.62, seed: 19, alpha: 0.7 },
  { x: 0.06, y: 0.74, s: 1.25, seed: 23, alpha: 0.85 },
  { x: 0.95, y: 0.8, s: 1.1, seed: 29, alpha: 0.8 },
];

/* ---------------------------- math helpers ---------------------------- */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOutSine = (t) => -(Math.cos(Math.PI * clamp(t, 0, 1)) - 1) / 2;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seeded(n) {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/* ---------------------------- colour helpers ---------------------------- */
const _colorCache = new Map();

function colorToRgb(color) {
  if (_colorCache.has(color)) return _colorCache.get(color);
  let out = [255, 255, 255];
  if (typeof color === 'string') {
    if (color[0] === '#') {
      let h = color.slice(1);
      if (h.length === 3) h = h.split('').map((c) => c + c).join('');
      out = [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    } else {
      const m = color.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const p = m[1].split(',').map((v) => parseFloat(v));
        out = [p[0] || 0, p[1] || 0, p[2] || 0];
      }
    }
  }
  _colorCache.set(color, out);
  return out;
}

function rgba(color, alpha) {
  const [r, g, b] = colorToRgb(color);
  return `rgba(${r},${g},${b},${alpha})`;
}

function mixColor(a, b, t) {
  const ca = colorToRgb(a);
  const cb = colorToRgb(b);
  return `rgb(${Math.round(lerp(ca[0], cb[0], t))},${Math.round(lerp(ca[1], cb[1], t))},${Math.round(lerp(ca[2], cb[2], t))})`;
}

function mixPalette(a, b, t) {
  const out = {};
  for (const key of Object.keys(a)) {
    out[key] = mixColor(a[key], b[key], t);
  }
  return out;
}

const _paletteCache = new Map();
function getPaletteForFloor(floor) {
  const key = clamp(Math.round(floor), 0, TOTAL_FLOORS);
  if (_paletteCache.has(key)) return _paletteCache.get(key);
  const f = clamp(key / SECTOR_SIZE, 0, 2);
  const i = Math.min(1, Math.floor(f));
  const t = f - i;
  const pal = t === 0 ? PALETTES[i] : t === 1 ? PALETTES[i + 1] : mixPalette(PALETTES[i], PALETTES[i + 1], t);
  _paletteCache.set(key, pal);
  return pal;
}

function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US');
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function roundRectPath(c, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rr);
  c.lineTo(x + w, y + h - rr);
  c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  c.lineTo(x + rr, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rr);
  c.lineTo(x, y + rr);
  c.quadraticCurveTo(x, y, x + rr, y);
  c.closePath();
}

/* ---------------------------- persistence ---------------------------- */
const STORE_KEY = 'afterglow-tidelight-v1';
let store = { best: 0, bestFloor: 0, ascents: 0, wins: 0, muted: false };

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        store = {
          best: Number.isFinite(parsed.best) ? Math.max(0, parsed.best) : 0,
          bestFloor: Number.isFinite(parsed.bestFloor) ? clamp(parsed.bestFloor, 0, TOTAL_FLOORS) : 0,
          ascents: Number.isFinite(parsed.ascents) ? Math.max(0, parsed.ascents) : 0,
          wins: Number.isFinite(parsed.wins) ? Math.max(0, parsed.wins) : 0,
          muted: Boolean(parsed.muted),
        };
      }
    }
  } catch {
    /* storage can be unavailable in private mode — the game still works */
  }
}

function saveStore(patch) {
  store = { ...store, ...patch };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* ignore */
  }
}

/* ---------------------------- layout ---------------------------- */
const layout = {
  W: 0,
  H: 0,
  dpr: 1,
  cx: 0,
  baseY: 0,
  floorH: 24,
  initialWidth: 240,
  trackHalf: 280,
  speedScale: 1,
  topMargin: 180,
  homeShowcase: null,
  reducedMotion: false,
};

function computeLayout(W, H, dpr) {
  // Keep the whole 24-floor spire above the bottom HUD panel, even on short
  // landscape phones, by reserving the lower quarter of the viewport.
  const baseY = H - clamp(H * 0.25, 100, 230);
  const topMargin = clamp(H * 0.185, 120, 176);
  const floorH = clamp((baseY - topMargin) / TOTAL_FLOORS, 7, 25);
  const initialWidth = clamp(W * 0.23, 150, 260);
  const trackHalf = Math.min(W * 0.28, 300);
  const speedScale = clamp(W / 900, 0.72, 1.1);
  return { W, H, dpr, cx: W / 2, baseY, floorH, initialWidth, trackHalf, speedScale, topMargin };
}

function buildHomeShowcase(W, H) {
  const small = W < 700;
  const floors = small ? 7 : 9;
  const floorH = clamp(H * (small ? 0.019 : 0.022), 12, 22);
  const width = clamp(W * (small ? 0.2 : 0.105), 76, 150);
  const x = small ? W * 0.8 : W * 0.76;
  const baseY = H * (small ? 0.9 : 0.88);
  const widths = [1, 1, 0.95, 0.95, 0.88, 0.88, 0.82, 0.82, 0.76];
  const offsets = [0, 0, 0.01, -0.01, 0.015, 0.015, -0.01, 0.01, 0];
  const perSector = Math.ceil(floors / 3);
  const blocks = [];
  for (let i = 0; i < floors; i++) {
    blocks.push({
      x: offsets[i] * width,
      w: widths[i] * width,
      sector: Math.min(2, Math.floor(i / perSector)),
      perfect: i === 0 || i === 3 || i === 6,
      trimSide: 0,
    });
  }
  return { x, baseY, floorH, width, blocks };
}

/* ---------------------------- game state ---------------------------- */
const G = {
  screen: 'home',
  phase: 'idle',
  paused: false,
  floor: 0,
  blocks: [],
  top: { x: 0, w: 240 },
  moving: null,
  falling: null,
  sparks: START_SPARKS,
  score: 0,
  combo: 0,
  maxCombo: 0,
  perfects: 0,
  misses: 0,
  elapsed: 0,
  time: 0,
  swayPhase: 0,
  swayAmp: 0,
  tether: { active: false, charge: 0, cooldown: 0, locked: false, overloadFlash: 0 },
  surge: { active: false, time: 0 },
  resolveTimer: 0,
  pendingResult: null,
  winTimer: 0,
  loseTimer: 0,
  resultShown: false,
  palette: getPaletteForFloor(9),
  inputHeld: false,
  particles: [],
  ambient: [],
  announcementTimer: 0,
  moteMood: 'idle',
  moteMoodTime: 0,
  moteMessage: '',
  lastTime: 0,
  flash: 0,
  shake: 0,
  reducedMotion: false,
};

/* ---------------------------- shared geometry helpers ---------------------------- */
function getSwayOffset() {
  return G.swayAmp * Math.sin(G.swayPhase);
}

function blockSwayOffset(level, floorCount) {
  if (floorCount <= 0) return 0;
  const factor = Math.pow((level + 1) / floorCount, 1.25);
  return G.swayAmp * factor * Math.sin(G.swayPhase);
}

function topWorldX() {
  return layout.cx + G.top.x + getSwayOffset();
}

function topSurfaceY() {
  if (G.floor === 0) return layout.baseY - 0.14 * layout.floorH;
  return layout.baseY - (G.floor - 0.14) * layout.floorH;
}

function movingY() {
  return layout.baseY - (G.floor + 0.5) * layout.floorH;
}

function currentSectorIndex() {
  return Math.min(2, Math.floor(G.floor / SECTOR_SIZE));
}

function perfectTolerance() {
  return Math.max(5.5, PERFECT_TOL_BASE - G.floor * 0.08);
}
