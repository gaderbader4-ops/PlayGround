/* ==========================================================================
   VICE 6 — Main runtime: world simulation, missions, police, HUD, input
   ========================================================================== */
import {
  CFG, R, C, DISTRICTS, districtAt, POI, createWorld,
  drawGround, drawStructures, drawOverhead, drawLights,
} from './world.js';
import { AudioEngine, STATIONS } from './audio.js';
import {
  WEAPONS, WEAPON_ORDER, defaultWeapons, CAR_MODELS, TRAFFIC_MODELS, PARKED_MODELS,
  TRAFFIC_COLORS, COLLECTIBLES, MISSIONS, SHOP_INFO,
  clamp, lerp, lerpAngle, angleDiff, dist, fmtClock, dayPhase, nightAmount, fmtDist, fmtTime,
} from './content.js';
import {
  drawVehicle, drawPerson, drawCollectible, drawObjectiveMarker, drawStartMarker, drawWaypointMarker,
  drawEnemyRing, drawCheckpoint, drawParticles, drawBullets, drawFloatingTexts, drawMinimap, drawBigMap, bigMapPoint,
} from './draw.js';

const $ = (id) => document.getElementById(id);
const TAU = Math.PI * 2;
const world = createWorld();
const audio = new AudioEngine();

const SETTINGS_KEY = 'vice6_settings_v2';
const SAVE_KEY = 'vice6_save_v2';
const SHORE_X = 4820;

/* ------------------------------- state ---------------------------------- */
const state = {
  mode: 'menu', time: 0, menuT: 0, hour: 19.333, night: 0.67,
  cash: 350, health: 100, armor: 0, maxHealth: 100,
  wanted: 0, evadeTimer: 0, evadeDelay: 8, evading: false, copSpawnT: 0, bustTimer: 0,
  missionIndex: 0, mission: null, waypoint: null, found: new Set(),
  weapons: defaultWeapons(), weapon: 'pistol', reloadTimer: 0, reloadTotal: 0, fireCooldown: 0,
  radioIdx: 0, districtId: '', bannerT: 0,
  stats: { kills: 0, arrests: 0, wasted: 0, peds: 0, races: 0, spent: 0, earned: 0, playTime: 0, copKills: 0 },
  cops: [], enemies: [], bullets: [], particles: [], texts: [], skids: [], pickups: [],
  gameOver: false, hintT: 0, promptKey: '', interactKey: '',
};
const player = {
  x: 1130, y: 3215, angle: -Math.PI / 2, speed: 0, walk: 0, moving: false, car: null,
  shirt: '#f2f5ff', pants: '#222b47', skin: '#c98d5a', hair: '#1a1420', hat: null,
};
const cam = { x: 1130, y: 3215, zoom: 0.8, shake: 0 };
const vehicles = [];
const peds = [];
const wrecks = [];
const settings = { sfx: true, music: true, haptics: true, quality: 'high' };
const input = {
  keys: new Set(), joy: { active: false, id: null, x: 0, y: 0, cx: 0, cy: 0, max: 40 },
  touchFire: false, touchSprint: false, mouseFire: false, sprintKey: false, handKey: false,
};
const openSet = new Set();
const modalHooks = new Map();
const view = { w: 1280, h: 720, dpr: 1 };
const gameCanvas = $('game'), gameCtx = gameCanvas.getContext('2d');
const menuCanvas = $('menuCanvas'), menuCtx = menuCanvas.getContext('2d', { alpha: false });
const minimapCanvas = $('minimap'), minimapCtx = minimapCanvas.getContext('2d');
const bigMapCanvas = $('bigMap');
let nextVid = 1, nextPedId = 1, nextEnemyId = 1, nextPickupId = 1;
let currentShop = null;
let joyRect = null;

/* --------------------------- obstacle grid ------------------------------ */
const CELL = 300;
const obsGrid = new Map();
for (const o of world.obstacles) {
  const x0 = Math.floor(o.x / CELL), x1 = Math.floor((o.x + o.w) / CELL);
  const y0 = Math.floor(o.y / CELL), y1 = Math.floor((o.y + o.h) / CELL);
  for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) {
    const k = gx + ',' + gy;
    let arr = obsGrid.get(k);
    if (!arr) { arr = []; obsGrid.set(k, arr); }
    arr.push(o);
  }
}
let obsStamp = 0;
function obstaclesNear(x, y, r) {
  obsStamp++;
  const out = [];
  const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
  const y0 = Math.floor((y - r) / CELL), y1 = Math.floor((y + r) / CELL);
  for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) {
    const arr = obsGrid.get(gx + ',' + gy);
    if (!arr) continue;
    for (const o of arr) {
      if (o._stamp === obsStamp) continue;
      o._stamp = obsStamp; out.push(o);
    }
  }
  return out;
}
const SOLID_KINDS = new Set(['building', 'container', 'crate', 'fountain', 'hut']);
function solidObstacleAt(x, y) {
  const arr = obsGrid.get(Math.floor(x / CELL) + ',' + Math.floor(y / CELL));
  if (!arr) return null;
  for (const o of arr) {
    if (SOLID_KINDS.has(o.kind) && x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h) return o;
  }
  return null;
}
function hasLOS(x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(len / 28));
  for (let i = 1; i < steps; i++) {
    const k = i / steps;
    if (solidObstacleAt(x1 + dx * k, y1 + dy * k)) return false;
  }
  return true;
}

/* --------------------------- generic helpers ---------------------------- */
function toast(text, sub = '', kind = 'info', icon = '') {
  const stack = $('toastStack');
  if (stack.childElementCount >= 4) stack.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = 'toast ' + kind;
  const iconId = icon || (kind === 'good' ? 'i-check' : kind === 'bad' ? 'i-star' : kind === 'warn' ? 'i-flag' : 'i-map');
  el.innerHTML = `<svg><use href="#${iconId}"/></svg><div>${text}${sub ? `<small>${sub}</small>` : ''}</div>`;
  stack.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2700);
}
function haptic(ms) {
  if (!settings.haptics) return;
  if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) { /* noop */ } }
}
function setText(el, v) { if (el && el._t !== v) { el._t = v; el.textContent = v; } }
function setWidth(el, pct) { if (el) { const v = Math.max(0, Math.min(100, pct)).toFixed(1) + '%'; if (el._w !== v) { el._w = v; el.style.width = v; } } }
function flashDamage() {
  const fx = $('fxDamage'); fx.classList.add('show');
  clearTimeout(flashDamage._t); flashDamage._t = setTimeout(() => fx.classList.remove('show'), 110);
}
function flashScreen() {
  const fx = $('fxFlash'); fx.classList.remove('fire'); void fx.offsetWidth; fx.classList.add('fire');
}
function worldText(text, x, y, color = '#fff', size = 17) {
  if (state.texts.length > 24) state.texts.shift();
  state.texts.push({ text, x, y, color, size, life: 1.1, max: 1.1, vy: -34 });
}
function addParticles(type, x, y, count, opts = {}) {
  const low = settings.quality === 'low';
  const n = low ? Math.max(1, Math.ceil(count * 0.55)) : count;
  const cap = low ? 220 : 420;
  for (let i = 0; i < n; i++) {
    if (state.particles.length >= cap) state.particles.shift();
    const a = opts.angle != null ? opts.angle + (Math.random() - 0.5) * (opts.spread ?? TAU) : Math.random() * TAU;
    const sp = (opts.speed ?? 100) * (0.35 + Math.random() * 0.85);
    const life = (opts.life ?? 0.5) * (0.6 + Math.random() * 0.6);
    state.particles.push({
      type, x: x + (Math.random() - 0.5) * (opts.jitter ?? 0), y: y + (Math.random() - 0.5) * (opts.jitter ?? 0),
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, max: life,
      size: (opts.size ?? 3) * (0.6 + Math.random() * 0.7), color: opts.colors ? opts.colors[Math.floor(Math.random() * opts.colors.length)] : opts.color,
      rot: Math.random() * TAU, grav: opts.grav ?? 0, drag: opts.drag ?? 1.5,
    });
  }
}
function sparkBurst(x, y, colors, n = 6, speed = 180) {
  addParticles('spark', x, y, n, { colors, speed, life: 0.28, size: 2 });
}
function explosionFx(x, y, big = true) {
  addParticles('ring', x, y, 1, { color: '#ffb347', size: big ? 90 : 50, life: 0.5, speed: 0 });
  addParticles('flame', x, y, big ? 18 : 8, { colors: ['#ffd166', '#ff8a3d', '#ff4d6d'], speed: big ? 260 : 160, life: 0.45, size: 3.2 });
  addParticles('smoke', x, y, big ? 16 : 6, { colors: ['#3a3d4d', '#55586b', '#22242f'], speed: big ? 120 : 70, life: 1.5, size: 12 });
  addParticles('debris', x, y, big ? 14 : 5, { colors: ['#2a2d3c', '#4b5063', '#ff7b54'], speed: big ? 260 : 140, life: 0.9, size: 4 });
}
function pickable(x, y) {
  if (x < 40 || y < 40 || x > 5240 || y > CFG.WORLD_H - 40) return false;
  for (const o of obstaclesNear(x, y, 16)) {
    const cx = clamp(x, o.x, o.x + o.w), cy = clamp(y, o.y, o.y + o.h);
    if ((x - cx) ** 2 + (y - cy) ** 2 < 16 * 16) return false;
  }
  return true;
}

/* --------------------------- storage helpers ---------------------------- */
function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (s && typeof s === 'object') {
      settings.sfx = s.sfx !== false; settings.music = s.music !== false;
      settings.haptics = s.haptics !== false; settings.quality = s.quality === 'low' ? 'low' : 'high';
    }
  } catch (e) { /* ignore */ }
}
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ }
}
function readSave() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (s && s.v === 2) return s;
  } catch (e) { /* ignore */ }
  return null;
}
function makeSaveData() {
  return {
    v: 2, cash: state.cash, health: state.health, armor: state.armor,
    weapons: JSON.parse(JSON.stringify(state.weapons)), weapon: state.weapon,
    missionIndex: state.missionIndex, found: [...state.found], stats: { ...state.stats },
    player: { x: player.x, y: player.y, angle: player.angle },
    hour: state.hour, radio: state.radioIdx, savedAt: Date.now(),
  };
}
function saveGame(silent) {
  if (state.mode !== 'playing') return false;
  if (state.mission) {
    if (!silent) toast('لا يمكن الحفظ أثناء المهمة', 'أكمل المهمة أو افشل فيها أولاً', 'warn');
    return false;
  }
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(makeSaveData()));
    updateContinueButton();
    if (!silent) { toast('تم حفظ اللعبة', 'يمكنك المتابعة من حيث توقفت', 'good', 'i-check'); audio.sfx('pickup'); }
    return true;
  } catch (e) {
    if (!silent) toast('تعذّر الحفظ', 'المساحة غير متاحة على هذا الجهاز', 'bad');
    return false;
  }
}
function updateContinueButton() {
  const s = readSave(); const btn = $('btnContinue'), meta = $('continueMeta');
  if (!s) { btn.classList.add('hidden'); return; }
  btn.classList.remove('hidden');
  const done = Math.min(MISSIONS.length, s.missionIndex || 0);
  const label = done >= MISSIONS.length ? 'القصة مكتملة' : `المهمة ${done + 1} من ${MISSIONS.length}`;
  setText(meta, `${label} · $${s.cash}`);
}

/* ==========================================================================
   ENTITY CREATION
   ========================================================================== */
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
function laneOff(dir) {
  if (dir[0] === 1) return [0, 20];
  if (dir[0] === -1) return [0, -20];
  if (dir[1] === 1) return [-20, 0];
  return [20, 0];
}
function lanePoint(i, j, dir) { const o = laneOff(dir); return { x: R(i) + o[0], y: R(j) + o[1] }; }
function nearestNode(x, y) { return [clamp(Math.round((x - 300) / 600), 0, 7), clamp(Math.round((y - 300) / 600), 0, 7)]; }
function pickTrafficDir(i, j, prevDir) {
  const opts = [];
  for (const d of DIRS) {
    const ni = i + d[0], nj = j + d[1];
    if (ni < 0 || ni > 7 || nj < 0 || nj > 7) continue;
    if (prevDir && d[0] === -prevDir[0] && d[1] === -prevDir[1]) continue;
    opts.push(d);
  }
  if (!opts.length) return [-prevDir[0], -prevDir[1]];
  if (prevDir && Math.random() < 0.45) {
    const st = opts.find((d) => d[0] === prevDir[0] && d[1] === prevDir[1]);
    if (st) return st;
  }
  return opts[Math.floor(Math.random() * opts.length)];
}

function makeVehicle(modelId, x, y, angle, opts = {}) {
  const spec = CAR_MODELS[modelId];
  const v = {
    id: nextVid++, spec, model: modelId, x, y, angle, speed: 0,
    color: opts.color || spec.color, accent: opts.accent || spec.accent, glow: spec.glow,
    hp: spec.hp, maxHp: spec.hp, kind: opts.kind || 'parked', tag: opts.tag || '',
    traffic: !!opts.traffic, brake: false, destroyed: false, crashCd: 0, temp: !!opts.temp,
    stun: 0, nodeI: opts.nodeI ?? 2, nodeJ: opts.nodeJ ?? 2, gi: opts.gi ?? null, gj: opts.gj ?? null, dir: opts.dir || [1, 0],
    cruise: opts.cruise || 0, stuckT: 0, reverseT: 0, fireT: 1.5,
    siren: !!opts.siren, smokeT: 0, ramCd: 0, age: 0, lastHitByPlayer: -99, leaving: false, leavingT: 0, wreckT: 0,
    tx: null, ty: null, throttle: 0, hitFlash: 0,
  };
  if (v.traffic) { v.cruise = opts.cruise || 95 + Math.random() * 50; v.speed = v.cruise; v.kind = 'traffic'; }
  return v;
}

function spawnTraffic(initial = false) {
  let pick = null;
  for (let k = 0; k < 24; k++) {
    const ci = 1 + Math.floor(Math.random() * 6), cj = 1 + Math.floor(Math.random() * 6);
    const d0 = DIRS[Math.floor(Math.random() * 4)];
    const ni = ci + d0[0], nj = cj + d0[1];
    if (ni < 0 || ni > 7 || nj < 0 || nj > 7) continue;
    const p = lanePoint(ci, cj, d0);
    const dd = Math.hypot(p.x - player.x, p.y - player.y);
    if (dd > 660 && dd < 1500) { pick = { ci, cj, d0, ni, nj, p }; break; }
    if (!pick) pick = { ci, cj, d0, ni, nj, p };
  }
  if (!pick) return null;
  const modelId = TRAFFIC_MODELS[Math.floor(Math.random() * TRAFFIC_MODELS.length)];
  const col = modelId === 'taxi' ? CAR_MODELS.taxi.color : TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];
  const v = makeVehicle(modelId, pick.p.x, pick.p.y, Math.atan2(pick.d0[1], pick.d0[0]), {
    traffic: true, color: col, dir: pick.d0, nodeI: pick.ni, nodeJ: pick.nj, gi: pick.ci, gj: pick.cj,
  });
  v.tx = null; v.ty = null;
  vehicles.push(v);
  return v;
}

const PED_SHIRTS = ['#e06a8a', '#5fa8e8', '#f2c14e', '#7d6bea', '#4fc3a1', '#e08a4f', '#e8e2f0', '#ff8f70', '#58c7d8'];
const PED_PANTS = ['#1f2740', '#2c3145', '#3a2f4a', '#243a52', '#4a3a2e'];
const PED_SKINS = ['#c98d5a', '#e0aa7c', '#9c6b43', '#f0c9a0', '#7a5136'];
const PED_HAIRS = ['#1a1420', '#2c1c14', '#4a2f1e', '#d9b36c', '#111118'];
const PED_OFF = 224;
function pedPerimeterPos(cx, cy, t) {
  const side = ((t % 4) + 4) % 4, s = Math.floor(side), f = side - s;
  const o = PED_OFF, d = o * 2;
  if (s === 0) return { x: cx - o + f * d, y: cy - o, a: 0 };
  if (s === 1) return { x: cx + o, y: cy - o + f * d, a: Math.PI / 2 };
  if (s === 2) return { x: cx + o - f * d, y: cy + o, a: Math.PI };
  return { x: cx - o, y: cy + o - f * d, a: -Math.PI / 2 };
}
function spawnPed(reuse = null) {
  const pc = clamp(Math.floor((player.x - 300) / 600), 0, 6), pr = clamp(Math.floor((player.y - 300) / 600), 0, 6);
  const c = clamp(pc + Math.floor(Math.random() * 5) - 2, 0, 6);
  const r = clamp(pr + Math.floor(Math.random() * 5) - 2, 0, 6);
  const block = world.blocks[r * 7 + c];
  const p = reuse || {};
  p.id = p.id || nextPedId++;
  p.blockIdx = r * 7 + c; p.t = Math.random() * 4; p.dir = Math.random() < 0.5 ? 1 : -1;
  p.speed = 26 + Math.random() * 30;
  p.shirt = PED_SHIRTS[Math.floor(Math.random() * PED_SHIRTS.length)];
  p.pants = PED_PANTS[Math.floor(Math.random() * PED_PANTS.length)];
  p.skin = PED_SKINS[Math.floor(Math.random() * PED_SKINS.length)];
  p.hair = PED_HAIRS[Math.floor(Math.random() * PED_HAIRS.length)];
  p.hat = Math.random() < 0.22 ? PED_SHIRTS[Math.floor(Math.random() * PED_SHIRTS.length)] : null;
  p.alive = true; p.dead = false; p.deadT = 0; p.fear = 0; p.walk = Math.random() * 6; p.moving = true;
  const pos = pedPerimeterPos(block.cx, block.cy, p.t);
  p.x = pos.x; p.y = pos.y; p.angle = pos.a;
  if (!reuse) peds.push(p);
  return p;
}

function spawnCop() {
  let pick = null;
  for (let k = 0; k < 28; k++) {
    const ci = 1 + Math.floor(Math.random() * 6), cj = 1 + Math.floor(Math.random() * 6);
    const d0 = DIRS[Math.floor(Math.random() * 4)];
    const ni = ci + d0[0], nj = cj + d0[1];
    if (ni < 0 || ni > 7 || nj < 0 || nj > 7) continue;
    const p = lanePoint(ci, cj, d0);
    const dd = Math.hypot(p.x - player.x, p.y - player.y);
    if (dd > 480 && dd < 1050 && (!pick || Math.random() < 0.4)) pick = { ci, cj, d0, ni, nj, p, dd };
  }
  if (!pick) return null;
  const cop = makeVehicle('police', pick.p.x, pick.p.y, Math.atan2(pick.d0[1], pick.d0[0]), { kind: 'cop', siren: true });
  cop.gi = pick.ni; cop.gj = pick.nj; cop.dir = pick.d0; cop.speed = 130;
  cop.maxHp = 190 + state.wanted * 16; cop.hp = cop.maxHp; cop.fireT = 0.9 + Math.random() * 1.1;
  cop.ramCd = 0; cop.stuckT = 0; cop.reverseT = 0;
  state.cops.push(cop);
  return cop;
}

/* ==========================================================================
   RUNTIME — extra fields, helpers & world lifecycle
   ========================================================================== */
Object.assign(state, {
  autoSaveT: 0, trafficCd: 0, exitWarnT: 0, shootHeatCd: 0, copKills: 0,
  audioT: 0, context: null, lastPromptKey: '', raceElT: 0, welcomeT: 0,
});
input.fireKey = false;
input.mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, down: false, ang: 0 };

const SPECIAL_VEHICLES = [
  { tag: 'm1', model: 'runner', x: 1130, y: 3168, angle: Math.PI / 2 },
  { tag: 'm2', model: 'van', x: 1800, y: 2538, angle: Math.PI / 2 },
  { tag: 'm4', model: 'viper', x: 3545, y: 3168, angle: 0 },
];
const TRAFFIC_TARGET = () => (settings.quality === 'low' ? 8 : 15);
const PED_TARGET = () => (settings.quality === 'low' ? 14 : 26);
const isTouchDevice = () => window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

