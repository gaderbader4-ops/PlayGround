// أسطورة المكعبات — application shell: world streaming, controls, HUD, audio and game loop.
import { createAtlasCanvas, createBlockIcon, blockParticleColor } from './atlas.js';
import { Renderer } from './renderer.js';
import { World } from './world.js';
import { CH, WH } from './worldgen.js';
import { Player, raycast, canPlaceAt, PLAYER, heroYaw } from './player.js';
import { B, BLOCKS, HOTBAR, isCross, isSolid, isReplaceable } from './blocks.js';
import { computeEnvironment, formatClock, periodName } from './environment.js';
import { GameAudio } from './audio.js';
import { clamp } from './math.js';

const SEED = 20261226;
const SAVE_KEY = 'cube-legend-save-v1';
const START_HOUR = 17.2;
const DAY_SECONDS = 960;
const RENDER_DIST = { fancy: 5, balanced: 4, performance: 3 };
const QUALITY_LABEL = { fancy: 'فاخر · ظلال 2048', balanced: 'متوازن · ظلال 1024', performance: 'سريع · مدى أقصر' };
const TIME_PRESETS = [5.9, 12.5, 17.25, 22.5];

const $ = (id) => document.getElementById(id);
const canvas = $('game');
const ui = {
  hud: $('hud'), start: $('start-screen'), pause: $('pause-screen'), fade: $('fade'),
  fatal: $('fatal'), fatalMsg: $('fatal-msg'),
  status: document.querySelector('.hud-status'), period: $('hud-period'), clock: $('hud-clock'),
  crosshair: $('crosshair'), mineMeter: $('mine-meter'), mineFill: $('mine-fill'),
  toast: $('toast'), hotbar: $('hotbar'), hints: $('desktop-hints'), touch: $('touch-controls'),
  joystick: $('joystick'), joyKnob: $('joy-knob'),
  startQuality: $('start-quality'), pauseQuality: $('pause-quality'), pauseQualityNote: $('pause-quality-note'),
  timeSlider: $('time-slider'), pauseTimeLabel: $('pause-time-label'), timePresets: $('time-presets'),
  sensSlider: $('sens-slider'), sensLabel: $('sens-label'),
  flowToggle: $('flow-toggle'), flowLabel: $('flow-label'),
  btnMute: $('btn-mute'), btnPause: $('btn-pause'), btnStart: $('btn-start'),
  btnHowto: $('btn-howto'), howto: $('howto'),
  btnResume: $('btn-resume'), btnClosePause: $('btn-close-pause'),
  btnRespawn: $('btn-respawn'), btnReset: $('btn-reset'),
};

// ---------------------------------------------------------------- state ----
let atlas, renderer, world, player, audio, env;
let state = 'menu';
let quality = 'fancy';
let selected = 0;
let sensitivity = 1;
let muted = false;
let hour = START_HOUR;
let dayFlow = true;
let isTouchLayout = false;

let time = 0, last = performance.now(), menuT = 0, fovBoost = 0;
let targetInfo = null, mining = null, swing = 0, placeCooldown = 0, prevUse = false;
let queuedPlace = false, queuedMine = false;
let particles = [];
let lightsCache = { positions: new Float32Array(32), colors: new Float32Array(24), count: 0 };
let lightTimer = 0, lightsDirty = true;
let saveTimer = 0;
let toastTimer = 0;
let lastJumpTap = 0, lastPlaceTap = 0, resetArmedUntil = 0;
let lastPeriod = '', lastClock = '', lastNight = null;

const keys = new Set();
const mouse = { left: false, right: false };
const drag = { active: false, x: 0, y: 0 };
const touch = { moveX: 0, moveZ: 0, jump: false, sprint: false, down: false, attack: false, use: false };
const lookPointers = new Map();
const joystick = { id: null };

// --------------------------------------------------------------- storage ----
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === 'object' ? data : {};
  } catch { return {}; }
}

function writeSave() {
  if (!world) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      edits: world.exportEdits(), quality, selected, sensitivity, muted,
    }));
  } catch { /* storage may be full or blocked */ }
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(writeSave, 450);
}

function showFatal(error) {
  console.error(error);
  if (ui.start) ui.start.hidden = true;
  if (ui.hud) ui.hud.hidden = true;
  if (ui.fatal) ui.fatal.hidden = false;
  if (error && ui.fatalMsg) {
    const msg = String(error.message || error);
    ui.fatalMsg.textContent = /WebGL2/i.test(msg)
      ? 'يبدو أن متصفحك لا يدعم WebGL2. جرّب تحديث المتصفح أو تفعيل تسريع الرسومات ثم أعد المحاولة.'
      : `حدث خطأ غير متوقع أثناء تشغيل المحرك: ${msg}`;
  }
}

