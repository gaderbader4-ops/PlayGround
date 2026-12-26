// HORIZON 5: México — main game loop, state machine, physics, AI and UI glue.
import * as THREE from '../assets/vendor/three.module.min.js';
import { buildWorld, ROUTE_DEFS, ROAD_HALF, CP_PER_LAP, LAKE, WORLD_BOUND, WATER_Y } from './world.js';
import { CAR_CONFIGS, AI_DRIVERS, createCarMesh, cssColor } from './car.js';
import { createInput } from './input.js';
import { GameAudio } from './audio.js';
import {
  clamp, lerp, damp, dampAngle, mod, TAU, formatTime, formatNumber,
  loadJSON, saveJSON, makeCanvas
} from './utils.js';

// ---------------------------------------------------------------------------
// Constants & save data
// ---------------------------------------------------------------------------
const SAVE_KEY = 'h5mexico_save_v1';
const DEFAULT_SAVE = {
  credits: 2500,
  carId: 'sol',
  best: {},
  racesDone: 0,
  settings: { sound: true, music: true, sfx: true, tilt: false, shake: true }
};
const rawSave = loadJSON(SAVE_KEY, DEFAULT_SAVE);
const save = {
  credits: Number.isFinite(rawSave.credits) ? rawSave.credits : 2500,
  carId: CAR_CONFIGS.some(c => c.id === rawSave.carId) ? rawSave.carId : 'sol',
  best: rawSave.best && typeof rawSave.best === 'object' ? rawSave.best : {},
  racesDone: Number(rawSave.racesDone) || 0,
  settings: { ...DEFAULT_SAVE.settings, ...(rawSave.settings || {}) }
};
function persistSave() { saveJSON(SAVE_KEY, save); }

const EVENTS = [
  {
    id: 'festival', routeId: 'festival', title: 'FESTIVAL SPRINT', nameAr: 'انطلاقة المهرجان',
    tag: 'SPRINT', icon: '⚡', theme: '#ff7a1a', laps: 1, reward: 1200, skill: 0.88,
    desc: 'انطلق من بوابة المهرجان عبر الطرق السريعة بين الصحراء والقمم البركانية. سباق سريع يحتاج نيترو في الوقت المناسب.'
  },
  {
    id: 'laguna', routeId: 'laguna', title: 'LAGUNA CIRCUIT', nameAr: 'حلبة البحيرة',
    tag: 'CIRCUIT · لفتان', icon: '🌊', theme: '#2be6d9', laps: 2, reward: 1900, skill: 0.86,
    desc: 'لفّتان كاملتان حول بحيرة الفيروز. منعطفات متلاحقة ومكابح ساخنة — أتقن الدرِفت واقتطع الخط المثالي.'
  },
  {
    id: 'volcano', routeId: 'volcano', title: 'VOLCANO ASCENT', nameAr: 'صعود البركان',
    tag: 'HILLCLIMB', icon: '🌋', theme: '#ff3c8f', laps: 1, reward: 2600, skill: 0.87,
    desc: 'تسلّق المنحدرات الملتهبة حتى سفح البركان الثائر. الطريق يضيق والمنحدرات حادة — القوة والتحكم مطلوبان.'
  }
];

const CAM_MODES = [
  { name: 'كاميرا قريبة', dist: 8.6, height: 3.25, look: 2.6, fov: 62 },
  { name: 'كاميرا بعيدة', dist: 12.6, height: 4.9, look: 3.6, fov: 60 },
  { name: 'غرفة القيادة', hood: true, fov: 71 }
];

const $ = id => document.getElementById(id);
const isMobile = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0 || window.innerWidth < 760;
const wrapAngle = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const nextFrame = () => new Promise(r => requestAnimationFrame(r));
const fwdOf = yaw => ({ x: Math.sin(yaw), z: Math.cos(yaw) });
const rightOf = yaw => ({ x: Math.cos(yaw), z: -Math.sin(yaw) });

// ---------------------------------------------------------------------------
// DOM handles
// ---------------------------------------------------------------------------
const dom = {
  loader: $('loader'), loaderBar: $('loaderBar'), loaderText: $('loaderText'),
  menu: $('menu'), playBtn: $('playBtn'), garageBtn: $('garageBtn'), eventsBtn: $('eventsBtn'), menuSettingsBtn: $('menuSettingsBtn'),
  garageSub: $('garageSub'), menuCredits: $('menuCredits'), menuCarName: $('menuCarName'), menuBest: $('menuBest'),
  hud: $('hud'), hudMode: $('hudMode'), hudEventName: $('hudEventName'), statPos: $('statPos'), statTime: $('statTime'),
  statLap: $('statLap'), raceProgress: $('raceProgress'), roamEventName: $('roamEventName'), startRaceBtn: $('startRaceBtn'),
  openEventsBtn: $('openEventsBtn'), hudCredits: $('hudCredits'), soundBtn: $('soundBtn'), pauseBtn: $('pauseBtn'),
  minimap: $('minimap'), speedVal: $('speedVal'), speedArc: $('speedArc'), gaugeTicks: $('gaugeTicks'), gearVal: $('gearVal'),
  nitroFill: $('nitroFill'), nitroPct: $('nitroPct'), dirArrowIcon: $('dirArrowIcon'), dirDist: $('dirDist'), dirLabel: $('dirLabel'),
  coach: $('coach'), coachText: $('coachText'), speedLines: $('speedLines'), hitFlash: $('hitFlash'), nitroTint: $('nitroTint'),
  countdown: $('countdown'), countdownText: $('countdownText'), countdownSub: $('countdownSub'), raceBanner: $('raceBanner'),
  raceBannerTag: $('raceBannerTag'), raceBannerTitle: $('raceBannerTitle'), raceBannerSub: $('raceBannerSub'), toast: $('toast'),
  eventsModal: $('eventsModal'), eventList: $('eventList'), garageModal: $('garageModal'), garageList: $('garageList'),
  settingsModal: $('settingsModal'), pauseModal: $('pauseModal'), pauseStats: $('pauseStats'), resumeBtn: $('resumeBtn'),
  pauseRestartBtn: $('pauseRestartBtn'), pauseResetBtn: $('pauseResetBtn'), pauseSettingsBtn: $('pauseSettingsBtn'),
  pauseQuitBtn: $('pauseQuitBtn'), pauseHomeBtn: $('pauseHomeBtn'), resultsModal: $('resultsModal'), resultsCard: $('resultsCard'),
  resultsRank: $('resultsRank'), resultsTag: $('resultsTag'), resultsTitle: $('resultsTitle'), resultsSub: $('resultsSub'),
  resultsTime: $('resultsTime'), resultsReward: $('resultsReward'), resultsBest: $('resultsBest'), resultsTable: $('resultsTable'),
  nextRaceBtn: $('nextRaceBtn'), replayBtn: $('replayBtn'), roamBtn: $('roamBtn')
};

// ---------------------------------------------------------------------------
// Core globals (assigned during boot)
// ---------------------------------------------------------------------------
let renderer, scene, camera, world, env, audio, input;
let state = 'menu';
let paused = false;
let activeEvent = EVENTS[0];
let camMode = 0;
let race = null;
let menuPose = null;
let worldT = 0;
let lastTime = 0;
let resultsShown = false;
let raceFinishDelay = 0;
let finishOrderSfx = false;

// camera smoothing
const camPos = new THREE.Vector3(20, 10, 40);
const camLook = new THREE.Vector3(0, 4, 0);
let camFov = 58;
let camShake = 0;

// player physics state
const player = {
  x: 0, z: 0, y: 0, yaw: 0, velF: 0, velL: 0, yawRate: 0, steerVis: 0,
  nitro: 100, nitroActive: false, nitroWasOn: false, offroad: false, inWater: false,
  pitch: 0, roll: 0, spin: 0, accelSmooth: 0, driftTime: 0, driftScore: 0, driftCooldown: 0,
  hitCooldown: 0, splashCooldown: 0, waterTime: 0, boundsCooldown: 0, bumpCooldown: 0,
  mesh: null
};
let playerCarId = save.carId;
const rivals = [];

// fx / timers
let hitFlashVal = 0;
let dustAcc = 0;
let coachTimer = null, toastTimer = null;
let bannerTimer = 0;
let lampOffTimer = -1;
let countdownLeft = 0, cdShown = 0, cdGoTimer = 0;
let offroadTipCooldown = 0;
let driftTipShown = false;
let cpGate = null;
let minimapBase = null;
let minimapCtx = null;
let mapPulse = 0;

// entry list for minimap (computed after world loaded)
const cpListCache = new Map();

// ---------------------------------------------------------------------------
// Gauge ticks
// ---------------------------------------------------------------------------
function buildGaugeTicks() {
  const NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i <= 18; i++) {
    const deg = 135 + (270 * i) / 18;
    const a = (deg * Math.PI) / 180;
    const major = i % 3 === 0;
    const r1 = 71, r2 = major ? 62 : 66.5;
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', (100 + Math.cos(a) * r1).toFixed(2));
    line.setAttribute('y1', (100 + Math.sin(a) * r1).toFixed(2));
    line.setAttribute('x2', (100 + Math.cos(a) * r2).toFixed(2));
    line.setAttribute('y2', (100 + Math.sin(a) * r2).toFixed(2));
    if (major) line.setAttribute('class', 'major');
    dom.gaugeTicks.appendChild(line);
  }
}

// ---------------------------------------------------------------------------
// Loader helpers
// ---------------------------------------------------------------------------
function setLoader(pct, text) {
  dom.loaderBar.style.width = pct + '%';
  if (text) dom.loaderText.textContent = text;
}

// ---------------------------------------------------------------------------
// Car creation
// ---------------------------------------------------------------------------
function cfgOf(id) { return CAR_CONFIGS.find(c => c.id === id) || CAR_CONFIGS[0]; }

function buildPlayerCar(id) {
  if (player.mesh) scene.remove(player.mesh.group);
  const cfg = cfgOf(id);
  const mesh = createCarMesh(THREE, cfg, { detailed: true, number: 1 });
  mesh.group.name = 'player-car';
  mesh.group.rotation.order = 'YXZ';
  scene.add(mesh.group);
  player.mesh = mesh;
  playerCarId = id;
}

function buildRivals() {
  for (let i = 0; i < AI_DRIVERS.length; i++) {
    const d = AI_DRIVERS[i];
    const baseCfg = CAR_CONFIGS[i % CAR_CONFIGS.length];
    const cfg = {
      ...baseCfg, id: 'ai' + i, name: d.name, model: baseCfg.name, color: d.color, stripe: d.stripe,
      accent: d.accent, rim: d.rim
    };
    const mesh = createCarMesh(THREE, cfg, { detailed: true, number: i + 2 });
    mesh.group.visible = false;
    mesh.group.rotation.order = 'YXZ';
    scene.add(mesh.group);
    rivals.push({
      i, driver: d, cfg, mesh, skill: 0.88, phase: i * 1.7,
      u: 0, lane: 0, baseLane: 0, targetLane: 0, speed: 0, yaw: 0, x: 0, y: 0, z: 0,
      finished: false, finishTime: 0, reaction: 0, spin: 0, roll: 0, leanVis: 0
    });
  }
}

function hideRivals() {
  for (const r of rivals) r.mesh.group.visible = false;
}