function segDist2(x1, y1, x2, y2, cx, cy) {
  const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
  let t = l2 > 0.0001 ? ((cx - x1) * dx + (cy - y1) * dy) / l2 : 0;
  t = clamp(t, 0, 1);
  const px = x1 + dx * t, py = y1 + dy * t;
  return (cx - px) ** 2 + (cy - py) ** 2;
}
function circleRectHit(cx, cy, r, o) {
  const nx = clamp(cx, o.x, o.x + o.w), ny = clamp(cy, o.y, o.y + o.h);
  const dx = cx - nx, dy = cy - ny;
  return dx * dx + dy * dy < r * r - 0.01;
}
function circleBlocked(x, y, r) {
  for (const o of obstaclesNear(x, y, r + 6)) if (circleRectHit(x, y, r, o)) return true;
  return false;
}
function vehicleInBounds(x, y) {
  if (x < 56 || y < 56 || y > CFG.WORLD_H - 56) return false;
  if (x <= 4890) return true;
  return Math.abs(y - CFG.PIER_Y) <= 26 && x <= 5232;
}
function footInBounds(x, y) {
  if (y < 46 || y > CFG.WORLD_H - 46 || x < 46) return false;
  if (x <= 4888) return true;
  return Math.abs(y - CFG.PIER_Y) <= CFG.PIER_HALF - 10 && x <= 5252;
}
function tryMoveCircle(ent, nx, ny, r, boundsFn) {
  let x = ent.x, y = ent.y, hit = false;
  if (boundsFn(nx, y) && !circleBlocked(nx, y, r)) x = nx; else hit = true;
  if (boundsFn(x, ny) && !circleBlocked(x, ny, r)) y = ny; else hit = true;
  return { x, y, hit, moved: x !== ent.x || y !== ent.y };
}
function vehicleRadius(v) { return Math.max(15, v.spec.w * 0.52); }
function findVehicleByTag(tag) {
  for (const v of vehicles) if (v.tag === tag && !v.destroyed) return v;
  return null;
}
function removeVehiclesByTag(tag) {
  for (let i = vehicles.length - 1; i >= 0; i--) {
    const v = vehicles[i];
    if (v.tag !== tag) continue;
    if (player.car === v) { player.car = null; document.body.classList.remove('driving'); }
    vehicles.splice(i, 1);
  }
}
function ensureSpecialVehicles() {
  for (const spec of SPECIAL_VEHICLES) {
    let found = null;
    for (let i = vehicles.length - 1; i >= 0; i--) {
      const v = vehicles[i];
      if (v.tag !== spec.tag) continue;
      if (v.destroyed) { if (player.car === v) player.car = null; vehicles.splice(i, 1); continue; }
      found = v;
    }
    if (found) continue;
    let x = spec.x, y = spec.y;
    if (!vehicleInBounds(x, y)) { x = clamp(x, 80, 4840); y = clamp(y, 80, CFG.WORLD_H - 80); }
    vehicles.push(makeVehicle(spec.model, x, y, spec.angle, { tag: spec.tag, kind: 'parked' }));
  }
}
function spawnParkedCars() {
  for (const lot of world.parkingLots) {
    const slots = lot.slots.slice();
    for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
    const want = 2 + (Math.random() < 0.5 ? 1 : 0);
    let placed = 0;
    for (const s of slots) {
      if (placed >= want) break;
      if (vehicles.some((v) => Math.hypot(v.x - s.x, v.y - s.y) < 108)) continue;
      const model = PARKED_MODELS[Math.floor(Math.random() * PARKED_MODELS.length)];
      const color = model === 'taxi' ? CAR_MODELS.taxi.color : TRAFFIC_COLORS[Math.floor(Math.random() * TRAFFIC_COLORS.length)];
      vehicles.push(makeVehicle(model, s.x, s.y, s.angle, { color, kind: 'parked' }));
      placed++;
    }
  }
}

/* --------------------------- save / load -------------------------------- */
function applySaveToState(s) {
  state.cash = Math.max(0, Number(s.cash) || 0);
  state.health = clamp(Number(s.health) || 100, 1, 100);
  state.armor = clamp(Number(s.armor) || 0, 0, 100);
  state.weapons = defaultWeapons();
  if (s.weapons && typeof s.weapons === 'object') {
    for (const id of WEAPON_ORDER) {
      const sw = s.weapons[id];
      if (!sw) continue;
      state.weapons[id].owned = !!sw.owned;
      state.weapons[id].mag = clamp(Math.floor(Number(sw.mag) || 0), 0, WEAPONS[id].magSize);
      state.weapons[id].reserve = Math.max(0, Math.floor(Number(sw.reserve) || 0));
    }
    state.weapons.pistol.owned = true;
  }
  state.weapon = WEAPON_ORDER.includes(s.weapon) && state.weapons[s.weapon].owned ? s.weapon : 'pistol';
  state.missionIndex = clamp(Math.floor(Number(s.missionIndex) || 0), 0, MISSIONS.length);
  state.found = new Set(Array.isArray(s.found) ? s.found.filter((id) => COLLECTIBLES.some((c) => c.id === id)) : []);
  state.stats = Object.assign({ kills: 0, arrests: 0, wasted: 0, peds: 0, races: 0, spent: 0, earned: 0, playTime: 0, copKills: 0 }, s.stats || {});
  if (s.player && Number.isFinite(s.player.x) && Number.isFinite(s.player.y)) {
    let px = clamp(s.player.x, 60, 5240), py = clamp(s.player.y, 60, CFG.WORLD_H - 60);
    if (!footInBounds(px, py) || circleBlocked(px, py, 12)) { px = 1130; py = 3215; }
    player.x = px; player.y = py; player.angle = Number.isFinite(s.player.angle) ? s.player.angle : -Math.PI / 2;
  }
  if (Number.isFinite(s.hour)) state.hour = ((Number(s.hour) % 24) + 24) % 24;
  if (Number.isInteger(s.radio)) state.radioIdx = ((s.radio % STATIONS.length) + STATIONS.length) % STATIONS.length;
  state.night = nightAmount(state.hour);
}

function cleanupAllEntities() {
  state.cops.length = 0; state.enemies.length = 0; state.bullets.length = 0;
  state.particles.length = 0; state.texts.length = 0; state.skids.length = 0; state.pickups.length = 0;
  vehicles.length = 0; peds.length = 0; wrecks.length = 0;
  nextVid = 1; nextPedId = 1; nextEnemyId = 1; nextPickupId = 1;
  obsStamp = 0;
}

function spawnMissionEnemies(spawnAt, missionIndex) {
  state.enemies.length = 0;
  const offsets = spawnAt.offsets || [];
  const baseHp = missionIndex >= 4 ? 96 : 78;
  offsets.forEach(([dx, dy], i) => {
    let x = spawnAt.x + dx, y = spawnAt.y + dy;
    if (!pickable(x, y)) {
      let ok = false;
      for (let k = 0; k < 24 && !ok; k++) {
        const a = Math.random() * TAU, r = 40 + Math.random() * 100;
        const nx = spawnAt.x + Math.cos(a) * r, ny = spawnAt.y + Math.sin(a) * r;
        if (pickable(nx, ny)) { x = nx; y = ny; ok = true; }
      }
      if (!ok) { x = spawnAt.x; y = spawnAt.y; }
    }
    state.enemies.push({
      id: nextEnemyId++, x, y, angle: Math.atan2(player.y - y, player.x - x),
      hp: baseHp, maxHp: baseHp, dead: false, alive: true, deadT: 0, hitFlash: 0,
      shirt: '#3a2465', pants: '#1a1528', skin: PED_SKINS[i % PED_SKINS.length], hair: '#141018',
      hat: i % 3 === 0 ? '#ff2e88' : null, walk: Math.random() * 6, moving: true,
      fireT: 0.9 + Math.random() * 1.1, strafe: i % 2 ? 1 : -1, strafeT: 1 + Math.random() * 2,
      baseX: spawnAt.x, baseY: spawnAt.y, speed: 74 + Math.random() * 22,
    });
  });
}

/* ==========================================================================
   PLAYER, VEHICLES, WEAPONS & EFFECTS
   ========================================================================== */
function updateTimers(dt) {
  state.fireCooldown = Math.max(0, state.fireCooldown - dt);
  if (state.reloadTimer > 0) {
    state.reloadTimer -= dt;
    if (state.reloadTimer <= 0) { state.reloadTimer = 0; finishReload(); }
  }
  state.exitWarnT = Math.max(0, state.exitWarnT - dt);
  state.shootHeatCd = Math.max(0, state.shootHeatCd - dt);
  state.welcomeT = Math.max(0, state.welcomeT - dt);
}
function useMouseAim() {
  const m = input.mouse;
  return m.active && !document.body.classList.contains('touch');
}
function updateMouseAim() {
  const m = input.mouse;
  if (!m.active) return;
  const wx = cam.x + (m.sx - view.w / 2) / cam.zoom;
  const wy = cam.y + (m.sy - view.h / 2) / cam.zoom;
  m.ang = Math.atan2(wy - player.y, wx - player.x);
}
function startReload() {
  if (state.reloadTimer > 0) return;
  const id = state.weapon, w = state.weapons[id], def = WEAPONS[id];
  if (!w.owned || w.mag >= def.magSize || w.reserve <= 0) return;
  state.reloadTotal = def.reload; state.reloadTimer = def.reload;
  audio.sfx('reload', 0.9);
}
function finishReload() {
  const id = state.weapon, w = state.weapons[id], def = WEAPONS[id];
  if (!w.owned) return;
  const need = def.magSize - w.mag, take = Math.min(need, w.reserve);
  if (take > 0) { w.mag += take; w.reserve -= take; }
}
function cycleWeapon() {
  const owned = WEAPON_ORDER.filter((id) => state.weapons[id].owned);
  if (owned.length <= 1) { toast('لا تملك أسلحة أخرى', 'اشترِ رشاشًا أو شوزنًا من أميونيشن فيس', 'info', 'i-weapon'); audio.sfx('empty'); return; }
  let i = owned.indexOf(state.weapon);
  i = (i + 1) % owned.length;
  state.weapon = owned[i];
  state.reloadTimer = 0; state.fireCooldown = 0.18;
  audio.sfx('reload', 0.7);
  toast('السلاح: ' + WEAPONS[state.weapon].name, `${state.weapons[state.weapon].mag} / ${state.weapons[state.weapon].reserve}`, 'info', 'i-weapon');
}
function findAimTarget(range) {
  let best = null, bestScore = Infinity;
  const mouseAim = useMouseAim();
  const consider = (x, y, type, ref, extra = 0) => {
    const d = Math.hypot(x - player.x, y - player.y);
    if (d > range + extra) return;
    if (d > 26 && !hasLOS(player.x, player.y, x, y)) return;
    let score = d;
    if (mouseAim) {
      const off = Math.abs(angleDiff(Math.atan2(y - player.y, x - player.x), input.mouse.ang));
      if (off > 0.42 && d > 230) return;
      score = d * 0.35 + off * 650;
    }
    if (score < bestScore) { bestScore = score; best = { x, y, type, ref }; }
  };
  for (const e of state.enemies) if (!e.dead) consider(e.x, e.y, 'enemy', e);
  for (const c of state.cops) if (!c.destroyed) consider(c.x, c.y, 'cop', c, 16);
  return best;
}
function tryFire() {
  if (state.gameOver || state.fireCooldown > 0 || state.reloadTimer > 0) return;
  const id = state.weapon, def = WEAPONS[id], w = state.weapons[id];
  if (!w.owned) return;
  if (w.mag <= 0) {
    if (w.reserve > 0) { startReload(); return; }
    state.fireCooldown = 0.3; audio.sfx('empty');
    if (state.welcomeT <= 0) { state.welcomeT = 2.2; toast('الذخيرة فارغة', 'اشترِ ذخيرة من أميونيشن فيس', 'warn', 'i-weapon'); }
    return;
  }
  const inCar = !!player.car;
  w.mag--;
  state.fireCooldown = def.rate;
  const target = findAimTarget(def.range);
  let aim = player.angle;
  if (target) aim = Math.atan2(target.y - player.y, target.x - player.x);
  else if (useMouseAim()) aim = input.mouse.ang;
  else if (inCar) aim = player.car.angle;
  if (!inCar) player.angle = aim;
  const reach = inCar ? player.car.spec.l * 0.36 + 6 : 18;
  const ox = player.x + Math.cos(aim) * reach, oy = player.y + Math.sin(aim) * reach;
  for (let i = 0; i < def.pellets; i++) {
    const a = aim + (Math.random() - 0.5) * def.spread * 2;
    state.bullets.push({
      x: ox, y: oy, px: ox, py: oy, vx: Math.cos(a) * def.bulletSpeed, vy: Math.sin(a) * def.bulletSpeed,
      life: def.range / def.bulletSpeed, dmg: def.dmg, owner: 'player', color: def.tracer,
    });
  }
  addParticles('muzzle', ox, oy, 1, { color: def.tracer, size: inCar ? 10 : 13, life: 0.075, speed: 0, jitter: 4 });
  addParticles('spark', ox, oy, def.pellets > 1 ? 5 : 2, { colors: [def.tracer, '#fff2c2'], angle: aim, spread: 0.6, speed: 240, life: 0.12, size: 1.6 });
  if (!inCar) cam.shake = Math.max(cam.shake, def.kick);
  else cam.shake = Math.max(cam.shake, def.kick * 0.35);
  haptic(def.kick > 3 ? 16 : 6);
  audio.sfx(def.sfx, 0.9);
  onPlayerGunfire(ox, oy);
}
function onPlayerGunfire(x, y) {
  for (const p of peds) {
    if (p.dead) continue;
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < 430) {
      p.fear = Math.max(p.fear, 3.5 + Math.random() * 1.5);
      if (Math.random() < 0.25) p.dir *= -1;
    }
  }
  const ps = POI.police;
  if (state.wanted === 0 && state.shootHeatCd <= 0 && Math.hypot(ps.x - x, ps.y - y) < 520) {
    state.shootHeatCd = 10;
    addWanted(1, 'إطلاق نار قرب مركز الشرطة');
  }
}

/* ------------------------------ bullets --------------------------------- */
function updateBullets(dt) {
  const inCar = !!player.car;
  for (let i = state.bullets.length - 1; i >= 0; i--) {
    const b = state.bullets[i];
    b.px = b.x; b.py = b.y;
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    let dead = b.life <= 0 || b.x < 20 || b.y < 20 || b.x > CFG.WORLD_W - 20 || b.y > CFG.WORLD_H - 20;
    if (!dead && solidObstacleAt(b.x, b.y)) {
      dead = true;
      const o = solidObstacleAt(b.x, b.y);
      const hx = clamp(b.x, o.x, o.x + o.w) - b.vx * 0.004, hy = clamp(b.y, o.y, o.y + o.h) - b.vy * 0.004;
      sparkBurst(hx, hy, [b.color || '#ffe59a', '#ffffff', '#ffcf7a'], 4, 150);
      if (Math.hypot(player.x - b.x, player.y - b.y) < 420) audio.sfx('hitWall', 0.6);
    }
    if (!dead) {
      if (b.owner === 'player') {
        for (const e of state.enemies) {
          if (e.dead) continue;
          if (segDist2(b.px, b.py, b.x, b.y, e.x, e.y) < 16 * 16) {
            damageEnemy(e, b.dmg, b.vx, b.vy); dead = true;
            sparkBurst(b.x, b.y, ['#ff5a7a', '#ffd166'], 5, 170);
            break;
          }
        }
        if (!dead) {
          for (const v of vehicles) {
            if (v.destroyed || v === player.car) continue;
            const r = vehicleRadius(v) + 3;
            if (segDist2(b.px, b.py, b.x, b.y, v.x, v.y) < r * r) {
              damageVehicle(v, b.dmg * (v.kind === 'cop' ? 1 : 0.85), 'player');
              sparkBurst(b.x, b.y, ['#ffe59a', '#ff8a3d', '#ffffff'], 5, 190);
              audio.sfx('hitCar', 0.55);
              dead = true; break;
            }
          }
        }
        if (!dead) {
          for (const p of peds) {
            if (p.dead) continue;
            if (segDist2(b.px, b.py, b.x, b.y, p.x, p.y) < 13 * 13) {
              killPed(p, Math.atan2(b.vy, b.vx), true);
              dead = true; break;
            }
          }
        }
      } else {
        // hostile bullet (cop / enemy)
        if (inCar) {
          const car = player.car, r = vehicleRadius(car) + 5;
          if (segDist2(b.px, b.py, b.x, b.y, car.x, car.y) < r * r) {
            damageVehicle(car, b.dmg, b.owner);
            sparkBurst(b.x, b.y, ['#ffb347', '#ffe59a'], 4, 160);
            audio.sfx('hitCar', 0.5);
            dead = true;
          }
        } else if (segDist2(b.px, b.py, b.x, b.y, player.x, player.y) < 14 * 14) {
          damagePlayer(b.dmg, b.owner, false);
          sparkBurst(b.x, b.y, ['#ff5a7a', '#ffd166'], 4, 150);
          dead = true;
        }
      }
    }
    if (dead) state.bullets.splice(i, 1);
  }
}

/* ---------------------------- particles etc ----------------------------- */
function updateParticles(dt) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.life -= dt;
    if (p.life <= 0) { state.particles.splice(i, 1); continue; }
    const dr = Math.max(0, 1 - (p.drag || 0) * dt);
    p.vx *= dr; p.vy *= dr;
    if (p.grav) p.vy += p.grav * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.rot = (p.rot || 0) + dt * 2.4;
  }
  for (let i = state.texts.length - 1; i >= 0; i--) {
    const f = state.texts[i];
    f.life -= dt; f.y += (f.vy || 0) * dt;
    if (f.life <= 0) state.texts.splice(i, 1);
  }
  for (let i = state.skids.length - 1; i >= 0; i--) {
    state.skids[i].life -= dt;
    if (state.skids[i].life <= 0) state.skids.splice(i, 1);
  }
  for (let i = state.pickups.length - 1; i >= 0; i--) {
    const p = state.pickups[i];
    p.life -= dt; p.bob += dt * 3;
    if (p.life <= 0) { state.pickups.splice(i, 1); continue; }
    if (Math.hypot(player.x - p.x, player.y - p.y) < (player.car ? 38 : 28)) {
      state.cash += p.amount; state.stats.earned += p.amount;
      worldText(`+$${p.amount}`, p.x, p.y - 12, '#4dffb8', 16);
      addParticles('coin', p.x, p.y, 7, { colors: ['#ffd166', '#4dffb8', '#fff'], speed: 130, life: 0.55, size: 3.2, grav: 190, jitter: 8 });
      audio.sfx('cash', 0.85);
      state.pickups.splice(i, 1);
    }
  }
}
function checkCollectibles() {
  for (const c of COLLECTIBLES) {
    if (state.found.has(c.id)) continue;
    if (Math.hypot(player.x - c.x, player.y - c.y) > 36) continue;
    state.found.add(c.id);
    state.cash += 150; state.stats.earned += 150;
    audio.sfx('star', 0.95);
    addParticles('ring', c.x, c.y, 1, { color: '#ffd166', size: 54, life: 0.55, speed: 0 });
    addParticles('coin', c.x, c.y, 10, { colors: ['#ffd166', '#ff5aa5', '#38e8ff', '#fff'], speed: 190, life: 0.7, size: 3.6, grav: 120, jitter: 6 });
    haptic(25);
    if (state.found.size >= COLLECTIBLES.length) {
      state.cash += 5000; state.stats.earned += 5000;
      toast('جمعت كل أقراص النيون!', `${COLLECTIBLES.length}/${COLLECTIBLES.length} · مكافأة $5,000`, 'good', 'i-star');
      audio.sfx('mission', 0.9);
    } else {
      toast(`قرص نيون ${state.found.size}/${COLLECTIBLES.length}`, `${c.name} · +$150`, 'good', 'i-star');
    }
  }
}

/* -------------------------- player on foot ------------------------------ */
function updatePlayerFoot(dt) {
  let mx = 0, my = 0;
  const k = input.keys;
  if (k.has('KeyW') || k.has('ArrowUp')) my -= 1;
  if (k.has('KeyS') || k.has('ArrowDown')) my += 1;
  if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
  if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
  const jx = input.joy.x, jy = input.joy.y;
  if (Math.hypot(jx, jy) > 0.14) { mx += jx; my += jy; }
  const mag = Math.hypot(mx, my);
  if (mag > 1) { mx /= mag; my /= mag; }
  const moving = mag > 0.08;
  const firing = input.fireKey || input.touchFire || input.mouse.down;
  const sprint = (input.sprintKey || input.touchSprint) && moving;
  let speed = sprint ? 206 : 122;
  if (firing) speed *= 0.86;
  if (moving) {
    const tx = player.x + mx * speed * dt, ty = player.y + my * speed * dt;
    const res = tryMoveCircle(player, tx, ty, 12, footInBounds);
    player.x = res.x; player.y = res.y;
    const targetAngle = Math.atan2(my, mx);
    if (!firing) player.angle = lerpAngle(player.angle, targetAngle, clamp(dt * 15, 0, 1));
    player.walk += dt * (speed / 23);
    player.moving = true; player.speed = speed;
  } else {
    player.moving = false; player.speed = 0;
  }
  if (firing) {
    const def = WEAPONS[state.weapon];
    const t = findAimTarget(def.range);
    if (t) player.angle = lerpAngle(player.angle, Math.atan2(t.y - player.y, t.x - player.x), clamp(dt * 20, 0, 1));
    else if (useMouseAim()) player.angle = lerpAngle(player.angle, input.mouse.ang, clamp(dt * 22, 0, 1));
    tryFire();
  }
}