// ------------------------------------------------------------ HUD helpers ----
function showToast(text, ms = 1500) {
  if (!ui.toast) return;
  ui.toast.textContent = text;
  ui.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), ms);
}

function refreshHotbar() {
  Array.from(ui.hotbar.children).forEach((el, i) => {
    el.classList.toggle('selected', i === selected);
    el.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
  });
}

function buildHotbar() {
  ui.hotbar.innerHTML = '';
  HOTBAR.forEach((id, i) => {
    const def = BLOCKS[id];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot';
    slot.dataset.slot = String(i);
    slot.setAttribute('aria-label', `${def.nameAr} (${i + 1})`);
    slot.title = `${def.nameAr} — ${i + 1}`;
    slot.appendChild(createBlockIcon(atlas, id, 96));
    const key = document.createElement('span');
    key.className = 'slot-key';
    key.textContent = String(i + 1);
    slot.appendChild(key);
    ui.hotbar.appendChild(slot);
  });
  refreshHotbar();
}

function selectSlot(index, silent = false) {
  const next = ((index % HOTBAR.length) + HOTBAR.length) % HOTBAR.length;
  if (next === selected) {
    if (!silent) showToast(BLOCKS[HOTBAR[selected]].nameAr);
    return;
  }
  selected = next;
  refreshHotbar();
  showToast(BLOCKS[HOTBAR[selected]].nameAr);
  audio?.uiClick();
  scheduleSave();
}

function syncStatus(force = false) {
  env = computeEnvironment(hour);
  const period = periodName(hour);
  const clock = formatClock(hour);
  if (force || period !== lastPeriod) { ui.period.textContent = period; lastPeriod = period; }
  if (force || clock !== lastClock) { ui.clock.textContent = clock; lastClock = clock; }
  const night = env.night > 0.55;
  if (force || night !== lastNight) { ui.status.classList.toggle('night', night); lastNight = night; }
  const label = `${period} · ${clock}`;
  if (ui.pauseTimeLabel.textContent !== label) ui.pauseTimeLabel.textContent = label;
  if (document.activeElement !== ui.timeSlider && Math.abs(parseFloat(ui.timeSlider.value) - hour) > 0.06) {
    ui.timeSlider.value = String(hour.toFixed(2));
  }
  Array.from(ui.timePresets.children).forEach((btn) => {
    btn.classList.toggle('active', Math.abs(parseFloat(btn.dataset.hour) - hour) < 0.8);
  });
}