// ---------------------------------------------------------------------------
// Checkpoint gate marker
// ---------------------------------------------------------------------------
function createCheckpointGate() {
  const g = new THREE.Group();
  g.name = 'checkpoint-gate';
  const matMain = new THREE.MeshBasicMaterial({
    color: 0xffb21f, transparent: true, opacity: 0.95, toneMapped: false,
    blending: THREE.AdditiveBlending, depthWrite: false
  });
  const matSolid = new THREE.MeshBasicMaterial({ color: 0xffb21f, toneMapped: false });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.2, 8, 40), matMain);
  ring.position.y = 4.9;
  g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.075, 6, 36), matMain);
  ring2.position.y = 4.9;
  g.add(ring2);
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 7.2, 0.2), matSolid);
    post.position.set(sx * 7.1, 3.6, 0);
    g.add(post);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), matSolid);
    orb.position.set(sx * 7.1, 7.5, 0);
    g.add(orb);
  }
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.55, 4), matSolid);
  arrow.rotation.x = Math.PI;
  arrow.position.y = 10.4;
  g.add(arrow);
  g.visible = false;
  scene.add(g);
  return { group: g, ring, ring2, arrow, matMain, matSolid };
}

function updateCpGate(t) {
  if (!cpGate || !race) return;
  if (state !== 'race' && state !== 'countdown') { cpGate.group.visible = false; return; }
  const cp = race.cpList[race.nextCP];
  if (!cp) { cpGate.group.visible = false; return; }
  cpGate.group.visible = true;
  cpGate.group.position.set(cp.x, cp.y, cp.z);
  cpGate.group.rotation.y = cp.yaw;
  const isFinal = cp.final;
  const col = isFinal ? 0xff2e88 : 0xffb21f;
  cpGate.matMain.color.setHex(col);
  cpGate.matSolid.color.setHex(isFinal ? 0xff5aa8 : 0xffc44a);
  const pulse = 1 + Math.sin(t * 5.2) * 0.045;
  cpGate.ring.scale.setScalar(pulse);
  cpGate.ring2.scale.setScalar(2 - pulse);
  cpGate.matMain.opacity = 0.82 + 0.16 * Math.sin(t * 6.4);
  cpGate.arrow.position.y = 10.3 + Math.sin(t * 3.4) * 0.35;
  cpGate.arrow.rotation.y = t * 2.2;
}

// ---------------------------------------------------------------------------
// Dust / smoke particles
// ---------------------------------------------------------------------------
const DUST_N = 120;
let dustGeo, dustMat, dustPos, dustCol, dustData, dustPoints, dustCursor = 0;
function createDust() {
  dustPos = new Float32Array(DUST_N * 3);
  dustCol = new Float32Array(DUST_N * 3);
  dustData = [];
  for (let i = 0; i < DUST_N; i++) {
    dustData.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, r: 0, g: 0, b: 0 });
    dustPos[i * 3 + 1] = -9999;
  }
  dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const gr = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  gr.addColorStop(0, 'rgba(255,255,255,0.9)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.42)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  dustMat = new THREE.PointsMaterial({
    size: 1.5, map: tex, vertexColors: true, transparent: true, opacity: 0.55,
    depthWrite: false, sizeAttenuation: true
  });
  dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.frustumCulled = false;
  scene.add(dustPoints);
}

function spawnDust(x, y, z, vx, vy, vz, r, g, b, life) {
  const i = dustCursor; dustCursor = (dustCursor + 1) % DUST_N;
  dustData[i].life = life; dustData[i].max = life;
  dustData[i].vx = vx; dustData[i].vy = vy; dustData[i].vz = vz;
  dustData[i].r = r; dustData[i].g = g; dustData[i].b = b;
  dustPos[i * 3] = x; dustPos[i * 3 + 1] = y; dustPos[i * 3 + 2] = z;
  dustCol[i * 3] = r; dustCol[i * 3 + 1] = g; dustCol[i * 3 + 2] = b;
}