/* --------------------------- entering vehicles -------------------------- */
function nearestEnterableVehicle(range = 78) {
  let best = null, bd = range + 14;
  for (const v of vehicles) {
    if (v.destroyed || v.kind === 'cop' || v === player.car) continue;
    const rr = range + Math.max(0, v.spec.l - 70) * 0.16;
    const d = Math.hypot(v.x - player.x, v.y - player.y);
    if (d < Math.min(rr, bd)) { bd = d; best = v; }
  }
  return best;
}
function bestExitPos(v, radius = 13) {
  const side = v.spec.w / 2 + 24, back = v.spec.l / 2 + 26;
  const cands = [
    { x: v.x + Math.cos(v.angle - Math.PI / 2) * side, y: v.y + Math.sin(v.angle - Math.PI / 2) * side },
    { x: v.x + Math.cos(v.angle + Math.PI / 2) * side, y: v.y + Math.sin(v.angle + Math.PI / 2) * side },
    { x: v.x - Math.cos(v.angle) * back, y: v.y - Math.sin(v.angle) * back },
    { x: v.x + Math.cos(v.angle) * back, y: v.y + Math.sin(v.angle) * back },
  ];
  for (const c of cands) if (footInBounds(c.x, c.y) && !circleBlocked(c.x, c.y, radius)) return c;
  return null;
}
function enterVehicle(v) {
  if (!v || v.destroyed || player.car) return;
  const wasTraffic = v.traffic || v.kind === 'traffic';
  player.car = v;
  v.traffic = false; v.kind = 'player'; v.stun = 0; v.brake = false; v._skL = null; v._skR = null; v.wreckT = 0;
  if (Math.abs(v.speed) > 180) v.speed = Math.sign(v.speed) * 180;
  player.x = v.x; player.y = v.y; player.angle = v.angle; player.moving = false; player.walk = 0; player.speed = 0;
  document.body.classList.add('driving');
  audio.sfx('enter', 0.9); haptic(12);
  if (wasTraffic && state.wanted === 0) {
    const witness = peds.some((p) => !p.dead && Math.hypot(p.x - v.x, p.y - v.y) < 230);
    if (witness) addWanted(1, 'سرقة سيارة علنًا');
  }
  if (!wasTraffic && v.kind !== 'player') {
    // entering parked mission / street car — silent
  }
  if (player.car.spec && v.speed === 0 && wasTraffic === false) audio.sfx('click', 0.5);
  state.context = null; state.lastPromptKey = '';
}
function exitVehicle(force = false) {
  const v = player.car;
  if (!v) return;
  if (!force && Math.abs(v.speed) > 155) {
    if (state.exitWarnT <= 0) { state.exitWarnT = 1.2; toast('خفف السرعة أولًا', 'لا تقفز من سيارة مسرعة', 'warn', 'i-car'); audio.sfx('empty', 0.6); haptic(10); }
    return;
  }
  let pos = bestExitPos(v);
  if (!pos && force) {
    // ejected: just stay near the car even if a tight spot
    pos = { x: clamp(v.x + Math.cos(v.angle - Math.PI / 2) * 30, 50, 4860), y: clamp(v.y + Math.sin(v.angle - Math.PI / 2) * 30, 50, CFG.WORLD_H - 50) };
  }
  if (!pos) return;
  player.x = pos.x; player.y = pos.y; player.angle = v.angle; player.moving = false; player.speed = 0;
  player.car = null;
  v.kind = 'parked'; v.speed = 0; v.brake = false; v.throttle = 0; v._skL = null; v._skR = null;
  document.body.classList.remove('driving');
  audio.setEngine(false); audio.sfx('enter', 0.6);
  state.context = null; state.lastPromptKey = '';
}

/* ------------------------------ driving --------------------------------- */
function updatePlayerCar(dt) {
  const v = player.car;
  if (!v || v.destroyed) { if (player.car) exitVehicle(true); return; }
  let thrust = 0, steer = 0;
  const k = input.keys;
  if (k.has('KeyW') || k.has('ArrowUp')) thrust += 1;
  if (k.has('KeyS') || k.has('ArrowDown')) thrust -= 1;
  if (k.has('KeyD') || k.has('ArrowRight')) steer += 1;
  if (k.has('KeyA') || k.has('ArrowLeft')) steer -= 1;
  const jx = input.joy.x, jy = input.joy.y;
  if (Math.hypot(jx, jy) > 0.12) { thrust += -jy; steer += jx; }
  thrust = clamp(thrust, -1, 1); steer = clamp(steer, -1, 1);
  const spec = v.spec;
  const hand = input.handKey || input.touchSprint;
  v.throttle = thrust;
  const maxF = spec.maxSpeed;
  if (hand) {
    v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), spec.brake * 1.05 * dt);
    if (Math.abs(v.speed) < 8) v.speed = 0;
    v.brake = Math.abs(v.speed) > 4;
  } else if (thrust > 0.05) {
    if (v.speed < -14) { v.speed += spec.brake * dt; v.brake = true; }
    else {
      v.speed += spec.accel * thrust * dt * (v.speed < maxF * 0.55 ? 1 : 0.5);
      v.brake = false;
    }
  } else if (thrust < -0.05) {
    if (v.speed > 16) { v.speed -= spec.brake * dt; v.brake = true; }
    else { v.speed += spec.accel * 0.62 * thrust * dt; v.brake = false; }
  } else {
    v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), 175 * dt);
    if (Math.abs(v.speed) < 4) v.speed = 0;
    v.brake = false;
  }
  v.speed = clamp(v.speed, -maxF * 0.4, maxF);
  const grip = hand ? 0.68 : 1;
  const turnFactor = clamp(Math.abs(v.speed) / 95, 0, 1) * (hand ? 1.28 : 1);
  if (Math.abs(v.speed) > 4 && Math.abs(steer) > 0.02) {
    v.angle += steer * spec.steer * turnFactor * grip * Math.sign(v.speed) * dt;
  }
  if (Math.abs(v.speed) > 0.5) {
    const nx = v.x + Math.cos(v.angle) * v.speed * dt;
    const ny = v.y + Math.sin(v.angle) * v.speed * dt;
    const res = tryMoveCircle(v, nx, ny, vehicleRadius(v), vehicleInBounds);
    if (res.hit) {
      const impact = Math.abs(v.speed);
      if (v.crashCd <= 0 && impact > 65) {
        v.crashCd = 0.35;
        const fx = res.x + Math.cos(v.angle) * spec.l * 0.3, fy = res.y + Math.sin(v.angle) * spec.l * 0.3;
        sparkBurst(fx, fy, ['#ffe59a', '#ffb347', '#ffffff'], Math.min(14, 4 + impact / 55), 220);
        audio.sfx('crash', clamp(impact / 430, 0.25, 0.9));
        cam.shake = Math.max(cam.shake, clamp(impact / 48, 2, 9));
        haptic(clamp(impact / 26, 6, 26));
        if (impact > 150) damageVehicle(v, impact * 0.032, 'crash');
        if (v.destroyed) return;
      }
      v.speed = impact > 115 ? -v.speed * 0.22 : 0;
    }
    v.x = res.x; v.y = res.y;
  }
  v.crashCd = Math.max(0, v.crashCd - dt);
  player.x = v.x; player.y = v.y; player.angle = v.angle;
  player.speed = Math.abs(v.speed); player.walk = 0; player.moving = Math.abs(v.speed) > 8;
  const skidding = (hand || Math.abs(steer) > 0.85) && Math.abs(v.speed) > 150;
  if (skidding) {
    addSkid(v);
    if (Math.random() < dt * 24) {
      addParticles('smoke', v.x - Math.cos(v.angle) * spec.l * 0.34, v.y - Math.sin(v.angle) * spec.l * 0.34, 1, {
        colors: ['#cfd3e6', '#9298b5'], speed: 22, life: 0.7, size: 7,
      });
    }
  } else { v._skL = null; v._skR = null; }
  if (input.fireKey || input.touchFire || input.mouse.down) tryFire();
}
function addSkid(v) {
  if (state.skids.length > 230) state.skids.splice(0, state.skids.length - 230);
  const c = Math.cos(v.angle), s = Math.sin(v.angle);
  const bx = v.x - c * v.spec.l * 0.33, by = v.y - s * v.spec.l * 0.33;
  const ox = -s * v.spec.w * 0.36, oy = c * v.spec.w * 0.36;
  const l = { x: bx + ox, y: by + oy }, r = { x: bx - ox, y: by - oy };
  if (v._skL) {
    const dl = Math.hypot(l.x - v._skL.x, l.y - v._skL.y);
    if (dl > 2 && dl < 90) {
      state.skids.push({ x1: v._skL.x, y1: v._skL.y, x2: l.x, y2: l.y, life: 3.6, max: 3.6 });
      state.skids.push({ x1: v._skR.x, y1: v._skR.y, x2: r.x, y2: r.y, life: 3.6, max: 3.6 });
    }
  }
  v._skL = l; v._skR = r;
}

/* ----------------------------- damage ----------------------------------- */
function damagePlayer(amount, source, ignoreArmor = false) {
  if (state.gameOver || state.mode !== 'playing' || amount <= 0) return;
  let dmg = amount;
  if (!ignoreArmor && state.armor > 0) {
    const absorb = Math.min(state.armor, dmg * 0.65);
    state.armor -= absorb; dmg -= absorb;
  }
  state.health -= dmg;
  flashDamage();
  cam.shake = Math.max(cam.shake, 3 + Math.min(8, dmg * 0.25));
  if (state.time - (damagePlayer._lastSfx || -9) > 0.14) {
    damagePlayer._lastSfx = state.time; audio.sfx('hit', 0.9); haptic(12);
  }
  if (state.health <= 0) { state.health = 0; playerDie('wasted'); }
}
function playerDie(kind) {
  if (state.gameOver) return;
  state.gameOver = true; state.failKind = kind;
  const fee = Math.min(state.cash, kind === 'busted' ? 300 : 200);
  state.goFee = fee;
  state.cash -= fee; if (fee > 0) state.stats.spent += fee;
  if (kind === 'wasted') state.stats.wasted++; else state.stats.arrests++;
  audio.setEngine(false); audio.setSiren(false); audio.sfx(kind === 'busted' ? 'fail' : 'explosion', 0.95);
  haptic(90);
  const card = $('gameOverCard');
  if (card) card.classList.toggle('busted', kind === 'busted');
  setText($('goKicker'), kind === 'busted' ? 'BUSTED' : 'WASTED');
  setText($('goTitle'), kind === 'busted' ? 'ألقت الشرطة القبض عليك' : 'لقد سقطت');
  setText($('goText'), kind === 'busted'
    ? `غرامة ${fee > 0 ? '$' + fee : 'رمزية'} وتخرج من مركز شرطة فينيسيا. أي مهمة جارية ستفشل.`
    : `نقلك المارقون إلى مستشفى سانت لوسي. الفاتورة ${fee > 0 ? '$' + fee : 'على الحساب'}، وأي مهمة جارية ستفشل.`);
  setText($('goBtn'), kind === 'busted' ? 'اخرج بكفالة' : 'استيقظ في المستشفى');
  openModal('gameOver', { protected: true });
}
function respawnPlayer(kind) {
  closeModal('gameOver', true);
  if (state.mission) abortMission('أُلغيت المهمة بعد إعادتك للمستشفى', true);
  state.gameOver = false;
  if (player.car) { player.car = null; document.body.classList.remove('driving'); }
  state.cops.length = 0; state.enemies.length = 0; state.bullets.length = 0;
  state.wanted = 0; state.evadeTimer = 0; state.bustTimer = 0; state.evading = false; state.copSpawnT = 0;
  state.health = state.maxHealth; state.armor = 0; state.reloadTimer = 0; state.fireCooldown = 0;
  const p = kind === 'busted' ? { x: 3000, y: 2604 } : { x: 1800, y: 1988 };
  player.x = p.x; player.y = p.y; player.angle = -Math.PI / 2; player.speed = 0; player.moving = false; player.walk = 0;
  cam.x = p.x; cam.y = p.y; cam.zoom = currentBaseZoom() * 1.04; cam.shake = 0;
  state.lastPromptKey = ''; state.context = null;
  ensureSpecialVehicles();
  audio.setEngine(false); audio.setSiren(false); audio.sfx('heal', 0.8);
  toast(kind === 'busted' ? 'خرجت من مركز الشرطة' : 'استيقظت في المستشفى', state.goFee > 0 ? `غرامة $${state.goFee} · عد للمهمة من جديد` : 'عد للمهمة من جديد', 'info', 'i-heart');
  updateContinueButton();
  hideGameOverFx();
}
function hideGameOverFx() {}
function damageVehicle(v, dmg, source = '') {
  if (!v || v.destroyed || dmg <= 0) return;
  v.hp -= dmg; v.hitFlash = 0.15;
  if (v === player.car) { flashDamage(); cam.shake = Math.max(cam.shake, Math.min(6, dmg * 0.2)); }
  if (v.kind === 'cop' && source === 'player' && state.wanted === 0) addWanted(2, 'إطلاق نار على دورية شرطة');
  if (v.hp <= 0) destroyVehicle(v, source);
}
function destroyVehicle(v, source = '') {
  if (v.destroyed) return;
  const hadPlayer = player.car === v;
  const tagBefore = v.tag, kindBefore = v.kind;
  v.destroyed = true; v.hp = 0; v.speed = 0; v.wreckT = 13; v.smokeT = 0; v.kind = 'wreck';
  explosionFx(v.x, v.y, true);
  audio.sfx('explosion', 0.95); haptic(70);
  const pd = Math.hypot(v.x - player.x, v.y - player.y);
  if (pd < 760) {
    cam.shake = Math.max(cam.shake, 14 * (1 - pd / 900));
    flashScreen();
  }
  if (hadPlayer) {
    const ex = bestExitPos(v);
    player.car = null; document.body.classList.remove('driving'); audio.setEngine(false);
    if (ex) { player.x = ex.x; player.y = ex.y; }
    player.angle = v.angle + Math.PI / 2;
    damagePlayer(46, 'explosion', false);
  }
  if (source === 'player' && kindBefore !== 'cop' && state.wanted === 0) addWanted(1, 'تدمير مركبة');
  for (const o of vehicles) {
    if (o === v || o.destroyed) continue;
    const d = Math.hypot(o.x - v.x, o.y - v.y);
    if (d < 170) damageVehicle(o, 76 * (1 - d / 220), 'explosion');
  }
  for (const e of state.enemies) {
    if (e.dead) continue;
    const d = Math.hypot(e.x - v.x, e.y - v.y);
    if (d < 170) damageEnemy(e, 120 * (1 - d / 220));
  }
  for (const p of peds) {
    if (p.dead) continue;
    const d = Math.hypot(p.x - v.x, p.y - v.y);
    if (d < 160) { p.fear = 5; if (d < 95) killPed(p, v.angle, false); }
  }
  if (!hadPlayer) {
    const d = Math.hypot(player.x - v.x, player.y - v.y);
    if (d < 150) damagePlayer(34 * (1 - d / 180), 'explosion', false);
  }
  if (tagBefore && state.mission) {
    const tag = 'm' + (state.mission.index + 1);
    if (tagBefore === tag) failMission('دُمّرت السيارة المطلوبة');
  }
}
function cleanupWrecks(dt) {
  for (let i = vehicles.length - 1; i >= 0; i--) {
    const v = vehicles[i];
    if (!v.destroyed) continue;
    v.wreckT -= dt; v.smokeT -= dt;
    const dp = Math.hypot(v.x - player.x, v.y - player.y);
    if (dp < 1200 && v.smokeT <= 0) {
      v.smokeT = 0.16;
      addParticles('smoke', v.x + (Math.random() - 0.5) * 20, v.y + (Math.random() - 0.5) * 20, 1, { colors: ['#2b2e3d', '#484b5e', '#171923'], speed: 28, life: 1.5, size: 14 });
      if (Math.random() < 0.35) addParticles('flame', v.x + (Math.random() - 0.5) * 14, v.y + (Math.random() - 0.5) * 14, 1, { colors: ['#ffd166', '#ff8a3d', '#ff4d6d'], speed: 40, life: 0.35, size: 2.6 });
    }
    if (v.wreckT <= 0 || dp > 2800) vehicles.splice(i, 1);
  }
}

/* ==========================================================================
   CAMERA, TRAFFIC, POLICE & VEHICLE COLLISIONS
   ========================================================================== */
function currentBaseZoom() {
  return clamp(Math.min(view.w / 1180, view.h / 640), 0.36, 0.95);
}
function snapCamera() {
  cam.x = player.x; cam.y = player.y;
  cam.zoom = currentBaseZoom() * (player.car ? 1 : 1.04);
  cam.shake = 0;
  clampCamera();
}
function clampCamera() {
  const halfW = view.w / (2 * cam.zoom), halfH = view.h / (2 * cam.zoom);
  cam.x = halfW >= CFG.WORLD_W / 2 ? CFG.WORLD_W / 2 : clamp(cam.x, halfW, CFG.WORLD_W - halfW);
  cam.y = halfH >= CFG.WORLD_H / 2 ? CFG.WORLD_H / 2 : clamp(cam.y, halfH, CFG.WORLD_H - halfH);
}
function updateCamera(dt) {
  const car = player.car;
  const lookX = car ? Math.cos(car.angle) * car.speed * 0.17 : 0;
  const lookY = car ? Math.sin(car.angle) * car.speed * 0.17 : 0;
  const k = 1 - Math.exp(-dt * (car ? 5.4 : 7.5));
  cam.x = lerp(cam.x, player.x + lookX, k);
  cam.y = lerp(cam.y, player.y + lookY, k);
  const ratio = car ? clamp(Math.abs(car.speed) / car.spec.maxSpeed, 0, 1) : 0;
  const zt = currentBaseZoom() * (car ? 1 - 0.14 * ratio : 1.04);
  cam.zoom = lerp(cam.zoom, zt, 1 - Math.exp(-dt * 3.2));
  cam.shake = Math.max(0, cam.shake - dt * 26);
  clampCamera();
}

/* ------------------------------- traffic -------------------------------- */
function initTrafficRoute(v) {
  if (v.gi == null || v.gj == null) {
    const n = nearestNode(v.x, v.y);
    v.gi = n[0]; v.gj = n[1];
    let best = DIRS[0], bd = -1;
    for (const d of DIRS) {
      const ni = v.gi + d[0], nj = v.gj + d[1];
      if (ni < 0 || ni > 7 || nj < 0 || nj > 7) continue;
      const p = lanePoint(v.gi, v.gj, d);
      const dd = -((p.x - v.x) * Math.cos(v.angle) + (p.y - v.y) * Math.sin(v.angle));
      if (dd > bd) { bd = dd; best = d; }
    }
    v.dir = best;
    const p0 = lanePoint(v.gi, v.gj, v.dir);
    v.x = p0.x; v.y = p0.y;
    v.angle = Math.atan2(v.dir[1], v.dir[0]);
  }
  const ti = clamp(v.gi + v.dir[0], 0, 7), tj = clamp(v.gj + v.dir[1], 0, 7);
  const p = lanePoint(ti, tj, v.dir);
  v.tx = p.x; v.ty = p.y;
  if (v.speed <= 0) v.speed = v.cruise;
}
function updateTraffic(dt) {
  state.trafficCd = Math.max(0, state.trafficCd - dt);
  let trafficCount = 0;
  for (let i = vehicles.length - 1; i >= 0; i--) {
    const v = vehicles[i];
    if (v.destroyed || v.traffic !== true) continue;
    if (player.car === v) continue;
    const dp = Math.hypot(v.x - player.x, v.y - player.y);
    if (dp > 2350) { vehicles.splice(i, 1); continue; }
    trafficCount++;
    if (v.tx == null) initTrafficRoute(v);
    if (v.stun > 0) v.stun = Math.max(0, v.stun - dt);
    let dx = v.tx - v.x, dy = v.ty - v.y;
    let d = Math.hypot(dx, dy);
    if (d < 52) {
      v.gi = clamp(v.gi + v.dir[0], 0, 7); v.gj = clamp(v.gj + v.dir[1], 0, 7);
      const nd = pickTrafficDir(v.gi, v.gj, v.dir);
      v.dir = nd;
      const ti = clamp(v.gi + nd[0], 0, 7), tj = clamp(v.gj + nd[1], 0, 7);
      const p = lanePoint(ti, tj, nd);
      v.tx = p.x; v.ty = p.y;
      dx = v.tx - v.x; dy = v.ty - v.y; d = Math.hypot(dx, dy);
      if (d < 12) { v.x = v.tx; v.y = v.ty; continue; }
    }
    const desired = Math.atan2(dy, dx);
    const turn = Math.abs(angleDiff(desired, v.angle));
    v.angle = lerpAngle(v.angle, desired, clamp(dt * 5.4, 0, 1));
    let targetSpeed = v.cruise * (turn > 0.55 ? 0.52 : turn > 0.22 ? 0.78 : 1) * (d < 95 ? 0.72 : 1);
    let blocked = false;
    const ca = Math.cos(v.angle), sa = Math.sin(v.angle);
    const checkAhead = (ox, oy, gap) => {
      const rx = ox - v.x, ry = oy - v.y, od = Math.hypot(rx, ry);
      if (od < 1 || od > gap) return false;
      return (rx * ca + ry * sa) / od > 0.62;
    };
    for (const o of vehicles) {
      if (o === v || o.destroyed) continue;
      if (checkAhead(o.x, o.y, 92 + (o === player.car ? 22 : 0))) { blocked = true; break; }
    }
    if (!blocked && !player.car && checkAhead(player.x, player.y, 74)) blocked = true;
    if (blocked || v.stun > 0.15) targetSpeed = 0;
    if (v.speed < targetSpeed) v.speed = Math.min(targetSpeed, v.speed + 120 * dt);
    else v.speed = Math.max(targetSpeed, v.speed - 430 * dt);
    if (v.speed > 1) {
      const res = tryMoveCircle(v, v.x + ca * v.speed * dt, v.y + sa * v.speed * dt, vehicleRadius(v), vehicleInBounds);
      v.x = res.x; v.y = res.y;
      if (res.hit) v.speed *= 0.35;
    }
  }
  if (trafficCount < TRAFFIC_TARGET() && state.trafficCd <= 0) {
    spawnTraffic();
    state.trafficCd = 0.55;
  }
}