function syncQualityUI() {
  [ui.startQuality, ui.pauseQuality].forEach((group) => {
    Array.from(group.children).forEach((btn) => {
      const on = btn.dataset.quality === quality;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
  ui.pauseQualityNote.textContent = QUALITY_LABEL[quality];
}

function syncSettingsUI() {
  ui.sensSlider.value = String(sensitivity.toFixed(2));
  ui.sensLabel.textContent = `${sensitivity.toFixed(1)}×`;
  ui.flowToggle.setAttribute('aria-checked', dayFlow ? 'true' : 'false');
  ui.flowLabel.textContent = dayFlow ? 'مفعّل' : 'متوقف';
  ui.btnMute.classList.toggle('muted', muted);
  ui.btnMute.setAttribute('aria-pressed', muted ? 'true' : 'false');
  ui.btnMute.setAttribute('aria-label', muted ? 'تشغيل الصوت' : 'كتم الصوت');
}

// ------------------------------------------------------- viewport & world ----
let hintsTimer = 0, resizeTimer = 0, everLocked = false;

function coarseOrNarrow() {
  return window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 820;
}

function updateTouchLayout() {
  const next = coarseOrNarrow();
  isTouchLayout = next;
  document.body.classList.toggle('touch', next);
}

function resize() {
  updateTouchLayout();
  if (!renderer) return;
  const cssW = Math.max(2, window.innerWidth), cssH = Math.max(2, window.innerHeight);
  const dpr = window.devicePixelRatio || 1;
  let scale = quality === 'fancy' ? 2 : quality === 'balanced' ? 1.5 : 1;
  if (isTouchLayout) scale = Math.min(scale, quality === 'fancy' ? 1.5 : 1.25);
  scale = Math.min(scale, dpr);
  const maxPixels = quality === 'performance' ? 850000 : quality === 'balanced' ? 1500000 : 2600000;
  let w = cssW * scale, h = cssH * scale;
  const k = Math.min(1, Math.sqrt(maxPixels / Math.max(1, w * h)));
  w = Math.max(2, Math.round(w * k));
  h = Math.max(2, Math.round(h * k));
  if (renderer.width !== w || renderer.height !== h) renderer.setSize(w, h);
}

function preloadSync(rd, cx, cz) {
  const list = [];
  for (let dz = -rd; dz <= rd; dz++) for (let dx = -rd; dx <= rd; dx++) list.push([dx, dz, dx * dx + dz * dz]);
  list.sort((a, b) => a[2] - b[2]);
  for (const [dx, dz] of list) world.ensureChunk(cx + dx, cz + dz);
  for (const [dx, dz] of list) {
    const c = world.getChunk(cx + dx, cz + dz);
    if (c && c.meshDirty) renderer.syncChunk(world, c);
  }
}

function setQuality(name, announce = true) {
  if (!RENDER_DIST[name] || name === quality) return;
  quality = name;
  renderer.setQuality(name);
  syncQualityUI();
  resize();
  lightsDirty = true;
  if (announce) showToast(`مستوى الجرافيك: ${QUALITY_LABEL[name].split(' · ')[0]}`);
  scheduleSave();
}

function setState(next) {
  state = next;
  document.body.dataset.state = next;
  ui.hud.hidden = next === 'menu';
  ui.start.hidden = next !== 'menu';
  ui.pause.hidden = next !== 'paused';
  if (next !== 'playing') ui.hints.classList.add('dim');
}

// ----------------------------------------------------------- state changes ----
function requestPointerLock() {
  if (isTouchLayout) return;
  try {
    const p = canvas.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch { /* pointer lock is optional; drag-look stays available */ }
}

function blurActive() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

function startGame() {
  if (state !== 'menu') return;
  audio.ensure();
  audio.uiClick();
  blurActive();
  ui.fade.classList.add('on');
  if (!isTouchLayout) requestPointerLock();
  setTimeout(() => {
    setState('playing');
    ui.hints.classList.remove('dim');
    hintsTimer = 0;
    last = performance.now();
    menuT = 0;
    showToast(BLOCKS[HOTBAR[selected]].nameAr);
    requestAnimationFrame(() => ui.fade.classList.remove('on'));
  }, 170);
}

function clearHeldInputs() {
  keys.clear();
  mouse.left = mouse.right = false;
  drag.active = false;
  touch.jump = touch.attack = touch.use = touch.down = touch.sprint = false;
  queuedPlace = queuedMine = false;
  resetJoystick();
  document.querySelectorAll('#touch-controls .pressed').forEach((el) => el.classList.remove('pressed'));
}

function pauseGame() {
  if (state !== 'playing') return;
  setState('paused');
  clearHeldInputs();
  mining = null;
  targetInfo = null;
  placeCooldown = 0;
  prevUse = false;
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  syncStatus(true);
  syncSettingsUI();
  disarmReset();
  audio?.uiClick();
  writeSave();
}

function resumeGame() {
  if (state !== 'paused') return;
  audio.ensure();
  audio.uiClick();
  blurActive();
  setState('playing');
  ui.hints.classList.remove('dim');
  hintsTimer = 0;
  disarmReset();
  last = performance.now();
  if (!isTouchLayout) requestPointerLock();
}

function toggleMute() {
  muted = !muted;
  audio.ensure();
  audio.setMuted(muted);
  syncSettingsUI();
  showToast(muted ? 'تم كتم الصوت' : 'تم تشغيل الصوت');
  scheduleSave();
}

function toggleFly() {
  if (state !== 'playing') return;
  player.flying = !player.flying;
  if (player.flying) player.vel[1] = Math.max(player.vel[1], 0);
  document.body.classList.toggle('flying', player.flying);
  showToast(player.flying ? 'وضع الطيران: مفعّل' : 'وضع الطيران: متوقف');
  audio?.uiClick();
}

function disarmReset() {
  resetArmedUntil = 0;
  ui.btnReset.classList.remove('armed');
  ui.btnReset.textContent = 'حذف العالم';
}

function respawnPlayer() {
  player.reset(world);
  player.flying = false;
  document.body.classList.remove('flying');
  mining = null;
  targetInfo = null;
  particles = [];
  fovBoost = 0;
  const cx = Math.floor(player.pos[0] / CH), cz = Math.floor(player.pos[2] / CH);
  preloadSync(RENDER_DIST[quality], cx, cz);
  lightsDirty = true;
  showToast('عدت إلى نقطة البداية');
}

function resetWorld() {
  clearTimeout(saveTimer);
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
  for (const chunk of world.chunks.values()) renderer.releaseChunk(chunk);
  world = new World(SEED);
  player = new Player(world);
  player.flying = false;
  document.body.classList.remove('flying');
  particles = [];
  mining = null;
  targetInfo = null;
  lightsDirty = true;
  hour = START_HOUR;
  dayFlow = true;
  fovBoost = 0;
  env = computeEnvironment(hour);
  preloadSync(RENDER_DIST[quality], Math.floor(player.pos[0] / CH), Math.floor(player.pos[2] / CH));
  disarmReset();
  syncStatus(true);
  syncSettingsUI();
  showToast('تم إنشاء عالم جديد');
  writeSave();
}

// ------------------------------------------------------------ touch input ----
function resetJoystick() {
  joystick.id = null;
  touch.moveX = 0; touch.moveZ = 0; touch.sprint = false;
  if (ui.joyKnob) ui.joyKnob.style.transform = '';
  if (ui.joystick) ui.joystick.classList.remove('active');
}

function moveJoystick(e) {
  const rect = ui.joystick.getBoundingClientRect();
  const max = rect.width * 0.32;
  let dx = e.clientX - (rect.left + rect.width / 2);
  let dy = e.clientY - (rect.top + rect.height / 2);
  const len = Math.hypot(dx, dy);
  if (len > max) { dx *= max / len; dy *= max / len; }
  if (len < 5) { dx = 0; dy = 0; }
  ui.joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  touch.moveX = dx / max;
  touch.moveZ = -dy / max;
  touch.sprint = len > max * 0.86;
}

function bindJoystick() {
  const el = ui.joystick;
  el.addEventListener('pointerdown', (e) => {
    if (state !== 'playing' || joystick.id !== null) return;
    joystick.id = e.pointerId;
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    el.classList.add('active');
    moveJoystick(e);
    e.preventDefault();
    e.stopPropagation();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joystick.id) return;
    moveJoystick(e);
    e.preventDefault();
  });
  const end = (e) => {
    if (e.pointerId !== joystick.id) return;
    resetJoystick();
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}

function bindHold(el, onDown, onUp) {
  if (!el) return;
  let pid = null;
  const down = (e) => {
    if (state !== 'playing' || pid !== null) return;
    pid = e.pointerId;
    try { el.setPointerCapture(pid); } catch { /* ignore */ }
    el.classList.add('pressed');
    onDown(e);
    e.preventDefault();
    e.stopPropagation();
  };
  const up = (e) => {
    if (pid === null || (e.pointerId !== undefined && e.pointerId !== pid)) return;
    pid = null;
    el.classList.remove('pressed');
    onUp(e);
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', up);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

function bindTouchButtons() {
  bindHold($('t-mine'), () => { touch.attack = true; queuedMine = true; }, () => { touch.attack = false; });
  bindHold($('t-place'), () => { touch.use = true; queuedPlace = true; }, () => { touch.use = false; });
  bindHold($('t-down'), () => { touch.down = true; }, () => { touch.down = false; });
  bindHold($('t-jump'), () => {
    touch.jump = true;
    const now = performance.now();
    if (now - lastJumpTap < 300) { toggleFly(); lastJumpTap = 0; } else lastJumpTap = now;
  }, () => { touch.jump = false; });
  const fly = $('t-fly');
  fly.addEventListener('pointerdown', (e) => {
    if (state !== 'playing') return;
    toggleFly();
    e.preventDefault();
    e.stopPropagation();
  });
  fly.addEventListener('contextmenu', (e) => e.preventDefault());
}

// ------------------------------------------------------------- apply look ----
function applyLook(dx, dy, k) {
  player.yaw -= dx * k;
  player.pitch = clamp(player.pitch - dy * k, -1.52, 1.52);
  if (player.yaw > Math.PI * 2) player.yaw -= Math.PI * 2;
  else if (player.yaw < -Math.PI * 2) player.yaw += Math.PI * 2;
}

// ---------------------------------------------------------- event bindings ----
function bindEvents() {
  ui.btnStart.addEventListener('click', startGame);
  ui.btnHowto.addEventListener('click', () => {
    const open = ui.howto.hidden;
    ui.howto.hidden = !open;
    ui.btnHowto.setAttribute('aria-expanded', open ? 'true' : 'false');
    ui.btnHowto.textContent = open ? 'إخفاء التعليمات' : 'كيف ألعب؟';
    audio.ensure();
    audio.uiClick();
  });

  [ui.startQuality, ui.pauseQuality].forEach((group) => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-quality]');
      if (!btn) return;
      audio.ensure();
      audio.uiClick();
      setQuality(btn.dataset.quality, state === 'playing');
    });
  });

  ui.timeSlider.addEventListener('input', () => {
    hour = clamp(parseFloat(ui.timeSlider.value) || 0, 0, 24) % 24;
    lightsDirty = true;
    syncStatus(true);
  });
  ui.timePresets.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-hour]');
    if (!btn) return;
    hour = parseFloat(btn.dataset.hour);
    dayFlow = true;
    lightsDirty = true;
    syncStatus(true);
    syncSettingsUI();
    audio.ensure();
    audio.uiClick();
  });
  ui.sensSlider.addEventListener('input', () => {
    sensitivity = clamp(parseFloat(ui.sensSlider.value) || 1, 0.4, 2);
    ui.sensLabel.textContent = `${sensitivity.toFixed(1)}×`;
  });
  ui.sensSlider.addEventListener('change', scheduleSave);
  ui.flowToggle.addEventListener('click', () => {
    dayFlow = !dayFlow;
    syncSettingsUI();
    showToast(dayFlow ? 'تعاقب الليل والنهار: مفعّل' : 'تم تثبيت الوقت');
    audio.ensure();
    audio.uiClick();
  });

  ui.btnMute.addEventListener('click', toggleMute);
  ui.btnPause.addEventListener('click', pauseGame);
  ui.btnResume.addEventListener('click', resumeGame);
  ui.btnClosePause.addEventListener('click', resumeGame);
  ui.btnRespawn.addEventListener('click', respawnPlayer);
  ui.btnReset.addEventListener('click', () => {
    const now = performance.now();
    if (now < resetArmedUntil) {
      resetWorld();
    } else {
      resetArmedUntil = now + 3200;
      ui.btnReset.classList.add('armed');
      ui.btnReset.textContent = 'اضغط مجددًا للتأكيد';
      setTimeout(() => { if (performance.now() >= resetArmedUntil) disarmReset(); }, 3300);
    }
  });

  ui.hotbar.addEventListener('pointerdown', (e) => {
    const slot = e.target.closest('.slot');
    if (!slot) return;
    selectSlot(Number(slot.dataset.slot));
    e.preventDefault();
  });
  ui.hotbar.addEventListener('contextmenu', (e) => e.preventDefault());

  bindJoystick();
  bindTouchButtons();

  // Keyboard.
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    const inField = tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
    if (e.code === 'Escape') {
      if (state === 'playing') { e.preventDefault(); pauseGame(); }
      else if (state === 'paused') { e.preventDefault(); resumeGame(); }
      else if (state === 'menu' && !ui.howto.hidden) {
        ui.howto.hidden = true;
        ui.btnHowto.setAttribute('aria-expanded', 'false');
        ui.btnHowto.textContent = 'كيف ألعب؟';
      }
      return;
    }
    if (state !== 'playing' || inField) return;
    if (e.repeat) {
      if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
      return;
    }
    keys.add(e.code);
    if (e.code === 'Space') {
      e.preventDefault();
      const now = performance.now();
      if (now - lastJumpTap < 300) { toggleFly(); lastJumpTap = 0; } else lastJumpTap = now;
    } else if (e.code.startsWith('Arrow')) {
      e.preventDefault();
    }
    if (/^Digit[1-9]$/.test(e.code)) selectSlot(Number(e.code.slice(5)) - 1);
    else if (/^Numpad[1-9]$/.test(e.code)) selectSlot(Number(e.code.slice(6)) - 1);
    else if (e.code === 'KeyF') toggleFly();
    else if (e.code === 'KeyM') toggleMute();
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });

  // Mouse look / pointer lock fallback.
  canvas.addEventListener('mousedown', (e) => {
    if (state !== 'playing' || isTouchLayout) return;
    const locked = document.pointerLockElement === canvas;
    if (!locked) {
      drag.active = true;
      drag.x = e.clientX;
      drag.y = e.clientY;
      if (e.button === 0) requestPointerLock();
    }
    if (e.button === 0) { mouse.left = true; queuedMine = true; }
    else if (e.button === 2) { mouse.right = true; queuedPlace = true; }
    e.preventDefault();
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.left = false;
    else if (e.button === 2) mouse.right = false;
    if (!mouse.left && !mouse.right) drag.active = false;
  });
  window.addEventListener('mousemove', (e) => {
    if (state !== 'playing' || isTouchLayout) return;
    if (document.pointerLockElement === canvas) {
      applyLook(e.movementX || 0, e.movementY || 0, 0.0021 * sensitivity);
      return;
    }
    if (!drag.active) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    applyLook(dx, dy, 0.0028 * sensitivity);
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // Touch look: any drag on the 3D view that does not start on a control.
  canvas.addEventListener('pointerdown', (e) => {
    if (!isTouchLayout || e.pointerType === 'mouse' || state !== 'playing') return;
    lookPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    e.preventDefault();
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = lookPointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    applyLook(dx, dy, 0.0046 * sensitivity);
  });
  const endLook = (e) => { lookPointers.delete(e.pointerId); };
  canvas.addEventListener('pointerup', endLook);
  canvas.addEventListener('pointercancel', endLook);
  canvas.addEventListener('lostpointercapture', endLook);

  window.addEventListener('wheel', (e) => {
    if (state !== 'playing') return;
    e.preventDefault();
    selectSlot(selected + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  document.addEventListener('pointerlockchange', () => {
    const locked = document.pointerLockElement === canvas;
    if (locked) { everLocked = true; return; }
    if (state === 'playing' && everLocked) { everLocked = false; pauseGame(); }
    else if (!locked) everLocked = false;
  });
  document.addEventListener('pointerlockerror', () => { everLocked = false; });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (state === 'playing') pauseGame();
      writeSave();
    }
  });
  window.addEventListener('pagehide', writeSave);
  window.addEventListener('blur', () => {
    keys.clear();
    mouse.left = mouse.right = false;
    drag.active = false;
    if (joystick.id !== null) resetJoystick();
  });
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 50);
  });
  window.addEventListener('orientationchange', () => setTimeout(resize, 250));
  document.addEventListener('gesturestart', (e) => e.preventDefault());
}