function updateDust(dt) {
  for (let i = 0; i < DUST_N; i++) {
    const d = dustData[i];
    if (d.life <= 0) continue;
    d.life -= dt;
    if (d.life <= 0) { dustPos[i * 3 + 1] = -9999; continue; }
    dustPos[i * 3] += d.vx * dt;
    dustPos[i * 3 + 1] += d.vy * dt;
    dustPos[i * 3 + 2] += d.vz * dt;
    d.vy += 0.5 * dt;
    const k = d.life / d.max;
    dustCol[i * 3] = d.r * (0.65 + 0.35 * k);
    dustCol[i * 3 + 1] = d.g * (0.65 + 0.35 * k);
    dustCol[i * 3 + 2] = d.b * (0.65 + 0.35 * k);
  }
  dustGeo.attributes.position.needsUpdate = true;
  dustGeo.attributes.color.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// Minimap
// ---------------------------------------------------------------------------
const MAP_CX = 95, MAP_CZ = -95, MAP_S = 0.335;
const mapXY = (x, z) => [180 + (x - MAP_CX) * MAP_S, 180 + (z - MAP_CZ) * MAP_S];

function createMinimapBase() {
  minimapBase = makeCanvas(360, 360);
  const ctx = minimapBase.getContext('2d');
  ctx.clearRect(0, 0, 360, 360);
  // subtle terrain blobs
  const [lx, ly] = mapXY(LAKE.x, LAKE.z);
  ctx.fillStyle = 'rgba(44, 158, 214, 0.55)';
  ctx.beginPath(); ctx.ellipse(lx, ly, LAKE.sx * MAP_S * 1.05, LAKE.sz * MAP_S * 1.05, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(150, 235, 255, 0.35)'; ctx.lineWidth = 2; ctx.stroke();
  // volcano contour
  const [vx, vy] = mapXY(-300, -565);
  ctx.strokeStyle = 'rgba(255, 178, 130, 0.22)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(vx, vy, 310 * MAP_S, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(255, 120, 70, 0.13)'; ctx.fill();
  // festival hub
  const [fx, fy] = mapXY(45, 152);
  ctx.fillStyle = 'rgba(255, 178, 31, 0.16)';
  ctx.beginPath(); ctx.arc(fx, fy, 48 * MAP_S, 0, TAU); ctx.fill();
  // roads
  const routes = Object.values(world.routes);
  const strokeRoutes = (color, width) => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const route of routes) {
      ctx.beginPath();
      route.samples.forEach((s, i) => {
        const [x, y] = mapXY(s.x, s.z);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      if (route.closed) ctx.closePath();
      ctx.stroke();
    }
  };
  strokeRoutes('rgba(8, 6, 16, 0.7)', 8);
  strokeRoutes('rgba(255, 244, 230, 0.62)', 4.5);
  // hub marker
  ctx.fillStyle = '#ffb21f';
  ctx.beginPath(); ctx.arc(fx, fy, 5, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1a1322'; ctx.lineWidth = 2; ctx.stroke();
}

function drawMinimap(t) {
  if (!minimapCtx || !minimapBase) return;
  const ctx = minimapCtx;
  ctx.clearRect(0, 0, 360, 360);
  ctx.save();
  ctx.beginPath(); ctx.arc(180, 180, 178, 0, TAU); ctx.clip();
  ctx.drawImage(minimapBase, 0, 0);

  // Active race route highlight + checkpoints
  if (race && (state === 'race' || state === 'countdown' || state === 'finished' || state === 'results')) {
    const route = race.route;
    ctx.strokeStyle = race.event.theme + 'cc';
    ctx.lineWidth = 5.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    route.samples.forEach((s, i) => {
      const [x, y] = mapXY(s.x, s.z);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    if (route.closed) ctx.closePath();
    ctx.stroke();
    // start line
    const gp = route.sampleAt(race.gateS);
    const [gx, gy] = mapXY(gp.x, gp.z);
    ctx.fillStyle = '#fff8ef'; ctx.fillRect(gx - 3, gy - 3, 6, 6);
    // next checkpoint
    const cp = race.cpList[race.nextCP];
    if (cp && state !== 'finished' && state !== 'results') {
      const [cx, cy] = mapXY(cp.x, cp.z);
      const r = 7 + Math.sin(t * 5) * 2;
      ctx.strokeStyle = cp.final ? '#ff2e88' : '#ffb21f';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      ctx.fillStyle = cp.final ? '#ff2e88' : '#ffb21f';
      ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, TAU); ctx.fill();
    }
  }

  // Rivals
  if (rivals.length && rivals[0].mesh.group.visible) {
    for (const r of rivals) {
      const [x, y] = mapXY(r.x, r.z);
      ctx.fillStyle = cssColor(r.driver.color);
      ctx.strokeStyle = 'rgba(8,6,16,0.85)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 6.5, 0, TAU); ctx.fill(); ctx.stroke();
    }
  }

  // Player arrow
  const [px, py] = mapXY(player.x, player.z);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(Math.PI - player.yaw);
  ctx.beginPath();
  ctx.moveTo(0, -14); ctx.lineTo(9.5, 10); ctx.lineTo(0, 5); ctx.lineTo(-9.5, 10); ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 8;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3; ctx.strokeStyle = '#ff7a1a'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Small UI helpers
// ---------------------------------------------------------------------------
function toast(msg, kind = '', ms = 2200) {
  dom.toast.textContent = msg;
  dom.toast.className = 'show' + (kind ? ' ' + kind : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { dom.toast.className = ''; }, ms);
}

function showCoach(msg, ms = 4200) {
  dom.coachText.textContent = msg;
  dom.coach.classList.add('show');
  clearTimeout(coachTimer);
  coachTimer = setTimeout(() => dom.coach.classList.remove('show'), ms);
}

function updateCreditsUI() {
  const txt = formatNumber(save.credits);
  dom.hudCredits.textContent = txt;
  dom.menuCredits.textContent = txt;
}

function setHudState(s) {
  dom.hud.classList.remove('state-menu', 'state-roam', 'state-countdown', 'state-race', 'state-finished', 'state-results');
  if (s !== 'menu') dom.hud.classList.add('state-' + s);
}

function openModal(el) {
  el.classList.remove('hidden');
  const card = el.querySelector('.modal-card');
  if (card) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; }
}
function closeModal(el) { el.classList.add('hidden'); }
function closeAllModals() {
  [dom.eventsModal, dom.garageModal, dom.settingsModal, dom.pauseModal, dom.resultsModal].forEach(closeModal);
}
function anyMenuModalOpen() {
  return !dom.eventsModal.classList.contains('hidden') || !dom.garageModal.classList.contains('hidden') || !dom.settingsModal.classList.contains('hidden');
}

// ---------------------------------------------------------------------------
// Audio & settings
// ---------------------------------------------------------------------------
function ensureAudio() {
  if (!audio) return;
  audio.init();
  audio.resume();
}
function applyAudioSettings() {
  if (!audio) return;
  const s = save.settings;
  audio.setEnabled(!!s.sound);
  audio.setMusic(!!s.music);
  audio.setSfx(!!s.sfx);
  dom.soundBtn.classList.toggle('is-muted', !s.sound);
}
function toggleSound() {
  ensureAudio();
  save.settings.sound = !save.settings.sound;
  applyAudioSettings();
  renderSettings();
  persistSave();
  toast(save.settings.sound ? 'الصوت مفعّل' : 'تم كتم الصوت', 'dark', 1300);
}

function carSvg() {
  return `<svg viewBox="0 0 220 76" aria-hidden="true">
    <ellipse cx="110" cy="64" rx="88" ry="8" fill="rgba(0,0,0,.38)"/>
    <path d="M20 48 C22 38 38 34 56 32 L78 17 C85 12 97 10 112 10 L134 10 C150 10 164 13 172 20 L191 32 C203 34 207 41 205 51 L201 56 L23 56 Z" fill="var(--c)"/>
    <path d="M84 20 C92 15 112 14 132 15 L153 18 L171 31 L92 31 Z" fill="#0a1420" opacity=".88"/>
    <rect x="107" y="11" width="12" height="45" fill="var(--s)" opacity=".92"/>
    <rect x="22" y="46" width="182" height="6" rx="3" fill="rgba(0,0,0,.28)"/>
    <rect x="196" y="36" width="10" height="5" rx="2" fill="#fff3c4"/>
    <circle cx="66" cy="56" r="14" fill="#0c0d12"/><circle cx="66" cy="56" r="8" fill="#cfd6e2"/><circle cx="66" cy="56" r="3" fill="#20222b"/>
    <circle cx="164" cy="56" r="14" fill="#0c0d12"/><circle cx="164" cy="56" r="8" fill="#cfd6e2"/><circle cx="164" cy="56" r="3" fill="#20222b"/>
  </svg>`;
}

function renderSettings() {
  const s = save.settings;
  document.querySelectorAll('.switch[data-setting]').forEach(sw => {
    const on = !!s[sw.dataset.setting];
    sw.classList.toggle('is-on', on);
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  dom.soundBtn.classList.toggle('is-muted', !s.sound);
}

function formatEventMeta(ev) {
  const route = world ? world.routes[ev.routeId] : null;
  const distance = route ? (route.length * ev.laps) / 1000 : 0;
  return { km: distance.toFixed(1) };
}

function renderEvents() {
  dom.eventList.innerHTML = EVENTS.map((ev, idx) => {
    const meta = formatEventMeta(ev);
    const best = save.best[ev.id];
    return `<article class="event-card" style="--ec:${ev.theme}">
      <div class="ev-top">
        <span class="ev-icon">${ev.icon}</span>
        <div class="ev-names"><small>${ev.tag}</small><h3>${ev.title}</h3><b>${ev.nameAr}</b></div>
        <div class="ev-best"><small>أفضل زمن</small><b>${best ? formatTime(best) : '—'}</b></div>
      </div>
      <p>${ev.desc}</p>
      <div class="ev-chips">
        <span>${meta.km} كم</span>
        <span>${ev.laps === 1 ? 'جولة واحدة' : ev.laps + ' لفات'}</span>
        <span>${AI_DRIVERS.length} منافسين</span>
        <span class="reward">+${formatNumber(ev.reward)} CR</span>
      </div>
      <button class="btn-start-ev" type="button" data-race="${ev.id}"><span>ابدأ السباق ${idx + 1}</span><i>▶</i></button>
    </article>`;
  }).join('');
}

function openEvents() {
  renderEvents();
  openModal(dom.eventsModal);
}

function renderGarage() {
  dom.garageList.innerHTML = CAR_CONFIGS.map(c => {
    const selected = c.id === save.carId;
    const statRow = (label, v) => `<div class="cs-row"><span>${label}</span><div class="cs-bar"><i style="width:${Math.round(v * 100)}%"></i></div><b>${Math.round(v * 100)}</b></div>`;
    return `<article class="car-card ${selected ? 'selected' : ''}" style="--c:${cssColor(c.color)};--s:${cssColor(c.stripe)}">
      <div class="car-swatch">${carSvg()}</div>
      <div class="car-head">
        <div><small>${c.tagEn}</small><h3>${c.name}</h3></div>
        <span class="car-rating">${c.rating}</span>
      </div>
      <p class="car-blurb">${c.blurb}</p>
      <div class="car-stats">
        ${statRow('السرعة', c.stats.speed)}
        ${statRow('التسارع', c.stats.accel)}
        ${statRow('التحكم', c.stats.handling)}
        ${statRow('الوعرة', c.stats.offroad)}
      </div>
      <div class="car-foot">
        <span class="car-tag">${c.tag}</span>
        <button class="btn-select ${selected ? 'is-selected' : ''}" type="button" data-pick="${c.id}">${selected ? 'مختارة ✓' : 'اختر السيارة'}</button>
      </div>
    </article>`;
  }).join('');
}

function openGarage() {
  renderGarage();
  openModal(dom.garageModal);
}

function selectCar(id) {
  const cfg = CAR_CONFIGS.find(c => c.id === id);
  if (!cfg) return;
  save.carId = id;
  persistSave();
  buildPlayerCar(id);
  if (state === 'menu') applyShowcasePose();
  refreshMenu();
  renderGarage();
  ensureAudio(); if (audio) audio.bonus();
  toast('اخترت ' + cfg.nameAr, 'cool', 1600);
}

function refreshMenu() {
  const cfg = cfgOf(save.carId);
  dom.menuCarName.textContent = cfg.name;
  dom.garageSub.textContent = CAR_CONFIGS.length + ' سيارات';
  updateCreditsUI();
  if (!activeEvent || !EVENTS.includes(activeEvent)) activeEvent = pickNextEvent();
  const best = save.best[activeEvent.id];
  dom.menuBest.textContent = best ? formatTime(best) : '—';
  dom.roamEventName.textContent = activeEvent.nameAr;
}

function toggleSetting(key) {
  const s = save.settings;
  if (key === 'tilt') {
    if (!s.tilt) {
      ensureAudio();
      Promise.resolve(input.requestTilt()).then(ok => {
        if (ok) {
          s.tilt = true; input.setTiltEnabled(true); input.calibrateTilt();
          toast('التحكم بالإمالة مفعّل — أَمِل هاتفك يمينًا ويسارًا', 'cool', 2400);
        } else {
          s.tilt = false; input.setTiltEnabled(false);
          toast('لم يُسمح باستخدام مستشعر الحركة على هذا الجهاز', 'dark', 2400);
        }
        renderSettings(); persistSave();
      });
    } else {
      s.tilt = false; input.setTiltEnabled(false);
    }
  } else {
    s[key] = !s[key];
    if (key === 'sound') ensureAudio();
    if (key === 'sound' || key === 'music' || key === 'sfx') applyAudioSettings();
  }
  renderSettings();
  persistSave();
}

function pickNextEvent() {
  const fresh = EVENTS.find(e => save.best[e.id] === undefined);
  if (fresh) return fresh;
  if (activeEvent) return EVENTS[(EVENTS.indexOf(activeEvent) + 1) % EVENTS.length];
  return EVENTS[0];
}

// ---------------------------------------------------------------------------
// Player placement helpers
// ---------------------------------------------------------------------------
function applyCarPose() {
  const m = player.mesh;
  if (!m) return;
  m.group.position.set(player.x, player.y + 0.015, player.z);
  m.group.rotation.set(player.pitch, player.yaw, player.roll);
}

function setPlayerPose(x, z, yaw, y) {
  player.x = x; player.z = z;
  player.y = y !== undefined ? y : env.heightAt(x, z);
  player.yaw = yaw;
  player.velF = 0; player.velL = 0; player.yawRate = 0; player.steerVis = 0;
  player.pitch = 0; player.roll = 0; player.accelSmooth = 0;
  player.offroad = false; player.inWater = false; player.waterTime = 0;
  player.driftTime = 0; player.driftScore = 0;
  applyCarPose();
}

function applyShowcasePose() {
  const route = world.routes.festival;
  const s = 128;
  menuPose = route.poseAt(s, 0);
  const yaw = Math.atan2(menuPose.tx, menuPose.tz);
  setPlayerPose(menuPose.x, menuPose.z, yaw, menuPose.y);
  player.nitro = 100;
  if (player.mesh) {
    player.mesh.wheels.frontPivots.forEach(p => { p.rotation.y = 0; });
    player.mesh.flames.forEach(f => { f.visible = false; });
    if (player.mesh.brakeMat) player.mesh.brakeMat.emissiveIntensity = 1.8;
  }
}

function nearestOnRoute(route, x, z, hint) {
  const n = route.count;
  let best = -1, bd = Infinity;
  const consider = i => {
    if (i < 0 || i >= n) return;
    const s = route.samples[i];
    const dx = x - s.x, dz = z - s.z;
    const d = dx * dx + dz * dz;
    if (d < bd) { bd = d; best = i; }
  };
  if (hint >= 0) {
    for (let k = -34; k <= 34; k++) consider(route.closed ? mod(hint + k, n) : hint + k);
  }
  if (best < 0 || bd > 55 * 55) {
    bd = Infinity; best = -1;
    for (let i = 0; i < n; i++) consider(i);
  }
  return { idx: best, s: route.samples[best].s, dist: Math.sqrt(bd) };
}

function sampleIndexAt(route, s) {
  const i = Math.round(s / route.step);
  return route.closed ? mod(i, route.count) : clamp(i, 0, route.count - 1);
}

function resetCarToRoad(silent) {
  if (!world) return;
  if (race && (state === 'race' || state === 'countdown' || state === 'finished')) {
    const route = race.route;
    const sPose = route.closed ? mod(race.playerU, route.length) : clamp(race.playerU, 0, route.length);
    const pose = route.poseAt(sPose, 0);
    setPlayerPose(pose.x, pose.z, Math.atan2(pose.tx, pose.tz), pose.y);
    const idx = sampleIndexAt(route, sPose);
    race.playerHintIdx = idx;
    race.playerS = route.closed ? idx * route.step : Math.min(route.length, idx * route.step);
    player.nitro = Math.max(player.nitro, 35);
  } else {
    let pose = typeof env.nearestRoadFar === 'function' ? env.nearestRoadFar(player.x, player.z) : null;
    if (!pose) {
      const p = world.routes.festival.poseAt(24, 0);
      pose = { x: p.x, z: p.z, y: p.y, tx: p.tx, tz: p.tz };
    }
    setPlayerPose(pose.x, pose.z, Math.atan2(pose.tx, pose.tz), pose.y);
  }
  camShake = 0;
  if (!silent) toast('تمت العودة إلى الطريق', 'dark', 1500);
}

// ---------------------------------------------------------------------------
// Race setup
// ---------------------------------------------------------------------------
function buildCheckpoints(event, route, gateS, finishU) {
  const list = [];
  const push = (u, final, lapDone, lapAfter) => {
    const sPos = route.closed ? mod(u, route.length) : clamp(u, 0, route.length);
    const p = route.poseAt(sPos, 0);
    list.push({
      u, final, lapDone, lapAfter,
      x: p.x, y: p.y, z: p.z,
      yaw: Math.atan2(p.tx, p.tz),
      lane: 0
    });
  };
  if (route.closed) {
    const per = route.length / CP_PER_LAP;
    const total = CP_PER_LAP * event.laps;
    for (let k = 1; k <= total; k++) {
      const lapDone = k % CP_PER_LAP === 0;
      push(gateS + per * k, k === total, lapDone, lapDone ? Math.min(event.laps, k / CP_PER_LAP + 1) : 0);
    }
  } else {
    const span = finishU - gateS;
    for (let k = 1; k <= CP_PER_LAP; k++) {
      push(gateS + (span * k) / CP_PER_LAP, k === CP_PER_LAP, false, 0);
    }
  }
  return list;
}

function pushCarAlongRoute(r, u, lane) {
  const route = race.route;
  const sPos = route.closed ? u : clamp(u, 0, route.length);
  const pose = route.poseAt(sPos, lane);
  r.x = pose.x; r.z = pose.z; r.y = pose.y;
  r.yaw = Math.atan2(pose.tx, pose.tz);
}

function startRace(eventId) {
  const event = EVENTS.find(e => e.id === eventId) || EVENTS[0];
  activeEvent = event;
  ensureAudio();

  const route = world.routes[event.routeId];
  const gate = world.gantries[event.routeId];
  const gateS = gate ? gate.at : 26;
  const finishU = route.closed ? gateS + route.length * event.laps : route.length;
  const cpList = buildCheckpoints(event, route, gateS, finishU);

  race = {
    event, route, gateS, finishU, cpList, nextCP: 0, time: 0,
    playerU: 0, playerU0: 0, playerS: 0, playerHintIdx: -1, livePos: 6, finalTime: 0, finalPos: 6,
    rows: null, earned: 0, isBest: false, prevBest: undefined, started: false
  };

  // Grid: 3 rows of 2. Rivals fill slots 0-4, player takes slot 5 (back-right).
  const slots = [];
  for (let i = 0; i < 6; i++) {
    const row = Math.floor(i / 2), col = i % 2;
    slots.push({ s: gateS - 4.5 - row * 5, lane: col === 0 ? -2.35 : 2.35 });
  }
  const ps = slots[5];
  const pPose = route.poseAt(ps.s, ps.lane);
  setPlayerPose(pPose.x, pPose.z, Math.atan2(pPose.tx, pPose.tz), pPose.y);
  player.nitro = 100;
  player.driftTime = 0; player.driftScore = 0;
  race.playerU = ps.s;
  race.playerU0 = ps.s;
  race.playerHintIdx = sampleIndexAt(route, ps.s);
  race.playerS = route.closed ? race.playerHintIdx * route.step : Math.min(route.length, race.playerHintIdx * route.step);

  for (let i = 0; i < rivals.length; i++) {
    const r = rivals[i];
    const slot = slots[i];
    r.baseLane = slot.lane; r.lane = slot.lane; r.targetLane = slot.lane;
    r.u = slot.s; r.speed = 0; r.finished = false; r.finishTime = 0; r.spin = 0; r.roll = 0;
    r.skill = event.skill - i * 0.011;
    r.reaction = 0.06 + i * 0.045 + ((i * 13) % 5) * 0.018;
    r.mesh.group.visible = true;
    pushCarAlongRoute(r, r.u, r.lane);
    r.mesh.group.position.set(r.x, r.y + 0.015, r.z);
    r.mesh.group.rotation.set(0, r.yaw, 0);
    r.mesh.wheels.spinners.forEach(s => { s.rotation.x = 0; });
    r.mesh.wheels.frontPivots.forEach(p => { p.rotation.y = 0; });
    r.mesh.flames.forEach(f => { f.visible = false; });
    if (r.mesh.brakeMat) r.mesh.brakeMat.emissiveIntensity = 1.8;
  }

  // UI transition
  dom.menu.classList.add('menu-out');
  closeAllModals();
  dom.resultsModal.classList.add('hidden');
  dom.pauseModal.classList.add('hidden');
  dom.resultsModal.classList.remove('show');
  dom.hud.classList.remove('hidden');
  paused = false;
  state = 'countdown';
  setHudState('countdown');
  resultsShown = false; raceFinishDelay = 0;
  dom.hudMode.textContent = event.tag.split('·')[0].trim();
  dom.hudEventName.textContent = event.nameAr + ' · ' + event.title;
  dom.statPos.textContent = '6/6';
  dom.statTime.textContent = '00:00.00';
  dom.statLap.textContent = '1/' + event.laps;
  dom.raceProgress.style.width = '0%';
  dom.raceBanner.classList.add('hidden');
  bannerTimer = 0;
  dom.countdown.classList.remove('hidden', 'go');
  dom.countdownText.classList.remove('pop');
  countdownLeft = 3.0; cdShown = 0; cdGoTimer = 0;
  world.setStartLamps(event.routeId, 0);
  lampOffTimer = -1;
  hitFlashVal = 0; camShake = 0;
  if (cpGate) cpGate.group.visible = true;
  updateCpGate(0);
  input.clearTouches();
  audio.resume();
}

function showCountdownNumber(num) {
  cdShown = num;
  dom.countdownText.textContent = String(num);
  dom.countdownSub.textContent = num === 3 ? 'استعد للانطلاق' : num === 2 ? 'شدّ العزم' : 'انطلق بعد لحظات!';
  dom.countdownText.classList.remove('pop');
  void dom.countdownText.offsetWidth;
  dom.countdownText.classList.add('pop');
  audio.countdown(false);
  if (race) world.setStartLamps(race.event.routeId, num === 3 ? 1 : 2);
}

function startGo() {
  if (!race) return;
  state = 'race';
  setHudState('race');
  race.started = true;
  race.time = 0;
  countdownLeft = 0;
  dom.countdown.classList.add('go');
  dom.countdownText.textContent = 'GO!';
  dom.countdownSub.textContent = 'انطلق!';
  dom.countdownText.classList.remove('pop');
  void dom.countdownText.offsetWidth;
  dom.countdownText.classList.add('pop');
  cdGoTimer = 0.85;
  audio.countdown(true);
  world.setStartLamps(race.event.routeId, 3);
  lampOffTimer = 1.8;
  // Race banner
  const ev = race.event;
  dom.raceBannerTag.textContent = ev.tag + ' · ' + rivals.length + ' منافسين';
  dom.raceBannerTitle.textContent = ev.title;
  dom.raceBannerSub.textContent = ev.nameAr;
  dom.raceBanner.classList.remove('hidden');
  bannerTimer = 2.8;
  showCoach('اتبع البوابات المضيئة واجتز خط النهاية أولًا!', 3600);
}

function updateCountdown(dt) {
  if (countdownLeft > 0) {
    countdownLeft -= dt;
    if (countdownLeft > 0) {
      const num = Math.max(1, Math.ceil(countdownLeft));
      if (num !== cdShown) showCountdownNumber(num);
    } else {
      startGo();
    }
  }
}

// ---------------------------------------------------------------------------
// Race progression, finishing & results
// ---------------------------------------------------------------------------
function finishRace() {
  if (!race || state !== 'race') return;
  race.finalTime = race.time;
  const cfg = cfgOf(playerCarId);
  const rows = [{
    isPlayer: true, name: 'أنت', sub: cfg.name, color: cfg.color,
    time: race.time, finished: true, u: race.playerU
  }];
  for (const r of rivals) {
    let t = r.finishTime;
    if (!r.finished) {
      const rem = Math.max(0, race.finishU - r.u);
      t = race.time + rem / Math.max(12, r.speed * 0.92);
    }
    rows.push({
      isPlayer: false, name: r.driver.nameAr, sub: r.driver.name + ' · ' + (r.cfg.model || r.cfg.name),
      color: r.driver.color, time: t, finished: r.finished, u: r.u
    });
  }
  rows.sort((a, b) => a.time - b.time);
  const pos = rows.findIndex(row => row.isPlayer) + 1;

  race.rows = rows;
  race.finalPos = pos;

  const factor = [1, 0.72, 0.52, 0.4, 0.3, 0.2][pos - 1] || 0.2;
  let earned = Math.round(race.event.reward * factor);
  const prevBest = save.best[race.event.id];
  const isBest = !prevBest || race.time < prevBest;
  if (isBest) {
    save.best[race.event.id] = Math.round(race.time * 100) / 100;
    earned += 250;
  }
  save.credits += earned;
  save.racesDone = (save.racesDone || 0) + 1;
  race.earned = earned; race.isBest = isBest; race.prevBest = prevBest;
  persistSave();
  updateCreditsUI();

  state = 'finished';
  setHudState('finished');
  raceFinishDelay = 1.35;
  resultsShown = false;
  world.setStartLamps(race.event.routeId, 0);
  lampOffTimer = -1;
  audio.finish(pos === 1);
  camShake = Math.max(camShake, 0.35);
  input.clearTouches();
  dom.dirArrowIcon.parentElement.style.visibility = 'hidden';
  if (cpGate) cpGate.group.visible = false;
}

function showResults() {
  if (!race) return;
  resultsShown = true;
  state = 'results';
  setHudState('results');
  const pos = race.finalPos;
  dom.resultsRank.textContent = 'P' + pos;
  dom.resultsCard.classList.toggle('win', pos === 1);
  dom.resultsCard.classList.toggle('podium', pos > 1 && pos <= 3);
  dom.resultsTag.textContent = pos === 1 ? 'VICTORY · RACE COMPLETE' : 'RACE COMPLETE';
  dom.resultsTitle.textContent = pos === 1 ? 'المركز الأول!' : pos <= 3 ? 'على المنصة!' : 'أكملت السباق!';
  dom.resultsSub.textContent = race.event.nameAr + ' · ' + race.event.title;
  dom.resultsTime.textContent = formatTime(race.finalTime);
  dom.resultsReward.textContent = '+' + formatNumber(race.earned) + ' CR';
  dom.resultsBest.textContent = formatTime(save.best[race.event.id]);
  const top = race.rows[0].time;
  dom.resultsTable.innerHTML = race.rows.map((row, i) => {
    const gap = i === 0 ? '—' : '+' + Math.max(0, row.time - top).toFixed(2) + ' ث';
    return `<div class="res-row ${row.isPlayer ? 'player' : ''}">
      <span class="res-pos">${i + 1}</span>
      <i class="res-dot" style="background:${cssColor(row.color)}"></i>
      <div class="res-driver"><b>${row.name}</b><small>${row.sub}</small></div>
      <span class="res-gap">${gap}</span>
      <em>${formatTime(row.time)}</em>
    </div>`;
  }).join('');
  openModal(dom.resultsModal);
  input.clearTouches();
}

function updateRace(dt) {
  if (!race) return;
  race.time += dt;
  updateRivals(dt);
  updatePlayerRouteTracking(dt);

  while (race.nextCP < race.cpList.length && race.playerU >= race.cpList[race.nextCP].u) {
    const cp = race.cpList[race.nextCP];
    race.nextCP++;
    if (cp.final) {
      finishRace();
      return;
    }
    audio.checkpoint(false);
    player.nitro = Math.min(100, player.nitro + 12);
    if (cp.lapDone) {
      audio.bonus();
      toast('اللفة ' + cp.lapAfter + ' / ' + race.event.laps, 'dark', 1500);
    }
  }
  if (race.playerU >= race.finishU) { finishRace(); return; }
  if (state === 'race') computeStandings();
}

function updatePlayerRouteTracking(dt) {
  if (!race) return;
  const route = race.route;
  const near = nearestOnRoute(route, player.x, player.z, race.playerHintIdx);
  race.playerHintIdx = near.idx;
  const prevS = race.playerS;
  race.playerS = near.s;
  let dS = near.s - prevS;
  if (route.closed) {
    const half = route.length / 2;
    if (dS > half) dS -= route.length; else if (dS < -half) dS += route.length;
  }
  // Ignore absurd jumps (resets/teleports) and clamp catch-up speed.
  const maxStep = 85 * dt + 2.5;
  dS = clamp(dS, -maxStep, maxStep);
  race.playerU += dS;
}

function computeStandings() {
  if (!race) return;
  let pos = 1;
  for (const r of rivals) {
    if (r.finished && race.rows) { /* handled in finishRace */ }
    if (r.finished) { if (r.finishTime <= race.time) pos++; }
    else if (r.u > race.playerU) pos++;
  }
  race.livePos = pos;
}

function playerLivePos() {
  if (!race) return 1;
  if (state === 'countdown') return 6;
  if (state === 'finished' || state === 'results') return race.finalPos;
  if (race.livePos) return race.livePos;
  let pos = 1;
  for (const r of rivals) {
    if (r.finished || r.u > race.playerU) pos++;
  }
  return pos;
}

function updateRivals(dt) {
  if (!race) return;
  const route = race.route;
  const routeLen = route.length;
  for (const r of rivals) {
    if (state === 'finished' || state === 'results') {
      // coast after the race
      r.speed = Math.max(0, r.speed - (state === 'finished' ? 7 : 30) * dt);
      r.u = route.closed ? r.u + r.speed * dt : Math.min(route.length, r.u + r.speed * dt);
    } else if (state === 'race') {
      if (race.time < r.reaction) {
        r.speed = 0;
      } else if (r.finished) {
        r.speed = Math.max(0, r.speed - 8 * dt);
        r.u = route.closed ? r.u + r.speed * dt : Math.min(route.length, r.u + r.speed * dt);
      } else {
        // rubber band keeps the pack close without feeling unfair
        const lag = r.u - race.playerU;
        const rubber = race.time > 4 ? clamp(1 - lag * 0.0014, 0.9, 1.07) : 1;
        const top = r.cfg.topSpeed * r.skill * rubber;
        // Corner look-ahead
        const a0 = route.sampleAt(r.u + 2);
        const a1 = route.sampleAt(r.u + 16);
        const a2 = route.sampleAt(r.u + 34);
        const ang0 = Math.atan2(a0.tx, a0.tz), ang1 = Math.atan2(a1.tx, a1.tz), ang2 = Math.atan2(a2.tx, a2.tz);
        const curve = (Math.abs(wrapAngle(ang1 - ang0)) + Math.abs(wrapAngle(ang2 - ang1))) / 34;
        const corner = clamp(1 - curve * 64, 0.44, 1);
        const target = top * corner;
        const acc = r.cfg.accel * 0.96;
        if (r.speed < target) {
          r.speed = Math.min(target, r.speed + acc * (1 - 0.55 * r.speed / Math.max(target, 1)) * dt);
        } else {
          r.speed = Math.max(target, r.speed - r.cfg.brake * 0.72 * dt);
        }
        r.speed = Math.max(0, r.speed);
        r.u += r.speed * dt;
        if (r.u >= race.finishU) {
          const over = r.u - race.finishU;
          r.finishTime = race.time - over / Math.max(r.speed, 5);
          r.finished = true;
          r.u = race.finishU;
        }
        // Gentle lane wander plus avoidance of the player directly ahead/behind.
        const wander = Math.sin(race.time * 0.32 + r.phase) * 0.55;
        let targetLane = r.baseLane + wander;
        const aheadGap = r.u - race.playerU;
        if (Math.abs(aheadGap) < 9 && Math.abs(r.lane - 2.0) < 4.0) {
          // if player is very close laterally, drift away slightly
          const sameSide = Math.sign(r.lane) === Math.sign(2.0);
          if (sameSide && Math.abs(aheadGap) < 6) targetLane = r.baseLane + (r.lane >= 0 ? -1.1 : 1.1);
        }
        r.targetLane = clamp(targetLane, -4.8, 4.8);
        r.lane = damp(r.lane, r.targetLane, 1.2, dt);
      }
    } else if (state === 'countdown') {
      r.speed = 0;
    }

    // pose + mesh
    const sPos = route.closed ? r.u : clamp(r.u, 0, routeLen);
    const pose = route.poseAt(sPos, r.lane);
    r.x = pose.x; r.z = pose.z; r.y = pose.y;
    const targetYaw = Math.atan2(pose.tx, pose.tz);
    const dyaw = wrapAngle(targetYaw - r.yaw);
    r.yaw = r.yaw + dyaw * (1 - Math.exp(-9 * dt));
    r.leanVis = damp(r.leanVis, clamp(dyaw * 0.9, -0.09, 0.09), 6, dt);
    r.spin += (r.speed / 0.45) * dt;
    const m = r.mesh;
    m.group.position.set(r.x, r.y + 0.015 + Math.sin(race.time * 17 + r.phase) * 0.008 * clamp(r.speed / 30, 0, 1), r.z);
    m.group.rotation.set(0, r.yaw, r.leanVis);
    for (const s of m.wheels.spinners) s.rotation.x = r.spin;
    const steerVis = clamp(dyaw * 1.6 + Math.sin(race.time * 0.9 + r.phase) * 0.03, -0.4, 0.4);
    for (const p of m.wheels.frontPivots) p.rotation.y = steerVis;
    if (m.brakeMat) {
      const braking = state === 'race' && r.speed > 4 && r.u > 0 && !r.finished
        ? clamp((Math.sin(race.time * 0.8 + r.phase) > 0.3 ? 0.1 : 0) + 0.0, 0, 1)
        : 0.7;
      m.brakeMat.emissiveIntensity = 1.7 + braking * 2.0;
    }
  }
}

// ---------------------------------------------------------------------------
// Player physics
// ---------------------------------------------------------------------------
function impactFx(strength) {
  const s = clamp(strength, 0.2, 1.2);
  if (audio) audio.impact(s);
  if (save.settings.shake) camShake = Math.max(camShake, s * 0.95);
  hitFlashVal = Math.max(hitFlashVal, clamp(s * 0.75, 0.25, 0.85));
}

function updatePlayer(dt) {
  const cfg = cfgOf(playerCarId);
  const p = player;
  const st = input.state;
  const steerIn = state === 'menu' ? 0 : input.readSteer();
  const coasting = state === 'finished' || state === 'results';
  const locked = state === 'menu' || state === 'countdown';
  const throttle = locked || coasting ? 0 : (st.throttle ? 1 : 0);
  const brake = locked ? 0 : (coasting ? 0.45 : (st.brake ? 1 : 0));
  const handbrake = !locked && !coasting && st.handbrake;

  const nr = env.nearestRoad(p.x, p.z);
  const roadDist = nr ? nr.dist : 99;
  const offroad = !locked && roadDist > ROAD_HALF + 1.5;
  const inWater = p.y < WATER_Y - 0.12;
  p.offroad = offroad;
  p.inWater = inWater;

  // ---- Nitro meter ----
  if (p.nitroDepleted && p.nitro > 22) p.nitroDepleted = false;
  const wantNitro = !locked && !coasting && st.nitro && throttle > 0 && p.nitro > 0.5 && !p.nitroDepleted;
  if (wantNitro) {
    p.nitro = Math.max(0, p.nitro - 21 * dt);
    if (p.nitro <= 0.01) { p.nitro = 0; p.nitroDepleted = true; }
  } else if (!locked) {
    p.nitro = Math.min(100, p.nitro + 6.5 * dt);
  }
  const nitroOn = wantNitro && p.nitro > 0 && !p.nitroDepleted;
  if (nitroOn && !p.nitroWasOn) {
    audio.nitro();
    if (save.settings.shake) camShake = Math.max(camShake, 0.35);
  }
  p.nitroWasOn = nitroOn;
  p.nitroActive = nitroOn;

  // ---- Longitudinal forces ----
  const surfaceTop = cfg.topSpeed * (offroad ? cfg.offroad : 1) * (inWater ? 0.26 : 1) + (nitroOn ? cfg.nitroSpeed : 0);
  let accel = 0;
  if (throttle > 0) {
    accel += cfg.accel * (nitroOn ? 1 + cfg.nitroAccel / 10 : 1) * (offroad ? 0.8 : 1) * (inWater ? 0.4 : 1)
      * (1 - 0.78 * clamp(p.velF / Math.max(surfaceTop, 1), 0, 1));
  }
  if (brake > 0) {
    if (p.velF > 0.4) accel -= cfg.brake * brake * (inWater ? 0.5 : 1);
    else accel -= cfg.accel * 0.5 * brake; // reverse
  }
  if (throttle === 0 && brake === 0) {
    accel -= p.velF * 0.42 + Math.sign(p.velF) * 1.25;
  }
  if (handbrake) accel -= p.velF * 1.4;
  // drag + slope
  accel -= p.velF * Math.abs(p.velF) * 0.0016 * (offroad ? 1.7 : 1) * (inWater ? 2.2 : 1);
  accel -= Math.sin(p.pitch) * 6.2;
  p.velF += accel * dt;
  if (p.velF < -13) p.velF = -13;
  if (throttle === 0 && brake === 0 && Math.abs(p.velF) < 0.28) p.velF = 0;
  p.accelSmooth = damp(p.accelSmooth, accel, 5, dt);

  // ---- Steering & yaw ----
  const oldYaw = p.yaw;
  const speedAbs = Math.abs(p.velF);
  const speedFactor = clamp(speedAbs / 9, 0, 1) * (1 - 0.5 * clamp(speedAbs / cfg.topSpeed, 0, 1));
  let targetYawRate = steerIn * cfg.turn * speedFactor * (p.velF >= 0 ? 1 : -1);
  if (handbrake) targetYawRate *= 1.6;
  if (offroad) targetYawRate *= 0.86;
  if (inWater) targetYawRate *= 0.6;
  p.yawRate = damp(p.yawRate, targetYawRate, handbrake ? 7.5 : 9.5, dt);
  if (Math.abs(p.velF) < 0.4 && !locked) p.yawRate *= 0.85;
  let newYaw = oldYaw + p.yawRate * dt;
  p.yaw = newYaw;
  p.steerVis = damp(p.steerVis, steerIn, 10, dt);

  // ---- Velocity decomposition in new heading + lateral grip ----
  const fOld = fwdOf(oldYaw), rOld = rightOf(oldYaw);
  const wx = fOld.x * p.velF + rOld.x * p.velL;
  const wz = fOld.z * p.velF + rOld.z * p.velL;
  const fNew = fwdOf(newYaw), rNew = rightOf(newYaw);
  let nf = wx * fNew.x + wz * fNew.z;
  let nl = wx * rNew.x + wz * rNew.z;
  let grip = cfg.grip * (offroad ? 0.6 : 1) * (handbrake ? 0.24 : 1) * (inWater ? 0.3 : 1);
  nl *= Math.exp(-grip * dt);
  p.velF = nf; p.velL = nl;

  // ---- Integrate position ----
  let vx = fNew.x * p.velF + rNew.x * p.velL;
  let vz = fNew.z * p.velF + rNew.z * p.velL;
  p.x += vx * dt;
  p.z += vz * dt;

  // ---- World bounds ----
  const bound = WORLD_BOUND + 16;
  p.boundsCooldown -= dt;
  if (Math.abs(p.x) > bound) {
    p.x = Math.sign(p.x) * bound;
    if (Math.sign(vx) === Math.sign(p.x)) { vx *= -0.2; }
    if (p.boundsCooldown <= 0) { toast('لقد وصلت إلى حدود الخريطة', 'dark', 1600); p.boundsCooldown = 4; }
  }
  if (Math.abs(p.z) > bound) {
    p.z = Math.sign(p.z) * bound;
    if (Math.sign(vz) === Math.sign(p.z)) { vz *= -0.2; }
    if (p.boundsCooldown <= 0) { toast('لقد وصلت إلى حدود الخريطة', 'dark', 1600); p.boundsCooldown = 4; }
  }

  // ---- Terrain height & collisions ----
  p.y = env.heightAt(p.x, p.z);

  // Static colliders (arch posts, gantries, festival structures)
  p.hitCooldown -= dt;
  if (!locked) {
    const cols = world.colliders;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      const dx = p.x - c.x, dz = p.z - c.z;
      const rr = c.r + 1.35;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-6) {
        const d = Math.sqrt(d2);
        const nx = dx / d, nz = dz / d;
        const push = rr - d;
        p.x += nx * push; p.z += nz * push;
        const vn = vx * nx + vz * nz;
        if (vn < 0) {
          const closing = -vn;
          vx -= vn * nx * 1.3; vz -= vn * nz * 1.3;
          // re-project to car frame
          p.velF = (vx * fNew.x + vz * fNew.z) * 0.92;
          p.velL = (vx * rNew.x + vz * rNew.z) * 0.92;
          vx = fNew.x * p.velF + rNew.x * p.velL;
          vz = fNew.z * p.velF + rNew.z * p.velL;
          if (closing > 2.5 && p.hitCooldown <= 0) {
            impactFx(clamp(closing / 18, 0.25, 1.1));
            p.hitCooldown = 0.35;
            p.yawRate += (nx * rNew.x + nz * rNew.z) * closing * 0.035;
          }
        }
      }
    }
  }

  // Rival car collisions during a race
  if (race && (state === 'race' || state === 'finished') && rivals.length && rivals[0].mesh.group.visible) {
    for (const r of rivals) {
      // Finished rivals have crossed the line and are coasting to a stop; let the
      // player drive through them instead of turning them into a roadblock.
      if (r.finished) continue;
      const dx = p.x - r.x, dz = p.z - r.z;
      const minD = 3.0;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD && d2 > 1e-4) {
        const d = Math.sqrt(d2);
        const nx = dx / d, nz = dz / d;
        const overlap = minD - d;
        p.x += nx * overlap * 0.7; p.z += nz * overlap * 0.7;
        const vn = vx * nx + vz * nz;
        if (vn < 0) {
          const closing = -vn;
          vx -= vn * nx * 1.2; vz -= vn * nz * 1.2;
          p.velF = (vx * fNew.x + vz * fNew.z) * 0.95;
          p.velL = (vx * rNew.x + vz * rNew.z) * 0.95;
          vx = fNew.x * p.velF + rNew.x * p.velL;
          vz = fNew.z * p.velF + rNew.z * p.velL;
          if (closing > 2.5 && p.hitCooldown <= 0) {
            impactFx(clamp(closing / 20, 0.2, 0.8));
            p.hitCooldown = 0.35;
            r.speed *= 0.985;
          }
        }
      }
    }
  }

  p.velF = vx * fNew.x + vz * fNew.z;
  p.velL = vx * rNew.x + vz * rNew.z;

  // ---- Water ----
  p.splashCooldown -= dt;
  if (inWater) {
    p.velF *= Math.exp(-2.6 * dt);
    p.velL *= Math.exp(-2.6 * dt);
    p.waterTime += dt;
    if (p.splashCooldown <= 0 && Math.abs(p.velF) > 3) {
      audio.splash();
      p.splashCooldown = 1.6;
      if (save.settings.shake) camShake = Math.max(camShake, 0.4);
    }
    if (p.waterTime > 1.25 && !locked) {
      resetCarToRoad(true);
      toast('تم إخراجك من البحيرة!', 'cool', 1800);
      p.waterTime = 0;
    }
  } else {
    p.waterTime = 0;
  }

  // ---- Drift scoring (free roam) ----
  const speed = Math.hypot(p.velF, p.velL);
  const drifting = !locked && !offroad && !inWater && Math.abs(p.velL) > 5.2 && speed > 12;
  if (drifting && state === 'roam') {
    p.driftTime += dt;
    p.driftScore += Math.abs(p.velL) * speed * 0.055 * dt;
  } else if (p.driftTime > 0) {
    if (state === 'roam' && p.driftTime > 0.75 && p.driftScore > 45) {
      const cr = Math.round(p.driftScore);
      save.credits += cr; persistSave(); updateCreditsUI();
      toast('+' + formatNumber(cr) + ' CR · انزلاق رائع!', 'cool', 1700);
      audio.bonus();
    }
    p.driftTime = 0; p.driftScore = 0;
  }
  if (drifting && !driftTipShown) {
    driftTipShown = true;
    showCoach('انزلاق مثالي! أطلق النيترو عند الخروج من المنعطف', 3200);
  }

  // Off-road hint
  p.offroadTime = offroad ? (p.offroadTime || 0) + dt : 0;
  offroadTipCooldown -= dt;
  if (offroad && p.offroadTime > 0.8 && offroadTipCooldown <= 0 && speed > 8) {
    offroadTipCooldown = 26;
    showCoach('أنت على التراب — عُد إلى الطريق المعبّد لاستعادة سرعتك', 2800);
  }

  // ---- Body attitude (visual) ----
  const hF = env.heightAt(p.x + fNew.x * 1.5, p.z + fNew.z * 1.5);
  const hB = env.heightAt(p.x - fNew.x * 1.5, p.z - fNew.z * 1.5);
  const hR = env.heightAt(p.x + rNew.x * 0.95, p.z + rNew.z * 0.95);
  const hL = env.heightAt(p.x - rNew.x * 0.95, p.z - rNew.z * 0.95);
  const terrainPitch = -Math.atan2(hF - hB, 3.0);
  const pitchBody = -clamp(p.accelSmooth, -38, 24) * 0.0021;
  const targetPitch = clamp(terrainPitch + pitchBody, -0.55, 0.55);
  const terrainRoll = Math.atan2(hR - hL, 1.9);
  const leanRoll = clamp(p.yawRate * p.velF * 0.0034, -0.14, 0.14);
  const targetRoll = clamp(terrainRoll + leanRoll, -0.4, 0.4);
  p.pitch = damp(p.pitch, targetPitch, 7.5, dt);
  p.roll = damp(p.roll, targetRoll, 7.5, dt);
  p.spin += (p.velF / 0.45) * dt;

  // ---- Rumble shake ----
  if (save.settings.shake && !locked) {
    if (offroad && speed > 8) camShake = Math.max(camShake, 0.22);
    if (nitroOn) camShake = Math.max(camShake, 0.16);
  }
}

function updatePlayerVisuals(dt, t) {
  const p = player;
  const m = p.mesh;
  if (!m) return;
  const visY = p.inWater ? Math.max(p.y, WATER_Y - 0.3) : p.y;
  const speed = Math.hypot(p.velF, p.velL);
  const bob = Math.sin(t * 21) * 0.009 * clamp(speed / 25, 0, 1) + (p.offroad && speed > 6 ? Math.sin(t * 36) * 0.025 : 0);
  m.group.position.set(p.x, visY + 0.015 + bob, p.z);
  m.group.rotation.set(p.pitch, p.yaw, p.roll);

  // Wheels
  for (const s of m.wheels.spinners) s.rotation.x = p.spin;
  for (const pivot of m.wheels.frontPivots) pivot.rotation.y = p.steerVis * 0.44;
  // Brake glow
  const braking = state !== 'menu' && input.state.brake && state !== 'countdown' ? 1 : 0;
  const glow = clamp(braking * 0.55 + Math.abs(p.velL) * 0.03, 0, 0.85);
  for (const gm of m.glowMats) gm.opacity = glow;
  // Brake lights
  m.brakeMat.emissiveIntensity = braking ? 4.4 : 1.7;
  // Nitro flames
  for (let i = 0; i < m.flames.length; i++) {
    const f = m.flames[i];
    f.visible = p.nitroActive;
    if (p.nitroActive) {
      const k = 0.85 + 0.3 * Math.sin(t * 43 + i * 2.1);
      f.scale.set(1, 1, k);
      f.position.z = -2.95 - 0.25 * Math.sin(t * 37 + i);
    }
  }
}

function emitPlayerDust(dt) {
  if (!dustData) return;
  const p = player;
  if (state === 'menu' || state === 'countdown' || state === 'results') return;
  const speed = Math.hypot(p.velF, p.velL);
  if (speed < 5) return;
  const f = fwdOf(p.yaw), r = rightOf(p.yaw);
  const drifting = !p.offroad && Math.abs(p.velL) > 5.5 && speed > 11;
  const dusty = p.offroad && speed > 6;
  if (!dusty && !drifting) return;
  const rate = dusty ? 34 : 26;
  dustAcc += dt * rate;
  while (dustAcc >= 1) {
    dustAcc -= 1;
    const side = Math.random() > 0.5 ? 1 : -1;
    const bx = p.x - f.x * 1.85 + r.x * side * 0.85;
    const bz = p.z - f.z * 1.85 + r.z * side * 0.85;
    const by = Math.max(p.y, WATER_Y) + 0.22;
    const vx = -f.x * speed * 0.12 + (Math.random() - 0.5) * 1.6 + r.x * side * 0.7;
    const vz = -f.z * speed * 0.12 + (Math.random() - 0.5) * 1.6 + r.z * side * 0.7;
    const vy = 0.9 + Math.random() * 1.4;
    if (dusty) spawnDust(bx, by, bz, vx, vy, vz, 0.8, 0.66, 0.45, 0.75 + Math.random() * 0.5);
    else spawnDust(bx, by, bz, vx, vy, vz, 0.82, 0.82, 0.86, 0.65 + Math.random() * 0.45);
  }
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();
const focusVec = { x: 0, y: 0, z: 0 };

function menuCamDesired(t) {
  const p = player;
  const f = fwdOf(p.yaw), r = rightOf(p.yaw);
  const aspect = camera.aspect;
  const portrait = aspect < 0.88;
  const a = 0.56 + Math.sin(t * 0.13) * 0.28;
  const dist = (portrait ? 12.8 : 10.4) + Math.sin(t * 0.09) * 0.55;
  const cx = p.x + (f.x * Math.cos(a) + r.x * Math.sin(a)) * dist;
  const cz = p.z + (f.z * Math.cos(a) + r.z * Math.sin(a)) * dist;
  const groundY = env.heightAt(cx, cz);
  const cy = Math.max(p.y + (portrait ? 2.7 : 2.15), groundY + 1.4) + Math.sin(t * 0.11) * 0.12;
  // camera right vector from camera toward the car
  const fx = p.x - cx, fy = p.y + 0.85 - cy, fz = p.z - cz;
  const fl = Math.hypot(fx, fy, fz) || 1;
  const camRightX = -fz / fl, camRightZ = fx / fl;
  let shift = aspect > 1.28 ? 2.35 : aspect > 1.0 ? 1.15 : 0;
  return {
    x: cx, y: cy, z: cz,
    lx: p.x + camRightX * shift,
    ly: p.y + 0.92 + (portrait ? 2.25 : 0),
    lz: p.z + camRightZ * shift,
    fov: portrait ? 52 : 45
  };
}

function updateMenuCamera(dt, t, snap) {
  const d = menuCamDesired(t);
  if (snap) {
    camPos.set(d.x, d.y, d.z);
    camLook.set(d.lx, d.ly, d.lz);
    camFov = d.fov;
  } else {
    camPos.x = damp(camPos.x, d.x, 2.4, dt);
    camPos.y = damp(camPos.y, d.y, 2.4, dt);
    camPos.z = damp(camPos.z, d.z, 2.4, dt);
    camLook.x = damp(camLook.x, d.lx, 3.2, dt);
    camLook.y = damp(camLook.y, d.ly, 3.2, dt);
    camLook.z = damp(camLook.z, d.lz, 3.2, dt);
    camFov = damp(camFov, d.fov, 2.2, dt);
  }
  camera.position.copy(camPos);
  camera.lookAt(camLook);
  if (Math.abs(camera.fov - camFov) > 0.02) { camera.fov = camFov; camera.updateProjectionMatrix(); }
}

function updateDriveCamera(dt, t) {
  const p = player;
  const mode = CAM_MODES[camMode];
  const f = fwdOf(p.yaw);
  const speedAbs = Math.abs(p.velF);
  const speedFrac = clamp(speedAbs / 70, 0, 1);
  const visY = p.inWater ? Math.max(p.y, WATER_Y - 0.3) : p.y;
  let lookX, lookY, lookZ, targetFov;

  if (mode.hood) {
    const dx = p.x + f.x * 0.35, dz = p.z + f.z * 0.35;
    const dy = visY + 1.3 + Math.sin(t * 22) * 0.006 * speedFrac;
    camPos.x = damp(camPos.x, dx, 20, dt);
    camPos.y = damp(camPos.y, dy, 20, dt);
    camPos.z = damp(camPos.z, dz, 20, dt);
    lookX = p.x + f.x * 16; lookZ = p.z + f.z * 16; lookY = visY + 1.15;
    targetFov = mode.fov + speedFrac * 8 + (p.nitroActive ? 8 : 0);
  } else {
    const dist = mode.dist + speedFrac * 1.5 + (state === 'countdown' ? -0.4 : 0);
    const height = mode.height - speedFrac * 0.25;
    const sideAng = state === 'countdown' ? 0.6 : 0;
    const ang = p.yaw + Math.PI + sideAng;
    const dx = p.x + Math.sin(ang) * dist;
    const dz = p.z + Math.cos(ang) * dist;
    const groundY = env.heightAt(dx, dz);
    const dy = Math.max(visY + height, groundY + 1.5);
    const lam = state === 'countdown' ? 3.0 : 5.2;
    camPos.x = damp(camPos.x, dx, lam, dt);
    camPos.y = damp(camPos.y, dy, 4.2, dt);
    camPos.z = damp(camPos.z, dz, lam, dt);
    const la = state === 'countdown' ? 2.6 : mode.look;
    lookX = p.x + f.x * la; lookZ = p.z + f.z * la; lookY = visY + 1.25;
    targetFov = mode.fov + speedFrac * 6 + (p.nitroActive ? 8 : 0) - (state === 'countdown' ? 2 : 0);
  }

  const minY = env.heightAt(camPos.x, camPos.z) + (mode.hood ? 0.6 : 1.15);
  if (camPos.y < minY) camPos.y = minY;

  camLook.x = damp(camLook.x, lookX, 9, dt);
  camLook.y = damp(camLook.y, lookY, 9, dt);
  camLook.z = damp(camLook.z, lookZ, 9, dt);
  camFov = damp(camFov, targetFov, 3.6, dt);

  camShake = damp(camShake, 0, 5.5, dt);
  const sh = save.settings.shake ? camShake : 0;
  camera.position.set(
    camPos.x + Math.sin(t * 61) * sh * 0.17,
    camPos.y + Math.sin(t * 73 + 1.3) * sh * 0.13,
    camPos.z + Math.sin(t * 67 + 2.1) * sh * 0.17
  );
  camera.lookAt(camLook);
  if (Math.abs(camera.fov - camFov) > 0.02) { camera.fov = camFov; camera.updateProjectionMatrix(); }
}

function updateCamera(dt, t) {
  if (state === 'menu') updateMenuCamera(dt, t, false);
  else updateDriveCamera(dt, t);
}

// ---------------------------------------------------------------------------
// HUD rendering
// ---------------------------------------------------------------------------
function setText(el, v) {
  if (el && el._txt !== v) { el._txt = v; el.textContent = v; }
}

function updateHud(dt, t) {
  if (state === 'menu') return;
  const p = player;
  const kmh = Math.round(Math.abs(p.velF) * 3.6);
  setText(dom.speedVal, String(kmh));
  const arc = 386.4 * (1 - clamp(kmh / 280, 0, 1));
  const arcStr = arc.toFixed(1);
  if (dom.speedArc._arc !== arcStr) { dom.speedArc._arc = arcStr; dom.speedArc.style.strokeDashoffset = arcStr; }

  let gear = 'N';
  if (state !== 'countdown') {
    if (p.velF < -0.8) gear = 'R';
    else if (Math.abs(p.velF) > 0.7 || input.state.throttle) {
      const cfg = cfgOf(playerCarId);
      const ratio = clamp(Math.abs(p.velF) / cfg.topSpeed, 0, 1.2);
      gear = String(1 + Math.min(5, Math.floor(ratio * 5.2)));
    }
  }
  setText(dom.gearVal, gear);

  const nPct = Math.round(clamp(p.nitro, 0, 100));
  setText(dom.nitroPct, nPct + '%');
  const nw = nPct + '%';
  if (dom.nitroFill._w !== nw) { dom.nitroFill._w = nw; dom.nitroFill.style.width = nw; }
  dom.hud.classList.toggle('nitro-on', !!p.nitroActive);

  if (race) {
    const ev = race.event;
    const pos = playerLivePos();
    setText(dom.statPos, pos + '/' + (rivals.length + 1));
    const tShown = state === 'countdown' ? 0 : (state === 'finished' || state === 'results') ? race.finalTime : race.time;
    setText(dom.statTime, formatTime(tShown));
    let lap = 1;
    if (race.route.closed) {
      const total = ev.laps;
      if (state === 'finished' || state === 'results') lap = total;
      else lap = clamp(1 + Math.floor((race.playerU - race.gateS) / race.route.length + 1e-6), 1, total);
      setText(dom.statLap, lap + '/' + total);
    } else {
      setText(dom.statLap, '1/1');
    }
    const totalDist = Math.max(1, race.finishU - race.playerU0);
    const pct = clamp((race.playerU - race.playerU0) / totalDist, 0, 1) * 100;
    const pw = pct.toFixed(1) + '%';
    if (dom.raceProgress._w !== pw) { dom.raceProgress._w = pw; dom.raceProgress.style.width = pw; }

    // Direction arrow to the next checkpoint
    const cp = race.cpList[race.nextCP];
    if (cp) {
      const dx = cp.x - p.x, dz = cp.z - p.z;
      const dist = Math.hypot(dx, dz);
      const rel = wrapAngle(Math.atan2(dx, dz) - p.yaw);
      const deg = (rel * 180 / Math.PI).toFixed(1) + 'deg';
      if (dom.dirArrowIcon._deg !== deg) { dom.dirArrowIcon._deg = deg; dom.dirArrowIcon.style.transform = 'rotate(' + deg + ')'; }
      setText(dom.dirDist, Math.max(0, Math.round(dist)) + ' م');
      setText(dom.dirLabel, cp.final ? 'خط النهاية' : 'نقطة التفتيش');
    }
  }

  // FX overlays
  const sl = clamp((kmh - 115) / 95, 0, 1) * 0.42 + (p.nitroActive ? 0.2 : 0);
  const slStr = sl.toFixed(2);
  if (dom.speedLines._o !== slStr) { dom.speedLines._o = slStr; dom.speedLines.style.opacity = slStr; }
  const ntStr = p.nitroActive ? '1' : '0';
  if (dom.nitroTint._o !== ntStr) { dom.nitroTint._o = ntStr; dom.nitroTint.style.opacity = ntStr; }
  const hfStr = clamp(hitFlashVal, 0, 1).toFixed(2);
  if (dom.hitFlash._o !== hfStr) { dom.hitFlash._o = hfStr; dom.hitFlash.style.opacity = hfStr; }
}

// ---------------------------------------------------------------------------
// Simulation step
// ---------------------------------------------------------------------------
function updateAmbientTimers(dt) {
  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) dom.raceBanner.classList.add('hidden');
  }
  if (cdGoTimer > 0) {
    cdGoTimer -= dt;
    if (cdGoTimer <= 0) dom.countdown.classList.add('hidden');
  }
  if (lampOffTimer > 0) {
    lampOffTimer -= dt;
    if (lampOffTimer <= 0 && race) {
      world.setStartLamps(race.event.routeId, 0);
      lampOffTimer = -1;
    }
  }
  hitFlashVal = Math.max(0, hitFlashVal - dt * 2.2);
  if (dom.dirArrowIcon.parentElement.style.visibility === 'hidden' && state === 'race') {
    dom.dirArrowIcon.parentElement.style.visibility = '';
  }
}

function simulate(dt) {
  updateAmbientTimers(dt);

  if (state === 'roam') {
    updatePlayer(dt);
  } else if (state === 'countdown') {
    updatePlayer(dt);
    updateCountdown(dt);
  } else if (state === 'race') {
    updatePlayer(dt);
    if (state === 'race') updateRace(dt);
  } else if (state === 'finished') {
    updatePlayer(dt);
    updateRivals(dt);
    raceFinishDelay -= dt;
    if (raceFinishDelay <= 0 && !resultsShown) showResults();
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  const rawDt = Math.min(0.05, Math.max(0.0001, (now - lastTime) / 1000 || 0.016));
  lastTime = now;
  worldT += rawDt;

  if (!paused) simulate(rawDt);
  updateCamera(paused ? 0 : rawDt, worldT);

  const visualDt = paused ? 0 : rawDt;
  updatePlayerVisuals(visualDt, worldT);
  emitPlayerDust(visualDt);
  updateDust(visualDt);

  // Ambient world + engine audio
  focusVec.x = player.x; focusVec.y = player.y; focusVec.z = player.z;
  if (world) world.update(rawDt, worldT, focusVec);
  updateCpGate(worldT);

  const cfg = cfgOf(playerCarId);
  const ratio = clamp(Math.abs(player.velF) / cfg.topSpeed, 0, 1.2);
  const driving = !paused && (state === 'roam' || state === 'race' || state === 'finished' || state === 'countdown');
  if (audio && audio.ctx) {
    audio.setEngine({
      active: driving,
      ratio,
      throttle: driving && !paused && input.state.throttle && state !== 'countdown' ? 1 : 0,
      nitro: player.nitroActive,
      offroad: player.offroad,
      slip: Math.abs(player.velL) / 12,
      speed: Math.abs(player.velF)
    });
  }

  updateHud(rawDt, worldT);
  drawMinimap(worldT);
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------------------
// State transitions
// ---------------------------------------------------------------------------
function enterRoam(opts = {}) {
  const fromMenu = !!opts.fromMenu;
  ensureAudio();
  closeAllModals();
  paused = false; resultsShown = false;
  if (race) world.setStartLamps(race.event.routeId, 0);
  race = null;
  bannerTimer = 0; lampOffTimer = -1; cdGoTimer = 0;
  dom.menu.classList.add('menu-out');
  dom.hud.classList.remove('hidden');
  dom.countdown.classList.add('hidden');
  dom.raceBanner.classList.add('hidden');
  if (cpGate) cpGate.group.visible = false;
  hideRivals();
  dom.hud.classList.remove('nitro-on');

  state = 'roam';
  setHudState('roam');
  activeEvent = pickNextEvent();

  if (fromMenu) {
    const route = world.routes.festival;
    const pose = route.poseAt(24, 0);
    setPlayerPose(pose.x, pose.z, Math.atan2(pose.tx, pose.tz), pose.y);
    camShake = 0;
  } else {
    resetCarToRoad(true);
  }
  player.nitro = 100; player.nitroWasOn = false; player.nitroActive = false; player.nitroDepleted = false;

  dom.hudMode.textContent = 'استكشاف حر';
  dom.hudEventName.textContent = 'مهرجان هورايزون · المكسيك';
  dom.dirArrowIcon.parentElement.style.visibility = '';
  refreshMenu();
  input.clearTouches();
  if (fromMenu) {
    showCoach(input.touchCapable
      ? 'استخدم أزرار التوجيه والغاز في الأسفل، واضغط "ابدأ السباق" عندما تكون جاهزًا'
      : 'قُد بـ W A S D — واضغط "ابدأ السباق" عندما تكون جاهزًا', 5400);
  } else {
    showCoach('استكشاف حر — اضغط "السباقات" لاختيار تحدٍّ جديد', 3600);
  }
}

function goHome() {
  closeAllModals();
  paused = false; resultsShown = false;
  if (race) world.setStartLamps(race.event.routeId, 0);
  race = null;
  if (cpGate) cpGate.group.visible = false;
  hideRivals();
  dom.hud.classList.add('hidden');
  dom.menu.classList.remove('menu-out');
  dom.countdown.classList.add('hidden');
  dom.raceBanner.classList.add('hidden');
  dom.hud.classList.remove('nitro-on');
  bannerTimer = 0; lampOffTimer = -1; cdGoTimer = 0;
  state = 'menu';
  setHudState('menu');
  applyShowcasePose();
  updateMenuCamera(0, 0, true);
  refreshMenu();
  input.clearTouches();
  if (audio && audio.ctx) audio.setEngine({ active: false });
}

function fillPauseStats() {
  const inRace = state !== 'roam' && race;
  dom.pauseRestartBtn.classList.toggle('hidden', !inRace);
  dom.pauseQuitBtn.classList.toggle('hidden', !inRace);
  let a, b, c;
  if (inRace) {
    a = ['السباق', race.event.nameAr];
    b = ['المركز', playerLivePos() + '/' + (rivals.length + 1)];
    c = ['الزمن', formatTime(race.time)];
  } else {
    const cfg = cfgOf(playerCarId);
    a = ['الوضع', 'استكشاف حر'];
    b = ['السرعة', Math.round(Math.abs(player.velF) * 3.6) + ' كم/س'];
    c = ['الكريدي', formatNumber(save.credits)];
  }
  dom.pauseStats.innerHTML =
    `<div><small>${a[0]}</small><b>${a[1]}</b></div>` +
    `<div><small>${b[0]}</small><b>${b[1]}</b></div>` +
    `<div><small>${c[0]}</small><b>${c[1]}</b></div>`;
}

function togglePause(force) {
  if (state === 'menu' || state === 'results' || state === 'finished') return;
  const next = force !== undefined ? force : !paused;
  if (next === paused) return;
  if (next) {
    paused = true;
    fillPauseStats();
    dom.pauseModal.classList.remove('hidden');
    input.clearTouches();
    if (audio && audio.ctx) audio.setEngine({ active: false });
  } else {
    paused = false;
    dom.pauseModal.classList.add('hidden');
    dom.settingsModal.classList.add('hidden');
    lastTime = performance.now();
  }
}

function cycleCamera() {
  if (state === 'menu') return;
  camMode = (camMode + 1) % CAM_MODES.length;
  toast(CAM_MODES[camMode].name, 'dark', 1300);
  ensureAudio(); if (audio) audio.click();
}

function handleAction(action) {
  if (action === 'pause') {
    if (paused) {
      if (!dom.settingsModal.classList.contains('hidden')) {
        closeModal(dom.settingsModal);
      } else {
        togglePause(false);
      }
    } else if (state === 'menu') {
      if (!dom.eventsModal.classList.contains('hidden')) closeModal(dom.eventsModal);
      else if (!dom.garageModal.classList.contains('hidden')) closeModal(dom.garageModal);
      else if (!dom.settingsModal.classList.contains('hidden')) closeModal(dom.settingsModal);
    } else if (state === 'results') {
      enterRoam({ fromMenu: false });
    } else {
      togglePause(true);
    }
  } else if (action === 'reset') {
    if (!paused && (state === 'roam' || state === 'race')) resetCarToRoad();
  } else if (action === 'mute') {
    toggleSound();
  } else if (action === 'camera') {
    cycleCamera();
  }
}

// ---------------------------------------------------------------------------
// Event wiring
// ---------------------------------------------------------------------------
function onResize() {
  if (!renderer) return;
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function bindUI() {
  const clickSfx = () => { ensureAudio(); if (audio) audio.click(); };

  dom.playBtn.addEventListener('click', () => { clickSfx(); enterRoam({ fromMenu: true }); });
  dom.garageBtn.addEventListener('click', () => { clickSfx(); openGarage(); });
  dom.eventsBtn.addEventListener('click', () => { clickSfx(); openEvents(); });
  dom.menuSettingsBtn.addEventListener('click', () => { clickSfx(); renderSettings(); openModal(dom.settingsModal); });

  dom.startRaceBtn.addEventListener('click', () => { clickSfx(); startRace(activeEvent.id); });
  dom.openEventsBtn.addEventListener('click', () => { clickSfx(); openEvents(); });
  dom.soundBtn.addEventListener('click', () => { toggleSound(); });
  dom.pauseBtn.addEventListener('click', () => { togglePause(true); });

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      clickSfx();
      const id = btn.dataset.close;
      if (id === 'pauseModal') { togglePause(false); return; }
      const el = $(id);
      if (el) closeModal(el);
    });
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target !== modal) return;
      if (modal === dom.resultsModal) return;
      if (modal === dom.pauseModal) { togglePause(false); return; }
      closeModal(modal);
    });
  });

  document.querySelectorAll('.switch[data-setting]').forEach(sw => {
    sw.addEventListener('click', () => toggleSetting(sw.dataset.setting));
  });

  dom.eventList.addEventListener('click', e => {
    const btn = e.target.closest('[data-race]');
    if (!btn) return;
    clickSfx();
    startRace(btn.dataset.race);
  });

  dom.garageList.addEventListener('click', e => {
    const btn = e.target.closest('[data-pick]');
    if (!btn) return;
    clickSfx();
    selectCar(btn.dataset.pick);
  });

  dom.resumeBtn.addEventListener('click', () => { clickSfx(); togglePause(false); });
  dom.pauseRestartBtn.addEventListener('click', () => {
    clickSfx();
    if (!race) return;
    const id = race.event.id;
    togglePause(false);
    startRace(id);
  });
  dom.pauseResetBtn.addEventListener('click', () => {
    clickSfx();
    togglePause(false);
    resetCarToRoad();
  });
  dom.pauseSettingsBtn.addEventListener('click', () => { clickSfx(); renderSettings(); openModal(dom.settingsModal); });
  dom.pauseQuitBtn.addEventListener('click', () => {
    clickSfx();
    togglePause(false);
    enterRoam({ fromMenu: false });
  });
  dom.pauseHomeBtn.addEventListener('click', () => { clickSfx(); goHome(); });

  dom.nextRaceBtn.addEventListener('click', () => {
    clickSfx();
    const idx = EVENTS.indexOf(activeEvent);
    const next = EVENTS[(idx + 1) % EVENTS.length];
    startRace(next.id);
  });
  dom.replayBtn.addEventListener('click', () => { clickSfx(); startRace(activeEvent.id); });
  dom.roamBtn.addEventListener('click', () => { clickSfx(); enterRoam({ fromMenu: false }); });

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
  window.addEventListener('pointerdown', () => { ensureAudio(); }, { once: true, capture: true });
  window.addEventListener('keydown', () => { ensureAudio(); }, { once: true, capture: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !paused && (state === 'roam' || state === 'race' || state === 'countdown')) {
      togglePause(true);
    }
  });
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
async function boot() {
  buildGaugeTicks();
  setLoader(6, 'جارٍ تشغيل المحرك…');
  await nextFrame(); await nextFrame();

  renderer = new THREE.WebGLRenderer({
    canvas: $('game'), antialias: !isMobile, powerPreference: 'high-performance', alpha: false
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(58, window.innerWidth / Math.max(1, window.innerHeight), 0.3, 3400);
  camera.position.set(10, 8, 130);

  audio = new GameAudio();
  audio.enabled = !!save.settings.sound;
  audio.musicOn = !!save.settings.music;
  audio.sfxOn = !!save.settings.sfx;
  audio.volume = 0.85;

  input = createInput({ onAction: handleAction });
  if (save.settings.tilt) input.setTiltEnabled(true);

  setLoader(18, 'توليد الجبال والطرق والبحيرة…');
  await nextFrame(); await nextFrame();
  world = buildWorld(scene, renderer, THREE, { mobile: isMobile });
  env = world;

  setLoader(62, 'تجهيز السيارات والبوابات…');
  await nextFrame(); await nextFrame();
  buildPlayerCar(save.carId);
  buildRivals();
  cpGate = createCheckpointGate();
  createDust();
  minimapCtx = dom.minimap.getContext('2d');
  createMinimapBase();

  setLoader(86, 'ضبط لوحة القيادة…');
  await nextFrame(); await nextFrame();
  bindUI();
  renderSettings();
  activeEvent = pickNextEvent();
  applyShowcasePose();

  state = 'menu';
  setHudState('menu');
  dom.hud.classList.add('hidden');
  refreshMenu();
  updateMenuCamera(0, 0, true);

  lastTime = performance.now();
  requestAnimationFrame(frame);

  // Small debug/automation hook (handy for testing and QA).
  window.__h5 = {
    get state() { return state; },
    get paused() { return paused; },
    get player() { return player; },
    get race() { return race; },
    get rivals() { return rivals; },
    get save() { return save; },
    get camMode() { return camMode; },
    startRace, enterRoam, goHome, togglePause, resetCarToRoad, handleAction,
    EVENTS, CAR_CONFIGS
  };

  setLoader(100, 'جاهز!');
  await new Promise(r => setTimeout(r, 420));
  dom.loader.classList.add('done');
  setTimeout(() => { dom.loader.style.display = 'none'; }, 700);
  setTimeout(() => {
    if (state === 'menu') showCoach('مرحبًا بك في مهرجان هورايزون المكسيك — اضغط PLAY للانطلاق', 4200);
  }, 900);
}

boot().catch(err => {
  console.error(err);
  const txt = document.getElementById('loaderText');
  if (txt) txt.textContent = 'تعذر تشغيل اللعبة: ' + (err && err.message ? err.message : err);
});