/* ------------------------------ wanted ---------------------------------- */
function setWanted(level, reason = '') {
  level = clamp(Math.floor(level), 0, 5);
  const prev = state.wanted;
  if (level === prev) { if (level > 0 && reason) toast('الشرطة في الطريق', reason, 'warn', 'i-star'); return; }
  state.wanted = level;
  if (level > prev) {
    state.evadeTimer = 0; state.evading = false;
    state.copSpawnT = Math.min(state.copSpawnT, 0.35);
    if (reason) toast(`المطلوبية ${'★'.repeat(level)}`, reason, 'warn', 'i-star');
    audio.sfx('wanted', 0.9); haptic(35);
    for (const c of state.cops) c.leaving = false;
  } else {
    state.evadeTimer = 0;
    if (level === 0) {
      state.bustTimer = 0; state.evading = false;
      for (const c of state.cops) { c.leaving = true; c.leavingT = 0; }
    }
  }
}
function addWanted(n, reason = '') { setWanted(Math.min(5, state.wanted + n), reason); }

function updateWanted(dt) {
  const w = state.wanted;
  state.copSpawnT = Math.max(0, state.copSpawnT - dt);
  if (w > 0) {
    const active = state.cops.reduce((n, c) => n + (c.destroyed || c.leaving ? 0 : 1), 0);
    const maxCops = Math.min(1 + w, 7);
    if (active < maxCops && state.copSpawnT <= 0) {
      const c = spawnCop();
      state.copSpawnT = c ? Math.max(1.25, 4.1 - w * 0.42) : 0.7;
    }
    if (state._seenByCop) { state.evadeTimer = 0; state.evading = false; }
    else {
      state.evading = true;
      state.evadeTimer += dt;
      if (state.evadeTimer >= state.evadeDelay) {
        state.evadeTimer = 0;
        const nw = Math.max(0, state.wanted - 1);
        if (nw === 0) {
          setWanted(0); audio.sfx('evade', 0.9);
          toast('اختفيت عن الأنظار', 'مستوى المطلوبية صفر', 'good', 'i-check');
        } else {
          state.wanted = nw; audio.sfx('evade', 0.7);
          toast('خفضت المطلوبية', `المستوى الآن ${nw} من 5`, 'good', 'i-check');
          state.copSpawnT = Math.max(state.copSpawnT, 1.2);
        }
      }
    }
  } else {
    state.evadeTimer = 0; state.evading = false;
  }
}

/* -------------------------------- cops ---------------------------------- */
function updateCops(dt) {
  let seen = false, nearBust = false;
  for (let i = state.cops.length - 1; i >= 0; i--) {
    const c = state.cops[i];
    if (c.destroyed) {
      if (!c._counted) { c._counted = true; state.stats.copKills++; state.stats.kills++; }
      state.cops.splice(i, 1);
      continue;
    }
    c.age += dt; c.crashCd = Math.max(0, c.crashCd - dt);
    const dx = player.x - c.x, dy = player.y - c.y;
    const d = Math.hypot(dx, dy);
    if (c.leaving || state.wanted === 0) {
      if (!c.leaving) { c.leaving = true; c.leavingT = 0; }
      c.leavingT += dt;
      // cruise away calmly along current heading, steering around obstacles
      let desired = c.angle;
      const probe = (a, dist) => {
        const px = c.x + Math.cos(a) * dist, py = c.y + Math.sin(a) * dist;
        return !vehicleInBounds(px, py) || solidObstacleAt(px, py);
      };
      if (probe(desired, 110)) {
        for (const off of [0.5, -0.5, 1.0, -1.0, 1.6, -1.6, 2.2, -2.2]) {
          if (!probe(desired + off, 110)) { desired += off; break; }
        }
      }
      c.angle += clamp(angleDiff(desired, c.angle), -1, 1) * c.spec.steer * dt * 0.8;
      c.speed += clamp(250 - c.speed, -400 * dt, c.spec.accel * 0.7 * dt);
      const res = tryMoveCircle(c, c.x + Math.cos(c.angle) * c.speed * dt, c.y + Math.sin(c.angle) * c.speed * dt, vehicleRadius(c), vehicleInBounds);
      if (res.hit) { c.speed *= 0.4; c.angle += 0.6 * (i % 2 ? 1 : -1) * dt; }
      c.x = res.x; c.y = res.y;
      if (c.leavingT > 14 || (c.leavingT > 2 && d > 1600)) state.cops.splice(i, 1);
      continue;
    }
    const los = d < 1000 && hasLOS(c.x, c.y, player.x, player.y);
    if (d < 640 && (los || d < 210)) seen = true;
    if (d < 76 && (!player.car || Math.abs(player.car.speed) < 42)) nearBust = true;
    // stuck / reverse recovery
    if (c.reverseT > 0) {
      c.reverseT -= dt;
      c.speed += clamp(-205 - c.speed, -560 * dt, 520 * dt);
      c.angle += c.revSteer * c.spec.steer * dt * 0.9;
    } else {
      if (c.speed < 38 && d > 150) c.stuckT += dt;
      else c.stuckT = Math.max(0, c.stuckT - dt * 0.6);
      if (c.stuckT > 1.25) {
        c.stuckT = 0; c.reverseT = 0.95 + Math.random() * 0.35;
        c.revSteer = (c.avoidBias || (Math.random() < 0.5 ? 1 : -1));
        c.avoidBias = -c.revSteer;
        c.stuckCount = (c.stuckCount || 1) + 1;
        if (c.stuckCount % 4 === 0) c.avoidBias *= 1.6;
      }
      let desired = Math.atan2(dy, dx);
      // sticky avoidance bias when target hidden behind a building
      if (!los && c.avoidBias && Math.sin(state.time * 0.45 + c.id * 1.7) < 0.2) {
        desired += c.avoidBias * 0.55;
      }
      const probeDist = 88 + Math.min(54, Math.abs(c.speed) * 0.2);
      const blockedAt = (a) => {
        const p1x = c.x + Math.cos(a) * probeDist, p1y = c.y + Math.sin(a) * probeDist;
        const p2x = c.x + Math.cos(a) * probeDist * 0.55, p2y = c.y + Math.sin(a) * probeDist * 0.55;
        return !vehicleInBounds(p1x, p1y) || !vehicleInBounds(p2x, p2y) || !!solidObstacleAt(p1x, p1y) || !!solidObstacleAt(p2x, p2y);
      };
      if (blockedAt(desired)) {
        for (const off of [0.45, -0.45, 0.85, -0.85, 1.3, -1.3, 1.9, -1.9, 2.5, -2.5]) {
          if (!blockedAt(desired + off)) { desired += off; break; }
        }
      }
      const diff = angleDiff(desired, c.angle);
      let targetSpeed = (!player.car && d < 90) ? 120 : d > 240 ? 345 + Math.min(45, state.wanted * 8) : d > 120 ? 255 : 200;
      if (!los && d > 200 && Math.abs(diff) > 0.6) targetSpeed = Math.min(targetSpeed, 215);
      c.angle += clamp(diff, -1, 1) * c.spec.steer * dt * clamp(Math.abs(c.speed) / 78 + 0.34, 0.34, 1.12);
      c.speed += clamp(targetSpeed - c.speed, -600 * dt, c.spec.accel * (sourceIsCopBusy(c) ? 0.9 : 0.95) * dt);
    }
    const beforeX = c.x, beforeY = c.y;
    const res = tryMoveCircle(c, c.x + Math.cos(c.angle) * c.speed * dt, c.y + Math.sin(c.angle) * c.speed * dt, vehicleRadius(c), vehicleInBounds);
    c.x = res.x; c.y = res.y;
    if (res.hit) {
      const impact = Math.abs(c.speed);
      if (impact > 150) {
        sparkBurst(c.x + Math.cos(c.angle) * c.spec.l * 0.3, c.y + Math.sin(c.angle) * c.spec.l * 0.3, ['#ffe59a', '#ffb347'], 5, 170);
        if (c.crashCd <= 0) { c.crashCd = 0.4; damageVehicle(c, impact * 0.022, 'crash'); }
      }
      c.speed *= -0.2;
      if (c.reverseT <= 0) c.stuckT += dt * 0.8;
    }
    if (Math.hypot(c.x - beforeX, c.y - beforeY) < 22 * dt) c.stuckT += dt * 0.45;
    // shooting
    if (los && d < 580 && d > 24) {
      c.fireT -= dt;
      if (c.fireT <= 0) {
        c.fireT = Math.max(0.55, 1.5 - state.wanted * 0.12 + Math.random() * 0.65);
        const lead = player.car ? Math.min(180, player.car.speed * 0.28) : 0;
        const tx = player.x + Math.cos(player.angle) * lead, ty = player.y + Math.sin(player.angle) * lead;
        const ang = Math.atan2(ty - c.y, tx - c.x) + (Math.random() - 0.5) * 0.13;
        const sp = 1220, ox = c.x + Math.cos(ang) * c.spec.l * 0.42, oy = c.y + Math.sin(ang) * c.spec.l * 0.42;
        state.bullets.push({ owner: 'cop', x: ox, y: oy, px: ox, py: oy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0.62, dmg: 4 + Math.min(5.5, state.wanted * 1.15), color: '#8fd0ff' });
        addParticles('muzzle', ox, oy, 1, { color: '#8fd0ff', size: 10, life: 0.07, speed: 0, jitter: 3 });
        if (d < 880) audio.sfx('enemyShot', clamp(1 - d / 900, 0.22, 0.8));
      }
    } else { c.fireT = Math.max(c.fireT, 0.3); }
  }
  state._seenByCop = seen;
  if (state.wanted > 0) {
    if (nearBust && !state.gameOver) {
      state.bustTimer += dt;
      if (state.bustTimer > 2.3) { playerDie('busted'); return; }
    } else state.bustTimer = Math.max(0, state.bustTimer - dt * 2);
  } else state.bustTimer = 0;
}
function sourceIsCopBusy() { return false; }

/* -------------------------- vehicle collisions -------------------------- */
function resolveVehicleCollisions() {
  const all = vehicles.concat(state.cops);
  const n = all.length;
  for (let i = 0; i < n; i++) {
    const a = all[i];
    if (a.destroyed) continue;
    if (Math.hypot(a.x - player.x, a.y - player.y) > 1700) continue;
    for (let j = i + 1; j < n; j++) {
      const b = all[j];
      if (b.destroyed) continue;
      const minD = vehicleRadius(a) + vehicleRadius(b);
      const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
      if (d2 >= minD * minD || d2 < 0.0001) continue;
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, overlap = minD - d + 0.4;
      const ma = a.spec.mass, mb = b.spec.mass, total = ma + mb;
      const pushA = overlap * (mb / total), pushB = overlap * (ma / total);
      const ax = a.x - nx * pushA, ay = a.y - ny * pushA;
      if (vehicleInBounds(ax, ay) && !circleBlocked(ax, ay, vehicleRadius(a))) { a.x = ax; a.y = ay; }
      const bx = b.x + nx * pushB, by = b.y + ny * pushB;
      if (vehicleInBounds(bx, by) && !circleBlocked(bx, by, vehicleRadius(b))) { b.x = bx; b.y = by; }
      const vax = Math.cos(a.angle) * a.speed, vay = Math.sin(a.angle) * a.speed;
      const vbx = Math.cos(b.angle) * b.speed, vby = Math.sin(b.angle) * b.speed;
      const rel = (vax - vbx) * nx + (vay - vby) * ny;
      if (rel > 82 && (a.crashCd <= 0 || b.crashCd <= 0)) {
        const isP = a === player.car || b === player.car;
        a.crashCd = 0.32; b.crashCd = 0.32;
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        sparkBurst(mx, my, ['#ffe59a', '#ffb347', '#ffffff'], isP ? 9 : 4, 210);
        if (isP) {
          audio.sfx('crash', clamp(rel / 460, 0.3, 0.85));
          cam.shake = Math.max(cam.shake, clamp(rel / 62, 2, 8));
          haptic(clamp(rel / 28, 6, 22));
          if ((a.kind === 'cop' || b.kind === 'cop') && state.wanted === 0) addWanted(1, 'الاصطدام بدورية شرطة');
        }
        const dmg = (rel - 70) * 0.036;
        if (dmg > 1) {
          damageVehicle(a, dmg * (a.kind === 'cop' ? 1 : 0.9), isP ? 'traffic' : 'cop');
          damageVehicle(b, dmg * (b.kind === 'cop' ? 1 : 0.9), isP ? 'traffic' : 'cop');
        }
        a.speed *= 0.86; b.speed *= 0.86;
      }
      if (a.kind === 'traffic') a.stun = Math.max(a.stun || 0, 0.45);
      if (b.kind === 'traffic') b.stun = Math.max(b.stun || 0, 0.45);
    }
  }
  if (player.car) { player.x = player.car.x; player.y = player.car.y; player.angle = player.car.angle; }
}

/* --------------------------- audio glue --------------------------------- */
function pauseAudioNow() {
  audio.setEngine(false, 0, 0);
  audio.setSiren(false, 0);
}
function updateLiveAudio(dt) {
  state.audioT -= dt;
  if (state.audioT > 0) return;
  state.audioT = 0.07;
  const car = player.car;
  if (car && !car.destroyed) {
    const ratio = clamp(Math.abs(car.speed) / car.spec.maxSpeed, 0, 1);
    audio.setEngine(true, ratio, car.throttle || 0);
  } else audio.setEngine(false, 0, 0);
  let nearest = Infinity;
  for (const c of state.cops) {
    if (c.destroyed) continue;
    const d = Math.hypot(c.x - player.x, c.y - player.y);
    if (d < nearest) nearest = d;
  }
  const active = state.wanted > 0 && nearest < 980;
  audio.setSiren(active, active ? clamp(1 - nearest / 1100, 0.25, 1) : 0);
}

/* ==========================================================================
   OVERLAYS, SETTINGS, STORY, SHOPS, PHONE, MAP & GAME FLOW
   ========================================================================== */
let currentStory = null;
let menuMapCanvas = null;
let menuMapReady = false;

function overlayEl(id) { return document.getElementById(id); }

function topModal() {
  let last = null;
  for (const id of openSet) last = id;
  return last;
}

function openModal(id, opts = {}) {
  const el = overlayEl(id);
  if (!el) return;
  openSet.add(id);
  modalHooks.set(id, opts || {});
  el.classList.remove('hidden');
  if (state.mode === 'playing') { pauseAudioNow(); clearInputState(); }
  if (id === 'modalPhone') renderPhone();
  if (id === 'modalSettings') updateSettingsUI();
  if (typeof opts.onOpen === 'function') opts.onOpen();
}

function closeModal(id, force = false) {
  const el = overlayEl(id);
  const hook = modalHooks.get(id) || {};
  if (!openSet.has(id)) { if (el) el.classList.add('hidden'); return false; }
  if (hook.protected && !force) return false;
  openSet.delete(id);
  modalHooks.delete(id);
  if (el) el.classList.add('hidden');
  if (id === 'modalShop') currentShop = null;
  if (id === 'modalPhone' || id === 'modalMap') state.lastPromptKey = '';
  if (typeof hook.onClose === 'function') hook.onClose();
  return true;
}

function closeAllModals(force = false) {
  for (const id of Array.from(openSet).reverse()) closeModal(id, force);
}

function closeTopModal() {
  const id = topModal();
  if (!id) return;
  if (id === 'gameOver') return;
  closeModal(id);
}

/* ------------------------------ settings -------------------------------- */
function applySettings() {
  audio.setSfx(settings.sfx);
  audio.setMusic(settings.music);
  updateSettingsUI();
  updateRadioUI();
}