// ---------------------------------------------------- streaming & gameplay ----
let hudAcc = 0;

function streamChunks(budgetMs, maxSync) {
  const pcx = Math.floor(player.pos[0] / CH), pcz = Math.floor(player.pos[2] / CH);
  const rd = RENDER_DIST[quality];
  // Unload distant chunks with one chunk of hysteresis.
  for (const [key, chunk] of world.chunks) {
    if (Math.abs(chunk.cx - pcx) > rd + 1 || Math.abs(chunk.cz - pcz) > rd + 1) {
      renderer.releaseChunk(chunk);
      world.chunks.delete(key);
    }
  }
  const start = performance.now();
  const missing = [];
  for (let dz = -rd; dz <= rd; dz++) for (let dx = -rd; dx <= rd; dx++) {
    if (!world.hasChunk(pcx + dx, pcz + dz)) missing.push([dx, dz, dx * dx + dz * dz]);
  }
  if (missing.length) {
    missing.sort((a, b) => a[2] - b[2]);
    for (const [dx, dz] of missing) {
      if (performance.now() - start > budgetMs) break;
      world.ensureChunk(pcx + dx, pcz + dz);
    }
  }
  const dirty = [];
  for (const chunk of world.chunks.values()) if (chunk.meshDirty) dirty.push(chunk);
  if (dirty.length) {
    dirty.sort((a, b) => (Math.abs(a.cx - pcx) + Math.abs(a.cz - pcz)) - (Math.abs(b.cx - pcx) + Math.abs(b.cz - pcz)));
    let done = 0;
    for (const chunk of dirty) {
      if (done >= maxSync || performance.now() - start > budgetMs) break;
      renderer.syncChunk(world, chunk);
      done++;
    }
  }
}