function updateSettingsUI() {
  document.querySelectorAll('[data-toggle]').forEach((btn) => {
    const key = btn.dataset.toggle;
    const on = !!settings[key];
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  document.querySelectorAll('[data-quality]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.quality === settings.quality);
  });
  const ms = $('menuSoundBtn');
  if (ms) {
    const active = settings.sfx || settings.music;
    ms.style.opacity = active ? '' : '.45';
    ms.setAttribute('aria-pressed', active ? 'true' : 'false');
  }
  document.body.classList.toggle('low-quality', settings.quality === 'low');
}

function toggleSoundFromMenu() {
  audio.unlock();
  const turnOn = !(settings.sfx || settings.music);
  settings.sfx = turnOn;
  settings.music = turnOn;
  saveSettings();
  applySettings();
  if (turnOn) audio.sfx('star', 0.55);
}

/* -------------------------------- radio --------------------------------- */
function updateRadioUI() {
  const st = STATIONS[state.radioIdx] || STATIONS[0];
  setText($('radioName'), st.name);
  setText($('radioTag'), st.tag);
  const pill = $('radioPill');
  if (pill) {
    pill.classList.toggle('off', state.radioIdx === 3 || !settings.music);
    pill.style.setProperty('--station-color', st.color || '#ff5aa5');
  }
}

function setRadio(idx, silent = false) {
  const n = STATIONS.length;
  state.radioIdx = ((Math.floor(idx) % n) + n) % n;
  audio.setStation(state.radioIdx);
  updateRadioUI();
  if (!silent) {
    const st = STATIONS[state.radioIdx];
    if (state.radioIdx === 3) toast('الراديو مغلق', 'صمت المدينة', 'info', 'i-radio');
    else toast(st.name, st.tag, 'info', 'i-radio');
    audio.sfx('click', 0.65);
  }
}

function cycleRadio() {
  if (state.mode !== 'playing') return;
  audio.unlock();
  setRadio(state.radioIdx + 1);
}

/* -------------------------------- story --------------------------------- */
function showStory(opts) {
  currentStory = opts;
  setText($('storyKicker'), opts.kicker || '');
  setText($('storyTitle'), opts.title || '');
  setText($('storyText'), opts.text || '');
  setText($('storyReward'), opts.reward || '');
  setText($('storyBtn'), opts.primaryLabel || 'هيا بنا');
  const b2 = $('storyBtn2');
  if (b2) {
    if (opts.secondaryLabel) { b2.classList.remove('hidden'); setText(b2, opts.secondaryLabel); }
    else b2.classList.add('hidden');
  }
  openModal('modalStory', {
    onClose: () => {
      const c = currentStory;
      currentStory = null;
      if (c && typeof c.secondary === 'function') c.secondary();
    },
  });
}

function storyChoose(primary) {
  const c = currentStory;
  currentStory = null;
  closeModal('modalStory', true);
  if (!c) return;
  if (primary) { if (typeof c.primary === 'function') c.primary(); }
  else if (typeof c.secondary === 'function') c.secondary();
}

/* -------------------------------- phone --------------------------------- */
function switchPhoneTab(name) {
  document.querySelectorAll('.phone-tabs button').forEach((b) => b.classList.toggle('active', b.dataset.ptab === name));
  document.querySelectorAll('.ppanel').forEach((p) => p.classList.toggle('active', p.dataset.ppanel === name));
}

function renderPhone() {
  const cur = state.mission ? state.mission.index : -1;
  const missionsEl = $('phoneMissions');
  if (missionsEl) {
    let html = '';
    MISSIONS.forEach((m, i) => {
      let cls, status, icon, desc;
      if (i < state.missionIndex) { cls = 'done'; status = 'مكتملة'; icon = 'i-check'; desc = m.story; }
      else if (i === state.missionIndex) {
        cls = 'current'; icon = cur === i ? 'i-flag' : 'i-play'; status = cur === i ? 'جارية الآن' : 'متاحة'; desc = m.story;
      } else { cls = 'locked'; status = 'مقفلة'; icon = 'i-lock'; desc = 'أكمل المهام السابقة لفتح هذه المهمة.'; }
      html += `<div class="phone-mission ${cls}">
        <div class="pm-top"><span class="pm-num">MISSION 0${i + 1}</span><span class="pm-status">${status}</span></div>
        <div class="pm-title"><svg><use href="#${icon}"/></svg>${m.title}</div>
        <p class="pm-desc">${desc}</p>
        <span class="pm-reward">REWARD $${m.reward}</span>
      </div>`;
    });
    html += `<div class="phone-stats">
      <div class="stat-box"><b>${state.missionIndex}/${MISSIONS.length}</b><span>المهام</span></div>
      <div class="stat-box"><b>${state.found.size}/${COLLECTIBLES.length}</b><span>الأقراص</span></div>
      <div class="stat-box"><b>${state.stats.kills}</b><span>الإصابات</span></div>
      <div class="stat-box"><b>${state.stats.wasted + state.stats.arrests}</b><span>السقطات</span></div>
    </div>`;
    missionsEl.innerHTML = html;
  }
  const bagEl = $('phoneBag');
  if (bagEl) {
    let html = '<div class="bag-grid">';
    WEAPON_ORDER.forEach((id) => {
      const def = WEAPONS[id], w = state.weapons[id];
      html += `<div class="bag-card ${w.owned ? 'owned' : ''}"><span class="bc-ic"><svg><use href="#i-weapon"/></svg></span><div><b>${def.name}</b><small>${w.owned ? `${w.mag} / ${w.reserve} طلقة` : 'غير مملوك — أميونيشن فيس'}</small></div></div>`;
    });
    html += `<div class="bag-card ${state.armor > 0 ? 'owned' : ''}"><span class="bc-ic"><svg><use href="#i-shield"/></svg></span><div><b>درع واقٍ</b><small>${Math.round(state.armor)}%</small></div></div>`;
    html += `<div class="bag-card ${state.found.size >= COLLECTIBLES.length ? 'owned' : ''}"><span class="bc-ic"><svg><use href="#i-star"/></svg></span><div><b>أقراص النيون</b><small>${state.found.size} / ${COLLECTIBLES.length}</small></div></div>`;
    html += `<div class="bag-card"><span class="bc-ic"><svg><use href="#i-flag"/></svg></span><div><b>أرباح السهرة</b><small>$${Math.round(state.stats.earned)}</small></div></div>`;
    html += `<div class="bag-card bag-wide"><span class="bc-ic"><svg><use href="#i-map"/></svg></span><div><b>سجل المدينة</b><small>${fmtTime(state.stats.playTime)} وقت اللعب · ${state.stats.races} سباق · ${state.stats.copKills} دورية · ${state.stats.peds} مدني</small></div></div>`;
    html += '</div>';
    bagEl.innerHTML = html;
  }
  updateSettingsUI();
}

function openPhone() {
  if (state.mode !== 'playing' || state.gameOver) return;
  audio.unlock();
  audio.sfx('click', 0.65);
  openModal('modalPhone');
  switchPhoneTab('missions');
}

function togglePhone() {
  if (openSet.has('modalPhone')) { closeModal('modalPhone'); return; }
  if (openSet.size === 0) openPhone();
}

/* --------------------------------- map ---------------------------------- */
function renderBigMap() {
  const canvas = $('bigMap');
  if (!canvas) return;
  const target = getPrimaryObjective();
  const startT = (!state.mission && state.missionIndex < MISSIONS.length) ? MISSIONS[state.missionIndex].start : null;
  drawBigMap(canvas, world, {
    player: { x: player.x, y: player.y, angle: player.angle },
    objective: target ? { x: target.x, y: target.y } : null,
    enemies: state.enemies.filter((e) => !e.dead),
    cops: state.cops.filter((c) => !c.destroyed),
    collectibles: COLLECTIBLES,
    foundIds: [...state.found],
    start: startT,
    waypoint: state.waypoint,
  });
}

function openMap() {
  if (state.mode !== 'playing' || state.gameOver) return;
  audio.unlock();
  audio.sfx('click', 0.65);
  openModal('modalMap', { onOpen: renderBigMap });
}

function toggleMap() {
  if (openSet.has('modalMap')) { closeModal('modalMap'); return; }
  if (openSet.size === 0) openMap();
}

/* ------------------------------ ammo shop ------------------------------- */
function shopItemList() {
  const w = state.weapons;
  const items = [];
  if (!w.smg.owned) items.push({ id: 'buy-smg', icon: 'i-weapon', title: 'رشاش SMG', desc: 'رشق سريع وخفيف · مخزن 30 + 120 احتياط', price: 450, label: '$450' });
  else items.push({ id: 'ammo-smg', icon: 'i-weapon', title: 'ذخيرة رشاش SMG', desc: `المخزن ${w.smg.mag} · الاحتياط ${w.smg.reserve}`, price: 120, label: '$120', disabled: w.smg.reserve >= 240 });
  if (!w.shotgun.owned) items.push({ id: 'buy-shotgun', icon: 'i-weapon', title: 'شوزن', desc: '7 خرطوشات منتشرة · قوة هائلة عن قرب', price: 650, label: '$650' });
  else items.push({ id: 'ammo-shotgun', icon: 'i-weapon', title: 'ذخيرة شوزن', desc: `المخزن ${w.shotgun.mag} · الاحتياط ${w.shotgun.reserve}`, price: 160, label: '$160', disabled: w.shotgun.reserve >= 96 });
  items.push({ id: 'ammo-pistol', icon: 'i-weapon', title: 'ذخيرة مسدس', desc: `المخزن ${w.pistol.mag} · الاحتياط ${w.pistol.reserve}`, price: 40, label: '$40', disabled: w.pistol.reserve >= 144 });
  items.push({ id: 'buy-armor', icon: 'i-shield', title: 'درع واقٍ', desc: `يمتص 65% من الضرر قبل صحتك · الحالي ${Math.round(state.armor)}%`, price: 200, label: '$200', disabled: state.armor >= 100 });
  return items;
}

function renderShop() {
  const info = SHOP_INFO[currentShop || 'ammo'];
  if (!info) return;
  setText($('shopKicker'), info.kicker);
  setText($('shopTitle'), info.title);
  setText($('shopDesc'), info.desc);
  setText($('shopCash'), String(Math.round(state.cash)));
  const box = $('shopItems');
  if (!box) return;
  box.innerHTML = shopItemList().map((it) => `<div class="shop-item"><span class="si-ic"><svg><use href="#${it.icon}"/></svg></span><div class="si-txt"><b>${it.title}</b><small>${it.desc}</small></div><button class="si-buy${it.disabled ? ' owned' : ''}" data-shop-item="${it.id}"${it.disabled ? ' disabled' : ''}>${it.disabled ? 'مكتمل' : it.label}</button></div>`).join('');
}

function openAmmoShop() {
  if (state.mode !== 'playing' || state.gameOver) return;
  currentShop = 'ammo';
  renderShop();
  audio.sfx('click', 0.65);
  openModal('modalShop');
}

const SHOP_PRICES = { 'buy-smg': 450, 'ammo-smg': 120, 'buy-shotgun': 650, 'ammo-shotgun': 160, 'ammo-pistol': 40, 'buy-armor': 200 };

function applyShopItem(id) {
  const w = state.weapons;
  switch (id) {
    case 'buy-smg':
      if (w.smg.owned) return null;
      w.smg.owned = true; w.smg.mag = 30; w.smg.reserve = 120;
      state.weapon = 'smg'; state.reloadTimer = 0; state.fireCooldown = 0.15;
      return { name: 'رشاش SMG', extra: '30 / 120' };
    case 'ammo-smg':
      if (!w.smg.owned || w.smg.reserve >= 240) return null;
      w.smg.reserve = Math.min(240, w.smg.reserve + 90);
      return { name: 'ذخيرة رشاش SMG', extra: '+90' };
    case 'buy-shotgun':
      if (w.shotgun.owned) return null;
      w.shotgun.owned = true; w.shotgun.mag = 6; w.shotgun.reserve = 36;
      state.weapon = 'shotgun'; state.reloadTimer = 0; state.fireCooldown = 0.2;
      return { name: 'شوزن', extra: '6 / 36' };
    case 'ammo-shotgun':
      if (!w.shotgun.owned || w.shotgun.reserve >= 96) return null;
      w.shotgun.reserve = Math.min(96, w.shotgun.reserve + 24);
      return { name: 'ذخيرة شوزن', extra: '+24' };
    case 'ammo-pistol':
      if (w.pistol.reserve >= 144) return null;
      w.pistol.reserve = Math.min(144, w.pistol.reserve + 36);
      return { name: 'ذخيرة مسدس', extra: '+36' };
    case 'buy-armor':
      if (state.armor >= 100) return null;
      state.armor = 100;
      return { name: 'درع واقٍ', extra: '100%' };
    default: return null;
  }
}

function buyShopItem(id) {
  const price = SHOP_PRICES[id];
  if (!price) return;
  if (state.cash < price) {
    toast('نقودك لا تكفي', `تحتاج $${price}`, 'warn', 'i-star');
    audio.sfx('empty', 0.8);
    return;
  }
  const res = applyShopItem(id);
  if (!res) return;
  state.cash -= price;
  state.stats.spent += price;
  audio.sfx('cash', 0.9);
  haptic(12);
  toast('تم الشراء: ' + res.name, `${res.extra} · -$${price}`, 'good', 'i-check');
  renderShop();
  updateHUD();
}

/* ----------------------------- save / flow ------------------------------ */
function resetTransientForWorld() {
  cleanupAllEntities();
  state.mission = null; state.waypoint = null;
  state.wanted = 0; state.evadeTimer = 0; state.bustTimer = 0; state.evading = false; state.copSpawnT = 0;
  state.gameOver = false; state.failKind = 'wasted'; state.goFee = 0;
  state.reloadTimer = 0; state.reloadTotal = 0; state.fireCooldown = 0;
  state.context = null; state.lastPromptKey = ''; state.promptKey = ''; state.interactKey = '';
  state.autoSaveT = 0; state.trafficCd = 0; state.exitWarnT = 0; state.shootHeatCd = 0; state.audioT = 0; state.welcomeT = 0;
  state._seenByCop = false; state.districtId = ''; state.bannerT = 0; state.time = 0;
  state.raceElT = 0;
  currentStory = null; currentShop = null;
  hideRaceUI();
  if (state._bannerTO) { clearTimeout(state._bannerTO); state._bannerTO = 0; }
  const banner = $('districtBanner'); if (banner) banner.classList.remove('show');
  player.car = null; player.speed = 0; player.moving = false; player.walk = 0;
  document.body.classList.remove('driving');
  clearInputState();
  resetJoystickVisual();
  input.mouse.down = false;
  audio.setEngine(false, 0, 0);
  audio.setSiren(false, 0);
}

function enterWorldCommon(kind = 'new') {
  state.mode = 'playing';
  state.gameOver = false;
  ensureSpecialVehicles();
  spawnParkedCars();
  const pedTarget = PED_TARGET();
  for (let i = 0; i < pedTarget; i++) spawnPed();
  const trafficN = settings.quality === 'low' ? 5 : 9;
  for (let i = 0; i < trafficN; i++) spawnTraffic(true);
  $('menu').classList.add('hidden');
  $('gameWrap').classList.remove('hidden');
  document.body.classList.add('playing');
  document.body.classList.remove('driving');
  closeAllModals(true);
  resizeAll();
  snapCamera();
  state.districtId = '';
  state.lastPromptKey = '';
  const promptEl = $('prompt'); if (promptEl) promptEl.classList.remove('show');
  input.mouse.active = false;
  audio.unlock();
  audio.setSfx(settings.sfx);
  audio.setMusic(settings.music);
  audio.setStation(state.radioIdx);
  updateSettingsUI();
  updateRadioUI();
  initStars();
  updateContinueButton();
  updateDistrict();
  computeContext();
  updateHUD();
}

function startNewGame() {
  audio.unlock();
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  resetTransientForWorld();
  state.cash = 350; state.health = 100; state.armor = 0; state.maxHealth = 100;
  state.wanted = 0; state.missionIndex = 0;
  state.hour = 19.333; state.night = nightAmount(state.hour);
  state.radioIdx = 0;
  state.found = new Set();
  state.weapons = defaultWeapons(); state.weapon = 'pistol';
  state.stats = { kills: 0, arrests: 0, wasted: 0, peds: 0, races: 0, spent: 0, earned: 0, playTime: 0, copKills: 0 };
  player.x = 1130; player.y = 3215; player.angle = -Math.PI / 2; player.car = null;
  player.speed = 0; player.moving = false; player.walk = 0;
  cam.x = player.x; cam.y = player.y; cam.shake = 0; cam.zoom = currentBaseZoom() * 1.04;
  enterWorldCommon('new');
  saveGame(true);
  toast('أهلاً بك في أوشن سيتي', 'توجّه إلى العلامة الذهبية أمام فيلا روز واضغط زر التفاعل', 'info', 'i-map');
}

function continueGame() {
  const s = readSave();
  if (!s) { updateContinueButton(); return; }
  audio.unlock();
  resetTransientForWorld();
  applySaveToState(s);
  enterWorldCommon('continue');
  const nextLabel = state.missionIndex >= MISSIONS.length ? 'القصة مكتملة — المدينة لك الآن' : `المهمة ${state.missionIndex + 1} من ${MISSIONS.length} بانتظارك`;
  toast('مرحبًا بعودتك إلى أوشن سيتي', nextLabel, 'info', 'i-flag');
}

function loadFromSave() {
  const s = readSave();
  if (!s) { toast('لا يوجد حفظ سابق', 'احفظ اللعبة أولًا من الهاتف', 'warn', 'i-flag'); audio.sfx('empty', 0.7); return false; }
  closeAllModals(true);
  resetTransientForWorld();
  applySaveToState(s);
  enterWorldCommon('load');
  toast('تمت العودة لآخر حفظ', state.missionIndex >= MISSIONS.length ? 'وضع الحرية' : `المهمة ${state.missionIndex + 1} من ${MISSIONS.length}`, 'good', 'i-check');
  audio.sfx('pickup', 0.8);
  return true;
}

function quitToMenu() {
  if (state.mode !== 'playing') return;
  const canSave = !state.mission && !state.gameOver && state.health > 0;
  if (state.mission) abortMission('', true);
  closeAllModals(true);
  if (canSave) saveGame(true);
  pauseAudioNow();
  clearInputState();
  resetJoystickVisual();
  state.mode = 'menu';
  state.gameOver = false;
  document.body.classList.remove('playing', 'driving');
  $('gameWrap').classList.add('hidden');
  $('menu').classList.remove('hidden');
  const promptEl = $('prompt'); if (promptEl) promptEl.classList.remove('show');
  updateContinueButton();
  updateSettingsUI();
  updateRadioUI();
}

/* ==========================================================================
   MISSION SYSTEM, ENEMIES, PEDS & INTERACTION
   ========================================================================== */
function missionTagFor(index) { return 'm' + (index + 1); }

function getPrimaryObjective() {
  const m = state.mission;
  if (m) {
    const step = m.def.steps[m.stepIndex];
    if (!step) return null;
    if (step.type === 'enterVehicle') {
      const v = findVehicleByTag(m.vehicleTag);
      return v ? { x: v.x, y: v.y, kind: 'vehicle', color: '#38e8ff' } : null;
    }
    if (step.type === 'goto') return { x: step.x, y: step.y, kind: 'goto', color: '#ffd166' };
    if (step.type === 'driveTo') {
      if (step.needMissionVehicle) {
        const v = findVehicleByTag(m.vehicleTag);
        if (v && player.car !== v) return { x: v.x, y: v.y, kind: 'vehicle', color: '#38e8ff' };
      }
      return { x: step.x, y: step.y, kind: 'goto', color: '#ffd166' };
    }
    if (step.type === 'eliminate') {
      let best = null, bd = Infinity;
      for (const e of state.enemies) {
        if (e.dead) continue;
        const d = Math.hypot(e.x - player.x, e.y - player.y);
        if (d < bd) { bd = d; best = e; }
      }
      if (best) return { x: best.x, y: best.y, kind: 'enemy', color: '#ff5b6e' };
      return { x: step.spawnAt.x, y: step.spawnAt.y, kind: 'enemy', color: '#ff5b6e' };
    }
    if (step.type === 'race') {
      const r = m.race;
      const inRaceCar = player.car && player.car.tag === m.vehicleTag;
      if ((!r || !r.started) && !inRaceCar) {
        const v = findVehicleByTag(m.vehicleTag);
        if (v) return { x: v.x, y: v.y, kind: 'vehicle', color: '#38e8ff' };
      }
      const idx = r ? r.idx : 0;
      if (idx < step.checkpoints.length) {
        const cp = step.checkpoints[idx];
        return { x: cp[0], y: cp[1], kind: 'race', color: '#38e8ff' };
      }
    }
    return null;
  }
  if (state.missionIndex < MISSIONS.length) {
    const s = MISSIONS[state.missionIndex].start;
    return { x: s.x, y: s.y, kind: 'start', color: '#ffd166' };
  }
  if (state.waypoint) return { x: state.waypoint.x, y: state.waypoint.y, kind: 'waypoint', color: '#38e8ff' };
  return null;
}

function offerMission(index) {
  if (state.mode !== 'playing' || state.gameOver || state.mission) return;
  if (index !== state.missionIndex || index >= MISSIONS.length) return;
  audio.unlock();
  const def = MISSIONS[index];
  showStory({
    kicker: def.kicker,
    title: def.title,
    text: def.story,
    reward: `REWARD $${def.reward}`,
    primaryLabel: 'ابدأ المهمة',
    secondaryLabel: 'لاحقًا',
    primary: () => { startMission(index); },
    secondary: () => { toast('المهمة بانتظارك', 'عد إلى العلامة الذهبية متى شئت', 'info', 'i-flag'); },
  });
}

function startMission(index) {
  if (state.mode !== 'playing' || state.gameOver || state.mission) return;
  if (index !== state.missionIndex || index >= MISSIONS.length) return;
  const def = MISSIONS[index];
  state.mission = {
    index, def, stepIndex: -1, stepT: 0, race: null,
    vehicleTag: missionTagFor(index), entered: false, warned: false, warnedCar: false,
  };
  enterMissionStep(0);
  audio.unlock();
  audio.sfx('mission', 0.8);
  haptic(25);
  state.lastPromptKey = '';
  state.promptKey = '';
  updateHUD();
}

function enterMissionStep(i) {
  const m = state.mission;
  if (!m) return;
  m.stepIndex = i;
  m.stepT = 0;
  m.entered = false;
  m.warned = false;
  m.warnedCar = false;
  const step = m.def.steps[i];
  if (!step) return;
  if (step.type === 'enterVehicle') {
    ensureSpecialVehicles();
  }
  if (step.type === 'goto' || step.type === 'driveTo' || step.type === 'enterVehicle') {
    if (step.onStartWanted) addWanted(step.onStartWanted, step.onStartReason || '');
    toast(`المهمة ${m.index + 1}: ${m.def.title}`, step.label, 'info', 'i-flag');
  } else if (step.type === 'eliminate') {
    spawnMissionEnemies(step.spawnAt, m.index);
    toast('اشتباك!', step.hint || step.label, 'warn', 'i-crosshair');
    audio.sfx('wanted', 0.65);
    haptic(28);
  } else if (step.type === 'race') {
    m.race = {
      idx: 0, total: step.checkpoints.length, timeLeft: step.timeLimit || 90,
      countdown: 3.0, started: false, goT: 0,
    };
    showRaceCountdown('');
    toast('استعد للسباق', 'اعبر البوابات الزرقاء بالترتيب قبل نفاد الوقت', 'info', 'i-flag');
  }
  state.lastPromptKey = '';
  state.promptKey = '';
}

function advanceMissionStep() {
  const m = state.mission;
  if (!m) return;
  const next = m.stepIndex + 1;
  if (next >= m.def.steps.length) { completeMission(); return; }
  hideRaceUI();
  m.race = null;
  audio.sfx('pickup', 0.8);
  haptic(18);
  toast('أحسنت!', 'الهدف التالي ظهر على الخريطة', 'good', 'i-check');
  enterMissionStep(next);
  updateHUD();
}

function completeMission() {
  const m = state.mission;
  if (!m) return;
  const def = m.def, index = m.index, tag = m.vehicleTag;
  const reward = def.reward;
  const final = index + 1 >= MISSIONS.length;
  const bonus = final ? 5000 : 0;
  state.mission = null;
  state.enemies.length = 0;
  state.pickups.length = 0;
  hideRaceUI();
  state.cash += reward + bonus;
  state.stats.earned += reward + bonus;
  if (def.id === 'm4') state.stats.races++;
  state.missionIndex = Math.min(MISSIONS.length, Math.max(state.missionIndex, index + 1));
  state.lastPromptKey = '';
  state.promptKey = '';
  if (index === 1) {
    removeVehiclesByTag(tag);
    audio.setEngine(false, 0, 0);
    player.car = null;
    document.body.classList.remove('driving');
  }
  audio.sfx('mission', 0.95);
  haptic(45);
  saveGame(true);
  const rewardText = `+ $${reward}${bonus ? `  ·  + $${bonus} مكافأة الختام` : ''}`;
  showStory({
    kicker: 'اكتملت المهمة',
    title: def.title,
    text: def.outro,
    reward: rewardText,
    primaryLabel: final ? 'المدينة لك الآن' : 'رائع!',
    primary: () => {
      if (final) {
        toast('أوشن سيتي لك', 'وضع الحرية مفتوح — استكشف المدينة واجمع أقراص النيون', 'good', 'i-star');
      } else {
        toast('المهمة التالية متاحة', `${MISSIONS[index + 1].title} — توجّه للعلامة الذهبية`, 'info', 'i-flag');
      }
      updateHUD();
    },
  });
  updateContinueButton();
}

function failMission(reason = '', silent = false) {
  const m = state.mission;
  if (!m) return;
  const def = m.def;
  state.mission = null;
  state.enemies.length = 0;
  state.pickups.length = 0;
  hideRaceUI();
  state.lastPromptKey = '';
  state.promptKey = '';
  if (!silent) {
    toast(`فشلت المهمة: ${def.title}`, reason || 'حاول من جديد من علامة البداية', 'bad', 'i-flag');
    audio.sfx('fail', 0.9);
    haptic(50);
  }
  updateHUD();
}

function abortMission(reason = '', silent = false) {
  if (!state.mission) return;
  failMission(reason || 'أُلغيت المهمة', silent);
}

function showRaceCountdown(text) {
  const el = $('raceCountdown');
  if (!el) return;
  if (el._t === text) return;
  el._t = text;
  if (!text) { el.classList.add('hidden'); el.textContent = ''; return; }
  el.textContent = text;
  el.classList.remove('hidden');
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
}

function hideRaceUI() { showRaceCountdown(''); }

function updateMissionRace(dt, m, step) {
  const r = m.race;
  if (!r) return;
  const v = findVehicleByTag(m.vehicleTag);
  if (!v) { failMission('سيارة السباق غير متوفرة'); return; }
  if (!r.started) {
    if (!player.car || player.car !== v) {
      r.countdown = 3.0;
      showRaceCountdown('');
      return;
    }
    r.countdown -= dt;
    if (r.countdown <= 0) {
      r.started = true;
      r.goT = 0.9;
      r.timeLeft = step.timeLimit || 90;
      audio.sfx('star', 0.95);
      haptic(30);
    } else {
      showRaceCountdown(String(Math.max(1, Math.ceil(r.countdown))));
      return;
    }
  }
  if (r.goT > 0) {
    r.goT -= dt;
    showRaceCountdown('GO!');
  } else {
    showRaceCountdown('');
  }
  r.timeLeft -= dt;
  if (r.timeLeft <= 0) {
    r.timeLeft = 0;
    failMission('انتهى وقت السباق');
    return;
  }
  const cp = step.checkpoints[r.idx];
  if (!cp) return;
  const radius = step.radius || 62;
  if (Math.hypot(player.x - cp[0], player.y - cp[1]) <= radius) {
    r.idx++;
    audio.sfx('pickup', 0.9);
    haptic(18);
    addParticles('ring', cp[0], cp[1], 1, { color: '#38e8ff', size: radius, life: 0.45, speed: 0 });
    if (r.idx >= step.checkpoints.length) {
      advanceMissionStep();
      return;
    }
    worldText(`${r.idx}/${step.checkpoints.length}`, cp[0], cp[1] - 30, '#7af3ff', 20);
    toast('بوابة عبور!', `التالية ${r.idx + 1} من ${step.checkpoints.length}`, 'info', 'i-flag');
  }
}

function updateMission(dt) {
  const m = state.mission;
  if (!m) return;
  m.stepT += dt;
  const step = m.def.steps[m.stepIndex];
  if (!step) return;
  switch (step.type) {
    case 'enterVehicle': {
      const v = findVehicleByTag(m.vehicleTag);
      if (!v) {
        if (m.stepT > 0.6) failMission('السيارة المطلوبة غير متوفرة');
        return;
      }
      if (player.car === v && !m.entered) {
        m.entered = true;
        if (step.onEnterWanted) addWanted(step.onEnterWanted, step.onEnterReason || '');
        advanceMissionStep();
      }
      break;
    }
    case 'goto': {
      if (Math.hypot(player.x - step.x, player.y - step.y) <= step.r) advanceMissionStep();
      break;
    }
    case 'driveTo': {
      const pd = Math.hypot(player.x - step.x, player.y - step.y);
      if (pd > step.r) break;
      if (step.needMissionVehicle) {
        const v = findVehicleByTag(m.vehicleTag);
        if (!v) { failMission('المركبة المطلوبة مفقودة'); return; }
        if (player.car === v) { advanceMissionStep(); return; }
        if (!m.warned) {
          m.warned = true;
          toast('أكمل المهمة بالمركبة', 'وصّل الفان إلى مستودع الميناء', 'warn', 'i-car');
        }
      } else if (step.inVehicle) {
        if (player.car) advanceMissionStep();
        else if (!m.warnedCar) {
          m.warnedCar = true;
          toast('أكمل القيادة', 'يجب أن تصل إلى الهدف داخل السيارة', 'warn', 'i-car');
        }
      } else {
        advanceMissionStep();
      }
      break;
    }
    case 'eliminate': {
      if (state.enemies.length && state.enemies.every((e) => e.dead)) advanceMissionStep();
      break;
    }
    case 'race': updateMissionRace(dt, m, step); break;
  }
}

/* ------------------------------- enemies -------------------------------- */
function damageEnemy(e, dmg, vx = 0, vy = 0) {
  if (!e || e.dead || dmg <= 0) return;
  e.hp -= dmg;
  e.hitFlash = 0.14;
  if (e.hp <= 0) {
    e.hp = 0;
    e.dead = true;
    e.alive = false;
    e.deadT = 0;
    e.moving = false;
    e.angle = Math.atan2(vy || (e.y - player.y), vx || (e.x - player.x));
    state.stats.kills++;
    if (Math.random() < 0.8) {
      const amount = 20 + Math.floor(Math.random() * 5) * 10;
      state.pickups.push({ x: e.x + (Math.random() - 0.5) * 18, y: e.y + (Math.random() - 0.5) * 18, amount, life: 24, bob: Math.random() * 6 });
    }
    addParticles('coin', e.x, e.y, 5, { colors: ['#ff5a7a', '#ffd166', '#fff'], speed: 130, life: 0.45, size: 2.6, jitter: 8 });
    audio.sfx('pickup', 0.55);
    haptic(20);
    const left = state.enemies.reduce((n, x) => n + (x.dead ? 0 : 1), 0);
    if (state.mission) {
      if (left > 0) toast('إصابة مباشرة', `بقي ${left} من أفراد العصبة`, 'good', 'i-crosshair');
      else toast('تم القضاء على العصبة', 'واصل إلى هدفك التالي', 'good', 'i-check');
    }
  }
}

function updateEnemies(dt) {
  if (!state.enemies.length) return;
  for (const e of state.enemies) {
    if (e.dead) { e.deadT += dt; continue; }
    e.hitFlash = Math.max(0, (e.hitFlash || 0) - dt);
    const dx = player.x - e.x, dy = player.y - e.y;
    const d = Math.hypot(dx, dy);
    if (d > 1250) { e.moving = false; continue; }
    const aim = Math.atan2(dy, dx);
    e.angle = lerpAngle(e.angle, aim, clamp(dt * 9, 0, 1));
    e.strafeT -= dt;
    if (e.strafeT <= 0) {
      e.strafe = -(e.strafe || 1);
      e.strafeT = 1.1 + Math.random() * 1.9;
    }
    let mx = 0, my = 0;
    if (d > 300) { mx += Math.cos(aim) * 1.25; my += Math.sin(aim) * 1.25; }
    else if (d < 115) { mx -= Math.cos(aim); my -= Math.sin(aim); }
    else { mx += Math.cos(aim + Math.PI / 2) * (e.strafe || 1); my += Math.sin(aim + Math.PI / 2) * (e.strafe || 1); }
    const bx = e.baseX - e.x, by = e.baseY - e.y, bd = Math.hypot(bx, by);
    if (bd > 290) { mx += (bx / bd) * 0.9; my += (by / bd) * 0.9; }
    const ml = Math.hypot(mx, my);
    if (ml > 0.01) {
      mx /= ml; my /= ml;
      const res = tryMoveCircle(e, e.x + mx * e.speed * dt, e.y + my * e.speed * dt, 11, footInBounds);
      e.x = res.x; e.y = res.y;
      e.walk += dt * e.speed / 19;
      e.moving = true;
    }
    if (d < 500 && hasLOS(e.x, e.y, player.x, player.y) && !state.gameOver) {
      e.fireT -= dt;
      if (e.fireT <= 0) {
        e.fireT = 0.95 + Math.random() * 0.95;
        const a = aim + (Math.random() - 0.5) * 0.17;
        const sp = 1080;
        const ox = e.x + Math.cos(a) * 20, oy = e.y + Math.sin(a) * 20;
        state.bullets.push({
          owner: 'enemy', x: ox, y: oy, px: ox, py: oy,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.7,
          dmg: 4.5 + (state.mission && state.mission.index >= 4 ? 1.5 : 0), color: '#ff8a9a',
        });
        addParticles('muzzle', ox, oy, 1, { color: '#ffb37a', size: 9, life: 0.07, speed: 0, jitter: 3 });
        audio.sfx('enemyShot', clamp(1 - d / 760, 0.22, 0.7));
      }
    }
  }
}

/* --------------------------------- peds --------------------------------- */
function killPed(p, angle, byPlayer = false) {
  if (!p || p.dead) return;
  p.dead = true;
  p.alive = false;
  p.deadT = 0;
  p.moving = false;
  p.fear = 0;
  p.angle = Number.isFinite(angle) ? angle : (p.angle || 0);
  state.stats.peds++;
  addParticles('spark', p.x, p.y, 4, { colors: ['#ff5a7a', '#ffd166', '#fff'], speed: 130, life: 0.3, size: 1.8 });
  if (byPlayer) {
    audio.sfx('hit', 0.7);
    haptic(14);
    if (state.wanted === 0) addWanted(1, 'إصابة مدني');
  }
}

function updatePeds(dt) {
  for (const p of peds) {
    if (p.dead) {
      p.deadT += dt;
      if (p.deadT > 24 && Math.hypot(p.x - player.x, p.y - player.y) > 640) spawnPed(p);
      continue;
    }
    p.fear = Math.max(0, (p.fear || 0) - dt);
    if (Math.hypot(p.x - player.x, p.y - player.y) > 2100) { spawnPed(p); continue; }
    const block = world.blocks[p.blockIdx];
    if (!block) continue;
    const speed = p.fear > 0 ? 96 : p.speed;
    p.t += (p.dir * speed * dt) / (8 * 224);
    const pos = pedPerimeterPos(block.cx, block.cy, p.t);
    p.x = pos.x; p.y = pos.y;
    p.angle = pos.a + (p.dir < 0 ? Math.PI : 0);
    p.moving = true;
    p.walk += dt * speed / 17;
  }
}

/* --------------------------- context / interaction ---------------------- */
function nearestPOI(extra = 0, list = ['safehouse', 'garage', 'hospital', 'ammo', 'burger']) {
  let best = null, bd = Infinity;
  for (const id of list) {
    const p = POI[id];
    if (!p) continue;
    const d = Math.hypot(player.x - p.x, player.y - p.y);
    if (d <= p.r + extra && d < bd) { bd = d; best = p; }
  }
  return best ? { poi: best, d: bd } : null;
}

function poiContext(poi) {
  switch (poi.kind) {
    case 'ammo':
      return { key: 'poi-ammo', short: 'متجر', icon: 'i-weapon', label: 'أميونيشن فيس — أسلحة وذخيرة', action: () => openAmmoShop() };
    case 'burger':
      return { key: 'poi-burger', short: 'برغر', icon: 'i-heart', label: 'برغر تايد — وجبة $25', action: () => eatBurger() };
    case 'hospital':
      return { key: 'poi-hospital', short: 'علاج', icon: 'i-heart', label: 'مستشفى سانت لوسي — علاج $80', action: () => hospitalHeal() };
    case 'garage':
      return { key: 'poi-garage', short: 'ورشة', icon: 'i-car', label: 'ورشة كروم — إصلاح ورشّ $150', action: () => garageService() };
    case 'safehouse':
      return { key: 'poi-safehouse', short: 'مخبأ', icon: 'i-flag', label: 'فيلا روز — ارتح واحفظ اللعبة', action: () => safehouseRest() };
  }
  return null;
}

function setContext(ctx) {
  state.context = ctx || null;
  const key = ctx ? ctx.key + '|' + ctx.label : '';
  if (key === state.lastPromptKey) return;
  state.lastPromptKey = key;
  state.promptKey = key;
  state.interactKey = ctx ? ctx.key : '';
  const prompt = $('prompt');
  if (prompt) {
    prompt.innerHTML = ctx ? `<kbd>E</kbd><span>${ctx.label}</span>` : '';
    prompt.classList.toggle('show', !!ctx);
  }
  const btn = $('btnContext');
  if (btn) {
    btn.classList.toggle('disabled', !ctx);
    btn.classList.toggle('glow', !!(ctx && ctx.glow));
    const use = btn.querySelector('use');
    if (use) use.setAttribute('href', '#' + (ctx ? ctx.icon : 'i-car'));
    setText($('btnContextLbl'), ctx ? (ctx.short || 'تفاعل') : 'تفاعل');
  }
}

function computeContext() {
  let ctx = null;
  if (state.mode !== 'playing' || state.gameOver || openSet.size) { setContext(null); return; }
  // 0) Mission offer at the golden start marker (competed against nearby POIs by distance)
  let offer = null, offerD = Infinity;
  if (!state.mission && state.missionIndex < MISSIONS.length) {
    const def = MISSIONS[state.missionIndex];
    const s = def.start;
    const d = Math.hypot(player.x - s.x, player.y - s.y);
    if (d <= s.r) {
      offerD = d;
      offer = { key: 'mission-' + state.missionIndex, short: 'ابدأ', icon: 'i-flag', label: `ابدأ المهمة: ${def.title}`, glow: true, action: () => offerMission(state.missionIndex) };
    }
  }
  const m = state.mission;
  const step = m ? m.def.steps[m.stepIndex] : null;
  // 1) The mission vehicle you are asked to enter takes priority over POIs
  if (step && step.type === 'enterVehicle' && !player.car) {
    const v = findVehicleByTag(m.vehicleTag);
    const range = Math.max(84, (step.radius || 40) + 34);
    if (v && Math.hypot(player.x - v.x, player.y - v.y) <= range) {
      ctx = { key: 'mcar-' + v.id, short: 'اركب', icon: 'i-car', label: `اركب ${v.spec.name}`, glow: true, action: () => enterVehicle(v) };
    }
  }
  if (player.car) {
    // In a vehicle: garage or mission offer are the only POIs available; otherwise offer exit.
    let garage = null, garageD = Infinity;
    if (!ctx) {
      const g = POI.garage;
      garageD = Math.hypot(player.x - g.x, player.y - g.y);
      const needs = state.wanted > 0 || player.car.hp < player.car.maxHp - 0.5;
      if (garageD <= g.r + 26 && needs) garage = poiContext(g);
    }
    if (!ctx && garage && (!offer || garageD <= offerD)) ctx = garage;
    else if (!ctx && offer) ctx = offer;
    else if (!ctx && garage) ctx = garage;
    if (!ctx) {
      ctx = { key: 'exit-' + player.car.id, short: 'انزل', icon: 'i-exit', label: 'انزل من السيارة', action: () => exitVehicle() };
    }
  } else if (!ctx) {
    let foot = null, footD = Infinity;
    const hit = nearestPOI(0);
    if (hit) { foot = poiContext(hit.poi); footD = hit.d; }
    if (!foot) {
      const v = nearestEnterableVehicle(78);
      if (v) {
        foot = { key: 'enter-' + v.id, short: 'اركب', icon: 'i-car', label: `اركب ${v.spec.name}`, action: () => enterVehicle(v) };
        footD = Math.hypot(player.x - v.x, player.y - v.y);
      }
    }
    if (offer && (!foot || offerD <= footD)) ctx = offer;
    else if (foot) ctx = foot;
    else if (offer) ctx = offer;
  }
  setContext(ctx);
}

function doContext() {
  if (state.mode !== 'playing' || state.gameOver || openSet.size) return;
  if (!state.context || typeof state.context.action !== 'function') return;
  audio.unlock();
  const act = state.context.action;
  act();
  state.lastPromptKey = '';
  computeContext();
}

/* ----------------------------- POI services ----------------------------- */
function eatBurger() {
  if (state.health >= state.maxHealth - 0.5) {
    toast('أنت مشبع تمامًا', 'صحتك كاملة — لا حاجة لبرغر إضافي', 'info', 'i-heart');
    audio.sfx('empty', 0.6);
    return;
  }
  if (state.cash < 25) {
    toast('نقودك لا تكفي', 'وجبة برغر تايد بـ $25', 'warn', 'i-heart');
    audio.sfx('empty', 0.7);
    return;
  }
  state.cash -= 25; state.stats.spent += 25;
  const before = state.health;
  state.health = Math.min(state.maxHealth, state.health + 40);
  audio.sfx('heal', 0.85); audio.sfx('cash', 0.55); haptic(14);
  worldText(`+${Math.round(state.health - before)} صحة`, player.x, player.y - 30, '#4dffb8', 16);
  toast('برغر تايد', `وجبة لذيذة · +${Math.round(state.health - before)} صحة · -$25`, 'good', 'i-heart');
  updateHUD();
}

function hospitalHeal() {
  if (state.health >= state.maxHealth - 0.5) {
    toast('صحتك كاملة', 'لا حاجة إلى علاج الآن', 'info', 'i-heart');
    audio.sfx('empty', 0.6);
    return;
  }
  const fee = Math.min(80, Math.floor(state.cash));
  state.cash -= fee; state.stats.spent += fee;
  const before = state.health;
  state.health = state.maxHealth;
  audio.sfx('heal', 0.9); haptic(20);
  flashScreen();
  worldText(`+${Math.round(state.health - before)} صحة`, player.x, player.y - 30, '#4dffb8', 16);
  toast('مستشفى سانت لوسي', `عادت صحتك بالكامل${fee > 0 ? ` · -$${fee}` : ' · علاج طارئ مجاني'}`, 'good', 'i-heart');
  updateHUD();
}

function garageService() {
  const car = player.car;
  const needs = state.wanted > 0 || (car && car.hp < car.maxHp - 0.5);
  if (!needs) {
    toast('سيارتك بحالة ممتازة', 'لا إصلاح ولا رشّ مطلوب الآن', 'info', 'i-car');
    audio.sfx('empty', 0.6);
    return;
  }
  if (state.cash < 150) {
    toast('نقودك لا تكفي', 'خدمة ورشة كروم بـ $150', 'warn', 'i-car');
    audio.sfx('empty', 0.7);
    return;
  }
  state.cash -= 150; state.stats.spent += 150;
  if (car) { car.hp = car.maxHp; car.hitFlash = 0; car.smokeT = 0; }
  const hadWanted = state.wanted > 0;
  if (hadWanted) setWanted(0);
  audio.sfx('garage', 0.9); audio.sfx('cash', 0.6); haptic(22);
  if (car) {
    addParticles('ring', car.x, car.y, 1, { color: '#38e8ff', size: 46, life: 0.6, speed: 0 });
    addParticles('spark', car.x, car.y, 12, { colors: ['#38e8ff', '#ff5aa5', '#fff'], speed: 160, life: 0.5, size: 2, jitter: 20 });
    worldText('إصلاح كامل + رشّة نيون', car.x, car.y - 40, '#38e8ff', 16);
  }
  toast('ورشة كروم', `تم الإصلاح والرشّ${hadWanted ? ' واختفيت عن أعين الشرطة' : ''} · -$150`, 'good', 'i-car');
  updateHUD();
}

function safehouseRest() {
  const beforeH = state.health;
  state.health = state.maxHealth;
  const hadWanted = state.wanted > 0;
  if (hadWanted) setWanted(0);
  state.armor = Math.max(state.armor, 0);
  audio.sfx('heal', 0.7);
  const saved = saveGame(true);
  addParticles('ring', player.x, player.y, 1, { color: '#4dffb8', size: 44, life: 0.55, speed: 0 });
  const healed = Math.round(state.health - beforeH);
  const sub = saved ? 'استرحت واستعدت صحتك · تم حفظ اللعبة' : (state.mission ? 'استرحت واستعدت صحتك · لا حفظ أثناء المهمة' : 'استرحت واستعدت صحتك');
  toast('فيلا روز — المخبأ الآمن', healed > 0 ? `${sub}` : sub, 'good', 'i-flag');
  updateContinueButton();
  updateHUD();
}

/* ==========================================================================
   GAME UPDATE LOOP
   ========================================================================== */
function updateGame(dt) {
  state.time += dt;
  state.stats.playTime += dt;
  state.hour = (state.hour + dt * (24 / 1080)) % 24;
  state.night = nightAmount(state.hour);
  updateTimers(dt);
  updateMouseAim();
  if (player.car) updatePlayerCar(dt); else updatePlayerFoot(dt);
  if (state.gameOver) return;
  updateTraffic(dt);
  updatePeds(dt);
  updateEnemies(dt);
  updateCops(dt);
  if (state.gameOver) return;
  updateWanted(dt);
  updateBullets(dt);
  updateParticles(dt);
  resolveVehicleCollisions();
  cleanupWrecks(dt);
  updateMission(dt);
  checkCollectibles();
  updateCamera(dt);
  updateDistrict();
  computeContext();
  updateLiveAudio(dt);
  state.autoSaveT += dt;
  if (state.autoSaveT >= 22) {
    state.autoSaveT = 0;
    if (!state.mission && !state.gameOver && state.health > 0) saveGame(true);
  }
}

/* ==========================================================================
   HUD, MINIMAP, DISTRICT BANNER
   ========================================================================== */
let wantedStarEls = [];

function initStars() {
  const wrap = $('wantedStars');
  if (!wrap) return;
  if (!wrap.childElementCount) wrap.innerHTML = '<svg><use href="#i-star"/></svg>'.repeat(5);
  wantedStarEls = Array.from(wrap.children);
}

function updateDistrict(force = false) {
  const d = districtAt(player.x, player.y);
  if (!d) return;
  if (!force && d.id === state.districtId) return;
  state.districtId = d.id;
  setText($('minimapDistrict'), d.name);
  setText($('districtBannerName'), d.name);
  const banner = $('districtBanner');
  if (banner) {
    banner.classList.remove('show');
    void banner.offsetWidth;
    banner.classList.add('show');
  }
  if (state._bannerTO) clearTimeout(state._bannerTO);
  state._bannerTO = setTimeout(() => {
    const b = $('districtBanner');
    if (b) b.classList.remove('show');
    state._bannerTO = 0;
  }, 2900);
}

function fmtCash(v) {
  const n = Math.max(0, Math.round(v));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function updateHUD() {
  if (state.mode !== 'playing') return;
  const inCar = !!player.car;
  const car = player.car;

  setText($('cashValue'), fmtCash(state.cash));
  const clock = fmtClock(state.hour);
  setText($('clockValue'), clock);
  setText($('minimapTime'), clock);
  setText($('clockPhase'), dayPhase(state.hour));

  const hp = clamp(state.health, 0, state.maxHealth);
  setWidth($('healthBarFill'), (hp / state.maxHealth) * 100);
  setText($('healthText'), String(Math.round(hp)));
  setWidth($('armorBarFill'), clamp(state.armor, 0, 100));
  setText($('armorText'), String(Math.round(state.armor)));

  // Wanted stars
  const w = state.wanted;
  for (let i = 0; i < wantedStarEls.length; i++) {
    const on = i < w;
    wantedStarEls[i].classList.toggle('on', on);
    wantedStarEls[i].classList.toggle('flash', on && state.evading && (w - i) >= 1);
  }
  const hint = $('wantedHint');
  let hintText = '';
  if (w > 0) {
    if (state.evading) hintText = `اختفِ ${Math.max(0, Math.ceil(state.evadeDelay - state.evadeTimer))} ث`;
    else if (state.bustTimer > 0.35) hintText = 'الشرطة تحاصرك!';
    else hintText = 'الشرطة تطاردك';
  }
  setText(hint, hintText);
  if (hint) hint.classList.toggle('evading', w > 0 && state.evading);
  const fxW = $('fxWanted'); if (fxW) fxW.classList.toggle('show', w > 0);
  const mmBtn = $('minimapBtn'); if (mmBtn) mmBtn.classList.toggle('wanted', w > 0);

  // Speed / vehicle cluster
  const kmh = Math.round((inCar ? Math.abs(car.speed) : player.speed) * 0.34);
  setText($('speedValue'), String(kmh));
  setText($('speedInlineValue'), String(kmh));
  const dc = $('driveCluster'); if (dc) dc.classList.toggle('hidden', !inCar);
  const si = $('speedInline'); if (si) si.classList.toggle('hidden', !inCar);
  setText($('carInlineName'), inCar ? car.spec.name : '—');
  setText($('carName'), inCar ? car.spec.name : '—');
  if (inCar) setText($('carHealthTxt'), `المحرّك ${Math.max(0, Math.round((car.hp / car.maxHp) * 100))}%`);

  // Weapon
  const wid = state.weapon, wdef = WEAPONS[wid], wst = state.weapons[wid] || { mag: 0, reserve: 0 };
  setText($('weaponName'), wdef.name);
  setText($('ammoMag'), String(wst.mag));
  setText($('ammoReserve'), String(wst.reserve));
  setText($('btnWeaponLbl'), wdef.name);
  const wh = $('weaponHud');
  if (wh) wh.classList.toggle('low', wst.mag <= Math.max(1, Math.floor(wdef.magSize * 0.25)));
  let rhText = '';
  if (state.reloadTimer > 0) rhText = 'تعبئة…';
  else if (wst.mag === 0 && wst.reserve === 0) rhText = 'فارغ';
  setText($('reloadHint'), rhText);

  const spLbl = $('btnSprint') ? $('btnSprint').querySelector('span') : null;
  if (spLbl) setText(spLbl, inCar ? 'دريفت' : 'عدو');

  // Mission tracker
  const tracker = $('missionTracker');
  const kickerEl = $('missionKicker'), titleEl = $('missionTitle'), objEl = $('missionObjective');
  const distEl = $('missionDistance'), timerEl = $('missionTimer'), progEl = $('missionProgressFill');
  const m = state.mission;
  if (m) {
    if (tracker) tracker.classList.add('active');
    const step = m.def.steps[m.stepIndex];
    let objText = step ? step.label : '';
    let distPx = 0, timerText = '', progress = 0;
    if (step) {
      const totalSteps = m.def.steps.length;
      const baseProg = (m.stepIndex + (step.type === 'elapsed' ? 0 : 0)) / totalSteps * 100;
      if (step.type === 'enterVehicle') {
        const v = findVehicleByTag(m.vehicleTag);
        distPx = v ? Math.hypot(v.x - player.x, v.y - player.y) : 0;
        progress = baseProg;
      } else if (step.type === 'goto') {
        distPx = Math.hypot(step.x - player.x, step.y - player.y);
        if (player.car) objText += ' · بالسيارة';
        progress = baseProg;
      } else if (step.type === 'driveTo') {
        if (step.needMissionVehicle) {
          const v = findVehicleByTag(m.vehicleTag);
          if (v && player.car !== v) {
            objText = 'عد إلى فان هافانا ثم وصّله إلى مستودع الميناء';
            distPx = Math.hypot(v.x - player.x, v.y - player.y);
          } else {
            objText = step.label;
            distPx = Math.hypot(step.x - player.x, step.y - player.y);
          }
        } else {
          objText = step.inVehicle && !player.car ? step.label + ' · يجب أن تكون داخل سيارة' : step.label;
          distPx = Math.hypot(step.x - player.x, step.y - player.y);
        }
        progress = baseProg;
      } else if (step.type === 'eliminate') {
        const total = Math.max(1, state.enemies.length || (step.spawnAt.offsets ? step.spawnAt.offsets.length : 1));
        const alive = state.enemies.reduce((n, e) => n + (e.dead ? 0 : 1), 0);
        objText = `${step.label} · متبقٍ ${alive}`;
        let nearest = null, nd = Infinity;
        for (const e of state.enemies) {
          if (e.dead) continue;
          const d = Math.hypot(e.x - player.x, e.y - player.y);
          if (d < nd) { nd = d; nearest = e; }
        }
        distPx = nearest ? nd : Math.hypot(step.spawnAt.x - player.x, step.spawnAt.y - player.y);
        progress = ((m.stepIndex + (total - alive) / total) / totalSteps) * 100;
      } else if (step.type === 'race') {
        const r = m.race;
        const inRaceCar = player.car && player.car.tag === m.vehicleTag;
        const idx = r ? r.idx : 0;
        if (!r || !r.started) {
          objText = inRaceCar ? 'انتظر إشارة الانطلاق…' : 'اركب سيارة السباق لبدء العدّ';
          const v = findVehicleByTag(m.vehicleTag);
          distPx = v ? Math.hypot(v.x - player.x, v.y - player.y) : 0;
        } else {
          objText = `اعبر البوابة ${idx + 1} من ${r.total}`;
          const cp = step.checkpoints[idx];
          distPx = cp ? Math.hypot(cp[0] - player.x, cp[1] - player.y) : 0;
          timerText = fmtTime(Math.ceil(r.timeLeft));
        }
        progress = ((m.stepIndex + (idx / Math.max(1, step.checkpoints.length))) / totalSteps) * 100;
      }
      if (step.type !== 'race') timerText = '';
    }
    setText(kickerEl, m.def.kicker);
    setText(titleEl, m.def.title);
    setText(objEl, objText);
    setText(distEl, fmtDist(distPx));
    setText(timerEl, timerText);
    setWidth(progEl, clamp(progress, 0, 100));
  } else if (state.missionIndex < MISSIONS.length) {
    if (tracker) tracker.classList.remove('active');
    const def = MISSIONS[state.missionIndex];
    const s = def.start;
    setText(kickerEl, 'المهمة التالية');
    setText(titleEl, def.title);
    setText(objEl, 'توجّه إلى العلامة الذهبية واضغط زر التفاعل لبدء المهمة');
    setText(distEl, fmtDist(Math.hypot(s.x - player.x, s.y - player.y)));
    setText(timerEl, '');
    setWidth(progEl, 0);
  } else {
    if (tracker) tracker.classList.remove('active');
    setText(kickerEl, 'وضع الحرية');
    setText(titleEl, 'المدينة لك الآن');
    setText(objEl, `استكشف أوشن سيتي واجمع أقراص النيون (${state.found.size}/${COLLECTIBLES.length})`);
    setText(distEl, state.waypoint ? fmtDist(Math.hypot(state.waypoint.x - player.x, state.waypoint.y - player.y)) : '∞');
    setText(timerEl, '');
    setWidth(progEl, (state.found.size / COLLECTIBLES.length) * 100);
  }
}

function renderMinimap() {
  const cv = minimapCanvas;
  if (!cv) return;
  const W = cv.width;
  drawMinimap(minimapCtx, W, {
    px: player.x, py: player.y, angle: player.angle, wanted: state.wanted,
    collectibles: COLLECTIBLES.filter((c) => !state.found.has(c.id)),
    enemies: state.enemies.filter((e) => !e.dead),
    cops: state.cops.filter((c) => !c.destroyed && !c.leaving),
    start: (!state.mission && state.missionIndex < MISSIONS.length) ? MISSIONS[state.missionIndex].start : null,
    waypoint: state.waypoint,
    objective: getPrimaryObjective(),
  }, world);
}

/* ==========================================================================
   GAME RENDERING
   ========================================================================== */
function renderGame(t, dt) {
  const ctx = gameCtx;
  const W = view.w, H = view.h;
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.fillStyle = '#0b0d18';
  ctx.fillRect(0, 0, W, H);

  const shake = cam.shake;
  const shx = shake > 0.05 ? (Math.random() - 0.5) * shake : 0;
  const shy = shake > 0.05 ? (Math.random() - 0.5) * shake : 0;
  const halfW = W / (2 * cam.zoom), halfH = H / (2 * cam.zoom);
  const v = { x0: cam.x - halfW - 90, x1: cam.x + halfW + 90, y0: cam.y - halfH - 90, y1: cam.y + halfH + 90 };
  const night = state.night;

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.translate(-(cam.x + shx), -(cam.y + shy));

  // Ground, roads, buildings
  drawGround(ctx, world, v, t);
  drawStructures(ctx, world, v, t, night);

  // Skid marks
  if (state.skids.length) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 5;
    for (const sk of state.skids) {
      if (sk.x1 < v.x0 || sk.x1 > v.x1 || sk.y1 < v.y0 || sk.y1 > v.y1) continue;
      const a = clamp(sk.life / sk.max, 0, 1) * 0.42;
      ctx.strokeStyle = `rgba(6,6,12,${a})`;
      ctx.beginPath(); ctx.moveTo(sk.x1, sk.y1); ctx.lineTo(sk.x2, sk.y2); ctx.stroke();
    }
    ctx.restore();
  }

  // Collectibles
  for (const c of COLLECTIBLES) {
    if (state.found.has(c.id)) continue;
    if (c.x < v.x0 - 120 || c.x > v.x1 + 120 || c.y < v.y0 - 120 || c.y > v.y1 + 120) continue;
    drawCollectible(ctx, c, t);
  }

  // Waypoint
  if (state.waypoint) {
    const wp = state.waypoint;
    if (wp.x > v.x0 && wp.x < v.x1 && wp.y > v.y0 && wp.y < v.y1) drawWaypointMarker(ctx, wp.x, wp.y, t);
  }

  // Mission markers
  if (!state.mission && state.missionIndex < MISSIONS.length) {
    const s = MISSIONS[state.missionIndex].start;
    if (s.x > v.x0 - 120 && s.x < v.x1 + 120 && s.y > v.y0 - 120 && s.y < v.y1 + 120) {
      drawStartMarker(ctx, s.x, s.y, t);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,209,102,.28)'; ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 18;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  const m = state.mission;
  if (m) {
    const step = m.def.steps[m.stepIndex];
    if (step) {
      if (step.type === 'enterVehicle') {
        const mv = findVehicleByTag(m.vehicleTag);
        if (mv) drawObjectiveMarker(ctx, mv.x, mv.y, t, '#38e8ff', 26);
      } else if (step.type === 'goto' || step.type === 'driveTo') {
        const mv = step.needMissionVehicle ? findVehicleByTag(m.vehicleTag) : null;
        const notInMv = mv && player.car !== mv;
        if (notInMv) drawObjectiveMarker(ctx, mv.x, mv.y, t, '#38e8ff', 26);
        drawObjectiveMarker(ctx, step.x, step.y, t, '#ffd166', clamp(step.r * 0.42, 26, 56), { noDiamond: !!notInMv });
        ctx.save();
        ctx.strokeStyle = notInMv ? 'rgba(255,209,102,.2)' : 'rgba(255,209,102,.4)';
        ctx.lineWidth = 3; ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 22;
        ctx.beginPath(); ctx.arc(step.x, step.y, step.r, 0, TAU); ctx.stroke();
        ctx.restore();
      } else if (step.type === 'eliminate') {
        for (const e of state.enemies) if (!e.dead) drawEnemyRing(ctx, e.x, e.y, t);
        const obj = getPrimaryObjective();
        if (obj) drawObjectiveMarker(ctx, obj.x, obj.y, t, '#ff5b6e', 24, { noDiamond: true });
      } else if (step.type === 'race') {
        const r = m.race;
        const idx = r ? r.idx : 0;
        const rad = step.radius || 62;
        for (let i = Math.max(0, idx); i < step.checkpoints.length; i++) {
          if (i > idx + 2) break;
          const cp = step.checkpoints[i];
          drawCheckpoint(ctx, cp[0], cp[1], t, rad, i === idx ? 'next' : 'upcoming');
        }
        const obj = getPrimaryObjective();
        if (r && !r.started && obj && obj.kind === 'vehicle') drawObjectiveMarker(ctx, obj.x, obj.y, t, '#38e8ff', 26);
      }
    }
  }

  // Cash pickups dropped by enemies
  for (const p of state.pickups) {
    if (p.x < v.x0 - 40 || p.x > v.x1 + 40 || p.y < v.y0 - 40 || p.y > v.y1 + 40) continue;
    const bob = Math.sin(p.bob || 0) * 2.4;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, TAU); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#2b1a08'; ctx.font = '900 9px Orbitron, Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('$', 0, 0.5);
    ctx.restore();
  }

  // Vehicles, cops, player car
  const inViewV = (veh) => veh.x > v.x0 - 140 && veh.x < v.x1 + 140 && veh.y > v.y0 - 140 && veh.y < v.y1 + 140;
  for (const veh of vehicles) {
    if (veh === player.car || !inViewV(veh)) continue;
    drawVehicle(ctx, veh, t, night, { braking: !!veh.brake });
  }
  for (const c of state.cops) {
    if (!inViewV(c)) continue;
    drawVehicle(ctx, c, t, night, { braking: !!c.brake });
  }
  if (player.car && inViewV(player.car)) {
    drawVehicle(ctx, player.car, t, night, { braking: !!player.car.brake || !!input.handKey || input.touchSprint });
  }

  // Peds, enemies, player on foot
  for (const p of peds) {
    if (p.x < v.x0 - 40 || p.x > v.x1 + 40 || p.y < v.y0 - 40 || p.y > v.y1 + 40) continue;
    drawPerson(ctx, p, t, 'ped');
  }
  for (const e of state.enemies) {
    if (e.x < v.x0 - 50 || e.x > v.x1 + 50 || e.y < v.y0 - 50 || e.y > v.y1 + 50) continue;
    drawPerson(ctx, e, t, 'enemy');
  }
  if (!player.car) drawPerson(ctx, player, t, 'player');

  // Overhead props, trees & lamp lights
  drawOverhead(ctx, world, v, t, night);
  drawLights(ctx, world, v, t, night);

  // Effects
  drawParticles(ctx, state.particles);
  drawBullets(ctx, state.bullets);
  drawFloatingTexts(ctx, state.texts);
  ctx.restore();

  // Minimap (throttled)
  state.mmT = (state.mmT || 0) - dt;
  if (state.mmT <= 0) {
    state.mmT = 0.05;
    renderMinimap();
  }
}

/* ==========================================================================
   MENU BACKGROUND — procedural synthwave sunset over Ocean City
   ========================================================================== */
const menuArt = { stars: [], buildings: [], palms: [] };

function hash01(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function initMenuArt() {
  let seed = 202606;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  menuArt.stars = [];
  for (let i = 0; i < 150; i++) {
    menuArt.stars.push({ x: rnd(), y: rnd() * 0.62, r: 0.7 + rnd() * 1.8, p: rnd() * TAU, s: 0.6 + rnd() * 2.4 });
  }
  menuArt.buildings = [];
  let bx = -0.04;
  while (bx < 1.04) {
    const bw = 0.022 + rnd() * 0.048;
    const bh = 0.045 + rnd() * rnd() * 0.2;
    menuArt.buildings.push({ x: bx, w: bw, h: bh, lit: rnd(), tint: rnd(), seed: rnd() * 999 });
    bx += bw + 0.002 + rnd() * 0.012;
  }
}

function drawMenuPalm(ctx, x, baseY, H, lean, t, flip = 1) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(flip, 1);
  const sway = Math.sin(t * 0.8 + x * 0.013) * 0.03;
  ctx.rotate(lean + sway);
  // trunk
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#05040d';
  ctx.lineWidth = Math.max(3, H * 0.052);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(H * 0.09, -H * 0.52, H * 0.02, -H); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,95,175,.24)';
  ctx.lineWidth = Math.max(1, H * 0.012);
  ctx.beginPath(); ctx.moveTo(H * 0.02, 0); ctx.quadraticCurveTo(H * 0.11, -H * 0.52, H * 0.04, -H); ctx.stroke();
  // fronds
  const fx = H * 0.02, fy = -H;
  const angs = [-2.95, -2.55, -2.12, -1.72, -1.25, -0.85, -0.42, -0.05, 0.38, 0.82];
  for (let i = 0; i < angs.length; i++) {
    const a = angs[i];
    const len = H * (0.3 + 0.12 * hash01(a * 17 + H));
    const droop = H * 0.17 * (0.7 + 0.5 * hash01(a * 5.1));
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(a + Math.sin(t * 1.1 + i) * 0.028);
    ctx.strokeStyle = '#05040d';
    ctx.lineWidth = Math.max(2, H * 0.035);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.55, -H * 0.07, len, droop); ctx.stroke();
    ctx.lineWidth = Math.max(1.5, H * 0.017);
    for (let k = 1; k <= 4; k++) {
      const u = k / 5;
      const qx = len * (u * 0.62 + u * u * 0.38);
      const qy = (-H * 0.07 * 2 * u * (1 - u)) + droop * u * u;
      ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx + len * 0.11, qy + H * 0.085); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx + len * 0.05, qy - H * 0.03); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

function renderMenu(dt) {
  const ctx = menuCtx;
  const w = view.w, h = view.h;
  if (!ctx || !w || !h) return;
  const dpr = view.menuDpr || 1;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const t = state.menuT;
  const wide = w > 900;
  const horizon = Math.round(h * 0.6);
  const sunX = wide ? w * 0.265 : w * 0.5;
  const sunY = horizon - Math.min(w, h) * (wide ? 0.075 : 0.055);
  const sunR = Math.min(w, h) * (wide ? 0.165 : 0.14);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#060414');
  sky.addColorStop(0.42, '#1a0d3a');
  sky.addColorStop(0.76, '#57186b');
  sky.addColorStop(1, '#ff5f5a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon + 1);

  // Stars
  for (const s of menuArt.stars) {
    const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
    ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
    ctx.fillRect(s.x * w, s.y * h, s.r, s.r);
  }

  // Sun glow
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.7);
  glow.addColorStop(0, 'rgba(255,110,150,.42)');
  glow.addColorStop(0.5, 'rgba(255,90,140,.16)');
  glow.addColorStop(1, 'rgba(255,90,140,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - sunR * 2.8, sunY - sunR * 2.8, sunR * 5.6, sunR * 5.6);
  ctx.restore();

  // Sun disc with slats (clipped above horizon)
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, w, horizon); ctx.clip();
  ctx.save();
  ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, TAU); ctx.clip();
  const sg = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
  sg.addColorStop(0, '#fff3a6');
  sg.addColorStop(0.32, '#ffb347');
  sg.addColorStop(0.64, '#ff4d8d');
  sg.addColorStop(1, '#a12dff');
  ctx.fillStyle = sg;
  ctx.fillRect(sunX - sunR, sunY - sunR, sunR * 2, sunR * 2);
  // horizontal slats cutting the lower half
  for (let i = 0; i < 9; i++) {
    const yy = sunY - sunR * 0.02 + i * (sunR * 1.08 / 9);
    const hh = sunR * 0.03 + i * sunR * 0.013;
    ctx.fillStyle = `rgba(20,9,46,${0.72 + i * 0.02})`;
    ctx.fillRect(sunX - sunR, yy, sunR * 2, hh);
  }
  ctx.restore();
  ctx.restore();

  // Ground / ocean
  const ground = ctx.createLinearGradient(0, horizon, 0, h);
  ground.addColorStop(0, '#2a0e4d');
  ground.addColorStop(0.3, '#170a34');
  ground.addColorStop(1, '#070512');
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, w, h - horizon);

  // Perspective grid
  const gvx = sunX;
  const vg = ctx.createLinearGradient(0, horizon, 0, h);
  vg.addColorStop(0, 'rgba(255,70,170,0)');
  vg.addColorStop(0.22, 'rgba(255,70,170,.28)');
  vg.addColorStop(0.62, 'rgba(190,70,220,.36)');
  vg.addColorStop(1, 'rgba(56,232,255,.5)');
  ctx.save();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = vg;
  ctx.beginPath();
  for (let k = -16; k <= 16; k++) {
    ctx.moveTo(gvx + k * 6, horizon);
    ctx.lineTo(gvx + k * w * 0.088, h);
  }
  ctx.stroke();
  const frac = (t * 0.42) % 1;
  for (let i = 0; i < 18; i++) {
    const k = (i + frac) / 18;
    const y = horizon + Math.pow(k, 2.15) * (h - horizon) * 1.04;
    ctx.strokeStyle = `rgba(255,90,190,${(0.07 + k * 0.42).toFixed(3)})`;
    ctx.lineWidth = 0.8 + k * 1.8;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.restore();

  // Sun reflection shimmer on the ground
  for (let i = 0; i < 18; i++) {
    const yy = horizon + 7 + i * i * 1.35;
    if (yy > h) break;
    const ww = sunR * (0.22 + i * 0.09) * (0.85 + 0.15 * Math.sin(t * 2 + i * 0.9));
    const a = Math.max(0, 0.44 - i * 0.023);
    ctx.fillStyle = `rgba(255,132,164,${a.toFixed(3)})`;
    ctx.fillRect(sunX - ww / 2 + Math.sin(t * 1.4 + i * 1.3) * 5, yy, ww, 1.6 + i * 0.32);
  }

  // City skyline silhouette
  for (let bi = 0; bi < menuArt.buildings.length; bi++) {
    const b = menuArt.buildings[bi];
    const bx = b.x * w, bw = b.w * w, bh = b.h * h;
    const top = horizon - bh;
    ctx.fillStyle = bi % 3 === 0 ? '#0d0722' : bi % 3 === 1 ? '#120a2c' : '#0a061c';
    ctx.fillRect(bx, top, bw, bh + 2);
    // neon roof edge
    if (bi % 4 === 0) {
      ctx.fillStyle = b.tint > 0.5 ? 'rgba(56,232,255,.55)' : 'rgba(255,80,170,.55)';
      ctx.fillRect(bx, top, bw, 1.5);
    }
    // windows
    const cellW = 9, cellH = 11;
    const cols = Math.floor((bw - 6) / cellW), rows = Math.floor((bh - 8) / cellH);
    if (cols <= 0 || rows <= 0) continue;
    const maxRows = Math.min(rows, 12);
    for (let r = 0; r < maxRows; r++) {
      for (let c = 0; c < cols; c++) {
        const hsh = hash01(b.seed + r * 13.7 + c * 7.3);
        if (hsh < 0.52) continue;
        const flick = 0.6 + 0.4 * Math.sin(t * (0.6 + hsh) + hsh * 30);
        const col = hsh > 0.86 ? '56,232,255' : hsh > 0.72 ? '255,90,170' : '255,205,120';
        ctx.fillStyle = `rgba(${col},${(0.28 + (hsh - 0.52) * 0.9 * flick).toFixed(3)})`;
        ctx.fillRect(bx + 4 + c * cellW, top + 6 + r * cellH, 4.5, 5.5);
      }
    }
  }

  // Horizon neon line
  const hl = ctx.createLinearGradient(0, 0, w, 0);
  hl.addColorStop(0, 'rgba(56,232,255,.08)');
  hl.addColorStop(0.22, 'rgba(255,90,190,.85)');
  hl.addColorStop(0.5, 'rgba(255,205,130,.9)');
  hl.addColorStop(0.78, 'rgba(255,90,190,.85)');
  hl.addColorStop(1, 'rgba(56,232,255,.08)');
  ctx.strokeStyle = hl;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, horizon); ctx.lineTo(w, horizon); ctx.stroke();

  // Foreground palms
  if (wide) {
    drawMenuPalm(ctx, w * 0.035, h * 0.95, h * 0.62, -0.08, t, 1);
    drawMenuPalm(ctx, w * 0.435, h * 0.79, h * 0.36, 0.1, t + 1.7, -1);
  } else {
    drawMenuPalm(ctx, w * 0.1, h * 0.66, h * 0.3, -0.06, t, 1);
    drawMenuPalm(ctx, w * 0.93, h * 0.66, h * 0.26, 0.08, t + 2, -1);
  }

  // Soft vignette at the edges
  const vg2 = ctx.createRadialGradient(w * 0.45, h * 0.5, Math.min(w, h) * 0.25, w * 0.45, h * 0.5, Math.max(w, h) * 0.75);
  vg2.addColorStop(0, 'rgba(0,0,0,0)');
  vg2.addColorStop(1, 'rgba(3,2,12,.62)');
  ctx.fillStyle = vg2;
  ctx.fillRect(0, 0, w, h);
}