function breakTime(id) {
  const def = BLOCKS[id];
  return 0.16 + (def ? def.hardness : 0.7) * 1.25;
}

function triggerSwing() { swing = 1; }

function spawnBlockParticles(x, y, z, blockId, count = 16) {
  const color = blockParticleColor(atlas, blockId);
  for (let i = 0; i < count; i++) {
    if (particles.length >= 200) particles.shift();
    const life = 0.45 + Math.random() * 0.5;
    particles.push({
      x: x + 0.15 + Math.random() * 0.7, y: y + 0.12 + Math.random() * 0.76, z: z + 0.15 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 3.8, vy: 1.1 + Math.random() * 3.6, vz: (Math.random() - 0.5) * 3.8,
      size: 0.065 + Math.random() * 0.085, life, maxLife: life,
      color: [color[0] * 1.05, color[1] * 1.05, color[2] * 1.05],
    });
  }
}

function updateParticles(dt) {
  if (!particles.length) return;
  const next = [];
  for (const p of particles) {
    p.life -= dt;
    if (p.life <= 0 || p.y < -2) continue;
    p.vy -= 21 * dt;
    const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt, nz = p.z + p.vz * dt;
    const bx = Math.floor(nx), bz = Math.floor(nz);
    if (p.vy < 0 && isSolid(world.getBlock(bx, Math.floor(ny), bz))) {
      p.vy = -p.vy * 0.32;
      p.vx *= 0.6;
      p.vz *= 0.6;
      p.y = Math.floor(ny) + 1.02;
    } else {
      p.y = ny;
    }
    if (isSolid(world.getBlock(bx, Math.floor(p.y), bz))) {
      p.vx *= -0.4;
      p.vz *= -0.4;
    } else {
      p.x = nx;
      p.z = nz;
    }
    next.push(p);
  }
  particles = next;
}