/* ==========================================================================
   INPUT, RESIZE & UI WIRING
   ========================================================================== */
function resetJoystickVisual() {
  input.joy.x = 0; input.joy.y = 0; input.joy.active = false; input.joy.id = null;
  const joy = $('joystick'); if (joy) joy.classList.remove('active');
  const knob = $('joyKnob'); if (knob) knob.style.transform = 'translate(0px, 0px)';
}

function clearInputState() {
  input.keys.clear();
  resetJoystickVisual();
  input.touchFire = false;
  input.touchSprint = false;
  input.fireKey = false;
  input.sprintKey = false;
  input.handKey = false;
  input.mouse.down = false;
  input.mouseFire = false;
  const sp = $('btnSprint'); if (sp) sp.classList.remove('on', 'pressed');
  const fb = $('btnFire'); if (fb) fb.classList.remove('pressed');
}

function resizeAll() {
  view.w = Math.max(320, window.innerWidth || 1280);
  view.h = Math.max(320, window.innerHeight || 720);
  const dpr = Math.min(window.devicePixelRatio || 1, settings.quality === 'low' ? 1.25 : 2);
  view.dpr = dpr;
  gameCanvas.width = Math.round(view.w * dpr);
  gameCanvas.height = Math.round(view.h * dpr);
  const mdpr = Math.min(window.devicePixelRatio || 1, 1.5);
  view.menuDpr = mdpr;
  menuCanvas.width = Math.round(view.w * mdpr);
  menuCanvas.height = Math.round(view.h * mdpr);
  const ms = Math.min(2, Math.max(1, Math.ceil(window.devicePixelRatio || 1)));
  const mmSize = 128 * ms;
  if (minimapCanvas.width !== mmSize) { minimapCanvas.width = mmSize; minimapCanvas.height = mmSize; }
  if (state.mode === 'playing') {
    clampCamera();
    renderMinimap();
    if (openSet.has('modalMap')) renderBigMap();
  }
}