function finishBreak() {
  if (!mining) { targetInfo = null; return; }
  const { x, y, z } = mining;
  const id = world.getBlock(x, y, z);
  if (id === B.AIR || id === B.WATER) { mining = null; targetInfo = null; return; }
  world.setBlock(x, y, z, B.AIR);
  spawnBlockParticles(x, y, z, id, 18);
  audio.breakBlock(id);
  const above = world.getBlock(x, y + 1, z);
  if (isCross(above)) {
    world.setBlock(x, y + 1, z, B.AIR);
    spawnBlockParticles(x, y + 1, z, above, 8);
  }
  mining = null;
  targetInfo = null;
  lightsDirty = true;
  triggerSwing();
  scheduleSave();
}

function tryPlace() {
  const t = targetInfo;
  if (!t) return;
  const id = HOTBAR[selected];
  let px = t.x, py = t.y, pz = t.z;
  if (!isReplaceable(world.getBlock(px, py, pz))) { px = t.px; py = t.py; pz = t.pz; }
  if (py < 1 || py >= WH - 1) return;
  const existing = world.getBlock(px, py, pz);
  if (!isReplaceable(existing)) return;
  if (!canPlaceAt(player, px, py, pz)) return;
  if (!world.setBlock(px, py, pz, id)) return;
  audio.placeBlock(id);
  triggerSwing();
  lightsDirty = true;
  placeCooldown = 0.24;
  scheduleSave();
}

function updateInteraction(dt) {
  const eye = player.eye;
  const dir = player.forward();
  targetInfo = raycast(world, eye, dir, PLAYER.reach);
  // A tap can begin and end between two frames; the queued flags keep it from being lost.
  const attacking = mouse.left || touch.attack || queuedMine;
  const using = mouse.right || touch.use || queuedPlace;

  if (attacking && targetInfo) {
    queuedMine = false;
    if (!mining || mining.x !== targetInfo.x || mining.y !== targetInfo.y || mining.z !== targetInfo.z) {
      mining = { x: targetInfo.x, y: targetInfo.y, z: targetInfo.z, progress: 0, tick: 0.24 };
      audio.mineTick(targetInfo.block);
      triggerSwing();
    }
    mining.progress += dt / breakTime(targetInfo.block);
    mining.tick -= dt;
    if (mining.tick <= 0) {
      audio.mineTick(targetInfo.block);
      mining.tick += 0.24;
      triggerSwing();
    }
    if (mining.progress >= 1) finishBreak();
  } else {
    if (mining) {
      mining.progress -= dt * 2.6;
      if (mining.progress <= 0) mining = null;
    }
    if (!targetInfo) mining = null;
  }

  placeCooldown = Math.max(0, placeCooldown - dt);
  if (using && !prevUse) placeCooldown = 0;
  if (using && placeCooldown <= 0 && targetInfo) {
    placeCooldown = 0.24;
    queuedPlace = false;
    tryPlace();
  }
  prevUse = using;
  queuedPlace = false;
  queuedMine = false;
}

function updatePlayer(dt) {
  const kx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const kz = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const input = {
    moveX: clamp(kx + touch.moveX, -1, 1),
    moveZ: clamp(kz + touch.moveZ, -1, 1),
    jump: keys.has('Space') || touch.jump,
    sprint: keys.has('ShiftLeft') || keys.has('ShiftRight') || touch.sprint,
    down: keys.has('ControlLeft') || keys.has('ControlRight') || keys.has('KeyC') || touch.down,
  };
  player.update(dt, world, input, {
    onStep: (id) => audio.step(id),
    onJump: () => audio.jump(),
    onSplash: () => audio.splash(),
  });
  const wantFov = player.sprinting && player.speedXZ > 4.2 ? 1 : 0;
  fovBoost += (wantFov - fovBoost) * Math.min(1, dt * 5);
  updateInteraction(dt);
  swing = Math.max(0, swing - dt * 3.6);
  const pcx = Math.floor(player.pos[0] / CH), pcz = Math.floor(player.pos[2] / CH);
  if (!world.hasChunk(pcx, pcz)) world.ensureChunk(pcx, pcz);
}

// ------------------------------------------------------------- rendering ----
function calcFov(aspect, boost) {
  const baseV = (68 + boost * 4) * Math.PI / 180;
  const minH = (60 + boost * 6) * Math.PI / 180;
  const vForH = 2 * Math.atan(Math.tan(minH / 2) / Math.max(aspect, 0.3));
  return clamp(Math.max(baseV, vForH), baseV, 100 * Math.PI / 180);
}