function bindClick(id, fn) {
  const el = $(id);
  if (!el) return;
  el.addEventListener('click', (e) => {
    e.preventDefault();
    audio.unlock();
    fn(e);
  });
}

function bindHold(el, onDown, onUp) {
  if (!el) return;
  let pid = null;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.unlock();
    if (pid !== null) return;
    pid = e.pointerId;
    try { el.setPointerCapture(pid); } catch (err) { /* noop */ }
    el.classList.add('pressed');
    onDown(e);
  });
  const end = (e) => {
    if (pid === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== pid) return;
    pid = null;
    el.classList.remove('pressed');
    onUp(e);
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
  window.addEventListener('blur', () => { if (pid !== null) { pid = null; el.classList.remove('pressed'); onUp(); } });
}

function setupJoystick() {
  const joy = $('joystick');
  if (!joy) return;
  const knob = $('joyKnob');
  const base = joy.querySelector('.joystick-base');
  if (!base) return;
  const updateFromEvent = (e) => {
    const r = base.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const max = Math.max(24, r.width * 0.3);
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const len = Math.hypot(dx, dy);
    if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
    if (knob) knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    input.joy.x = clamp(dx / max, -1, 1);
    input.joy.y = clamp(dy / max, -1, 1);
  };
  joy.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    audio.unlock();
    if (input.joy.active) return;
    input.joy.active = true;
    input.joy.id = e.pointerId;
    joy.classList.add('active');
    try { joy.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    updateFromEvent(e);
  });
  joy.addEventListener('pointermove', (e) => {
    if (!input.joy.active || e.pointerId !== input.joy.id) return;
    e.preventDefault();
    updateFromEvent(e);
  });
  const end = (e) => {
    if (!input.joy.active) return;
    if (e && e.pointerId !== undefined && e.pointerId !== input.joy.id) return;
    resetJoystickVisual();
  };
  joy.addEventListener('pointerup', end);
  joy.addEventListener('pointercancel', end);
  joy.addEventListener('lostpointercapture', end);
}

function onKeyDown(e) {
  if (e.code === 'Escape') {
    if (state.mode === 'playing') {
      if (openSet.size) {
        const top = topModal();
        if (top && top !== 'gameOver') { e.preventDefault(); closeTopModal(); }
      } else {
        e.preventDefault();
        togglePhone();
      }
    }
    return;
  }
  if (state.mode !== 'playing' || state.gameOver || openSet.size) return;
  const code = e.code;
  if (code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' || code === 'Space' || code === 'Tab') e.preventDefault();
  audio.unlock();
  if (code === 'Tab') { if (!e.repeat) togglePhone(); return; }
  if (code === 'KeyE') { if (!e.repeat) doContext(); return; }
  if (code === 'KeyF') { input.fireKey = true; return; }
  if (code === 'KeyQ') { if (!e.repeat) cycleWeapon(); return; }
  if (code === 'KeyR') { if (!e.repeat) cycleRadio(); return; }
  if (code === 'KeyM') { if (!e.repeat) toggleMap(); return; }
  if (code === 'ShiftLeft' || code === 'ShiftRight') { input.sprintKey = true; return; }
  if (code === 'Space') { input.handKey = true; return; }
  input.keys.add(code);
}

function onKeyUp(e) {
  const code = e.code;
  input.keys.delete(code);
  if (code === 'KeyF') input.fireKey = false;
  if (code === 'ShiftLeft' || code === 'ShiftRight') input.sprintKey = false;
  if (code === 'Space') input.handKey = false;
}

function setupInput() {
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => { if (state.mode === 'playing') clearInputState(); });

  window.addEventListener('mousemove', (e) => {
    const m = input.mouse;
    const r = gameCanvas.getBoundingClientRect();
    m.sx = e.clientX - r.left;
    m.sy = e.clientY - r.top;
    if (state.mode === 'playing') m.active = true;
  });
  gameCanvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    if (state.mode === 'playing' && !openSet.size && !document.body.classList.contains('touch')) {
      input.mouse.down = true;
      audio.unlock();
    }
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 0) input.mouse.down = false; });
  gameCanvas.addEventListener('contextmenu', (e) => e.preventDefault());

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInputState();
      input.mouse.down = false;
      if (state.mode === 'playing') pauseAudioNow();
    }
  });

  setupJoystick();

  bindHold($('btnFire'), () => { input.touchFire = true; }, () => { input.touchFire = false; });
  bindHold($('btnSprint'), () => { input.touchSprint = true; $('btnSprint').classList.add('on'); }, () => { input.touchSprint = false; $('btnSprint').classList.remove('on'); });
  bindClick('btnWeapon', () => { if (state.mode === 'playing' && !openSet.size) cycleWeapon(); });
  bindClick('btnContext', () => doContext());

  bindClick('minimapBtn', () => toggleMap());
  bindClick('btnMap', () => toggleMap());
  bindClick('btnPhone', () => togglePhone());
  bindClick('radioPill', () => { if (state.mode === 'playing' && !openSet.size) cycleRadio(); });

  // Mobile touch class detection
  if (isTouchDevice()) document.body.classList.add('touch');
  window.addEventListener('touchstart', () => {
    if (!document.body.classList.contains('touch')) document.body.classList.add('touch');
  }, { passive: true });

  window.addEventListener('resize', resizeAll);
  window.addEventListener('orientationchange', () => setTimeout(resizeAll, 120));
}

function setupUI() {
  bindClick('btnNew', () => startNewGame());
  bindClick('btnContinue', () => continueGame());
  bindClick('btnHow', () => { audio.sfx('click', 0.6); openModal('modalHelp'); });
  bindClick('btnSettings', () => { audio.sfx('click', 0.6); openModal('modalSettings'); });
  bindClick('menuSoundBtn', () => toggleSoundFromMenu());

  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.close;
      if (closeModal(id) && id !== 'modalPhone') audio.sfx('click', 0.6);
    });
  });

  // Toggle switches (settings modal + phone settings tab)
  document.querySelectorAll('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle;
      if (!(key in settings)) return;
      audio.unlock();
      settings[key] = !settings[key];
      saveSettings();
      applySettings();
      audio.sfx('click', 0.6);
      if (key === 'music' && settings.music) { audio.setStation(state.radioIdx); audio.sfx('star', 0.5); }
    });
  });

  // Quality segmented controls
  document.querySelectorAll('[data-quality]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.quality === 'low' ? 'low' : 'high';
      if (settings.quality === q) return;
      settings.quality = q;
      saveSettings();
      applySettings();
      resizeAll();
      audio.unlock();
      audio.sfx('click', 0.6);
      toast('جودة الرسم', q === 'low' ? 'اقتصادية — أداء أسرع واستهلاك أقل' : 'عالية — تفاصيل ونيون أكثر', 'info', 'i-settings');
    });
  });

  // Phone tabs and buttons
  document.querySelectorAll('.phone-tabs button').forEach((b) => {
    b.addEventListener('click', () => { switchPhoneTab(b.dataset.ptab); audio.sfx('ui', 0.6); });
  });
  bindClick('btnResumeFromPhone', () => closeModal('modalPhone'));
  bindClick('btnSaveGame', () => {
    const ok = saveGame(false);
    if (ok) { renderPhone(); audio.sfx('cash', 0.6); }
  });
  bindClick('btnReloadSave', () => { loadFromSave(); });
  bindClick('btnQuitToMenu', () => { quitToMenu(); });

  // Shop
  const shopItems = $('shopItems');
  if (shopItems) {
    shopItems.addEventListener('click', (e) => {
      const btn = e.target.closest ? e.target.closest('[data-shop-item]') : null;
      if (!btn || btn.disabled) return;
      audio.unlock();
      buyShopItem(btn.dataset.shopItem);
    });
  }

  // Story
  bindClick('storyBtn', () => { audio.sfx('click', 0.6); storyChoose(true); });
  bindClick('storyBtn2', () => { audio.sfx('click', 0.6); storyChoose(false); });

  // Game over
  bindClick('goBtn', () => { if (state.gameOver) respawnPlayer(state.failKind); });

  // Backdrop clicks close reversible modals
  for (const id of ['modalHelp', 'modalSettings', 'modalPhone', 'modalShop', 'modalMap']) {
    const el = $(id);
    if (!el) continue;
    el.addEventListener('click', (e) => { if (e.target === el) { closeModal(id); audio.sfx('click', 0.5); } });
  }

  // Big map: click to set a custom waypoint
  const bm = $('bigMap');
  if (bm) {
    bm.addEventListener('click', (e) => {
      if (!openSet.has('modalMap')) return;
      const p = bigMapPoint(bm, e.clientX, e.clientY);
      if (!p || !p.inside) return;
      const x = clamp(p.x, 60, CFG.WORLD_W - 60);
      const y = clamp(p.y, 60, CFG.WORLD_H - 60);
      state.waypoint = { x, y };
      audio.sfx('pickup', 0.7);
      toast('تم وضع علامة', 'ستظهر على الخريطة والمصغّرة', 'info', 'i-map');
      closeModal('modalMap');
    });
  }
}

/* ==========================================================================
   BOOTSTRAP & MAIN LOOP
   ========================================================================== */
function setTouchClass() {
  const coarse = isTouchDevice();
  const touchPoints = navigator.maxTouchPoints || 0;
  const fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (coarse || (touchPoints > 0 && !fine)) document.body.classList.add('touch');
}

let lastFrame = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!lastFrame) lastFrame = now;
  let dt = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.05) dt = 0.05;

  if (state.mode === 'playing') {
    if (!openSet.size && !document.hidden) updateGame(dt);
    renderGame(now / 1000, dt);
    updateHUD();
  } else {
    state.menuT += dt;
    renderMenu(dt);
  }
}

function init() {
  loadSettings();
  setTouchClass();
  initMenuArt();
  initStars();
  setupUI();
  setupInput();
  resizeAll();
  setRadio(state.radioIdx, true);
  applySettings();
  updateSettingsUI();
  updateContinueButton();
  state.night = nightAmount(state.hour);
  requestAnimationFrame(frame);
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();

/* Optional QA hook: append ?debug=1 to inspect live state from the console. */
if (new URLSearchParams(location.search).has('debug')) {
  window.__vice = {
    state, player, cam, input, settings, world, vehicles, peds, audio, POI, COLLECTIBLES, MISSIONS, SHOP_PRICES,
    startMission, offerMission, enterVehicle, exitVehicle, computeContext, doContext, tryFire, cycleWeapon,
    startReload, finishReload, damagePlayer, respawnPlayer, setWanted, addWanted, setRadio, openPhone, openMap,
    closeModal, closeAllModals, saveGame, loadFromSave, quitToMenu, findVehicleByTag, ensureSpecialVehicles,
    enterWorldCommon, giveWeapon(id) { state.weapons[id].owned = true; state.weapons[id].mag = WEAPONS[id].magSize; state.weapons[id].reserve = WEAPONS[id].magSize * 4; },
    tick(n = 1, dt = 0.016) { for (let i = 0; i < n; i++) updateGame(dt); updateHUD(); },
  };
}