function renderScene(dt) {
  env = computeEnvironment(hour);
  const aspect = renderer.width / renderer.height;
  let cam;
  if (state === 'menu') {
    menuT += dt;
    const sy = world.spawn;
    cam = {
      pos: [sy.x, sy.y + PLAYER.eye + Math.sin(menuT * 0.4) * 0.015, sy.z],
      yaw: heroYaw(world) + Math.sin(menuT * 0.07) * 0.035,
      pitch: -0.08 + Math.sin(menuT * 0.11) * 0.006,
      fov: calcFov(aspect, 0),
    };
  } else {
    cam = { pos: player.eye, yaw: player.yaw, pitch: player.pitch, fov: calcFov(aspect, fovBoost) };
  }

  lightTimer -= dt;
  if (lightTimer <= 0 || lightsDirty) {
    lightsCache = world.collectLights(cam.pos[0], cam.pos[1], cam.pos[2], 8, 26);
    lightTimer = 0.25;
    lightsDirty = false;
  }

  const showTarget = state === 'playing' && targetInfo;
  const renderParticles = particles.length ? particles.map((p) => ({
    x: p.x, y: p.y, z: p.z, color: p.color,
    size: p.size * (0.35 + 0.65 * Math.min(1, p.life / (p.maxLife * 0.6))),
  })) : null;

  renderer.render({
    time, env, cam, world, lights: lightsCache,
    particles: renderParticles,
    target: showTarget ? { x: targetInfo.x, y: targetInfo.y, z: targetInfo.z } : null,
    hand: {
      blockId: HOTBAR[selected], swing,
      bobPhase: state === 'menu' ? 0 : player.bobPhase,
      bobAmp: state === 'playing' ? player.bobAmp : 0,
    },
    underwater: state !== 'menu' && player.headInWater,
    renderDist: RENDER_DIST[quality],
  });
}

function updateHud(dt) {
  if (state === 'menu') return;
  const progress = mining && state === 'playing' ? clamp(mining.progress, 0, 1) : 0;
  const showMeter = progress > 0.02;
  ui.mineMeter.classList.toggle('on', showMeter);
  if (showMeter) ui.mineFill.style.transform = `scaleX(${progress.toFixed(3)})`;
  ui.crosshair.classList.toggle('mining', state === 'playing' && showMeter);
  ui.crosshair.classList.toggle('target', state === 'playing' && !!targetInfo);
  hintsTimer += dt;
  if (hintsTimer > 16) ui.hints.classList.add('dim');
  if (state === 'playing') {
    hudAcc += dt;
    if (hudAcc > 0.12) { hudAcc = 0; syncStatus(false); }
  } else {
    syncStatus(false);
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!renderer) return;
  let dt = (now - last) / 1000;
  last = now;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.1) dt = 0.1;
  time += dt;
  resize();

  if (state === 'playing') {
    if (dayFlow) hour = (hour + dt * 24 / DAY_SECONDS) % 24;
    updatePlayer(dt);
    updateParticles(dt);
    streamChunks(5, 3);
  } else if (state === 'menu') {
    if (dayFlow) hour = (hour + dt * 24 / DAY_SECONDS) % 24;
    streamChunks(6, 4);
  }
  renderScene(dt);
  updateHud(dt);
}

// ------------------------------------------------------------------ boot ----
function boot() {
  try {
    atlas = createAtlasCanvas();
    renderer = new Renderer(canvas, atlas);
  } catch (err) {
    showFatal(err);
    return;
  }

  const save = loadSave();
  const defaultQuality = coarseOrNarrow() ? 'balanced' : 'fancy';
  quality = save.quality && RENDER_DIST[save.quality] ? save.quality : defaultQuality;
  selected = Number.isInteger(save.selected) ? clamp(save.selected, 0, HOTBAR.length - 1) : 0;
  sensitivity = Number.isFinite(save.sensitivity) ? clamp(save.sensitivity, 0.4, 2) : 1;
  muted = !!save.muted;

  audio = new GameAudio();
  audio.muted = muted;
  renderer.setQuality(quality);

  world = new World(SEED);
  if (save.edits && typeof save.edits === 'object') world.loadEdits(save.edits);
  player = new Player(world);

  bindEvents();
  buildHotbar();
  syncQualityUI();
  syncSettingsUI();
  updateTouchLayout();
  resize();
  preloadSync(RENDER_DIST[quality], Math.floor(player.pos[0] / CH), Math.floor(player.pos[2] / CH));

  env = computeEnvironment(hour);
  syncStatus(true);
  setState('menu');

  window.__game = {
    get state() { return state; },
    get world() { return world; },
    get player() { return player; },
    get renderer() { return renderer; },
    get hour() { return hour; },
    set hour(v) { hour = ((Number(v) % 24) + 24) % 24; lightsDirty = true; syncStatus(true); },
    get mining() { return mining; },
    get target() { return targetInfo; },
    get particles() { return particles; },
    get isTouchLayout() { return isTouchLayout; },
    start: startGame,
    pause: pauseGame,
    resume: resumeGame,
    selectSlot,
    toggleFly,
    toggleMute,
    setQuality: (q) => setQuality(q, false),
  };
  window.__gameReady = true;

  last = performance.now();
  requestAnimationFrame(frame);
}

try { boot(); } catch (err) { showFatal(err); }


