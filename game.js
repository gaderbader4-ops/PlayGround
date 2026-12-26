/* ------------------------------------------------------------------
   Afterglow · Tidelight Reach — gameplay, input, UI & game loop
------------------------------------------------------------------- */
'use strict';

const HARMONY_COMBO = 4;
const OVERLOAD_COOLDOWN = 1.35;
const RESOLVE_DELAY = 0.44;
const MISS_DELAY = 0.72;
const HOME_PALETTE_FLOOR = 10;

/* ---------------------------- tiny DOM helpers ---------------------------- */
const $ = (id) => document.getElementById(id);
const _textCache = new Map();
const _htmlCache = new Map();

function setText(id, value) {
  if (_textCache.get(id) === value) return;
  _textCache.set(id, value);
  const el = $(id);
  if (el) el.textContent = value;
}

function setHTML(id, value) {
  if (_htmlCache.get(id) === value) return;
  _htmlCache.set(id, value);
  const el = $(id);
  if (el) el.innerHTML = value;
}

function setClass(el, name, on) {
  if (!el) return;
  const has = el.classList.contains(name);
  if (has !== Boolean(on)) el.classList.toggle(name, Boolean(on));
}

function setHidden(el, hidden) {
  if (el && el.hidden !== Boolean(hidden)) el.hidden = Boolean(hidden);
}

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

/* ---------------------------- copy & flavour ---------------------------- */
const LINES = {
  perfect: [
    'Clean seam! The spire likes that.',
    'Dead centre. Feel the tower hum?',
    'Perfect. Keep that rhythm going.',
    'Not a hair off. Beautiful.',
    'The line sang true that time.',
  ],
  good: [
    'A little trim, but she holds.',
    'Steady. Wide floors are kind floors.',
    'Good set. The ring is your friend.',
    'Mote nods. Onward.',
  ],
  miss: [
    'Shake it off. Breathe, then hold.',
    'That one slipped past the ring. You still have light.',
    'No harm done. Hold a little earlier next time.',
    'The clouds will keep it. Try the next one.',
  ],
  surge: [
    'Tide surge! The drift has reversed—tether through it.',
    'The tide turned. Hold steady, I have the line.',
    'Surge coming through! It moves faster now.',
  ],
  overload: [
    'Too much pull—the line snapped! Let it rest, then hold again.',
    'Easy, easy! The tether overloaded. Give it a breath.',
  ],
  sector: [
    'A new sector. Keep her steady.',
    'Higher air now. Feel how the spire sways?',
  ],
  winQuotes: [
    '“Every lantern in the reach is yours tonight.”',
    '“I knew the line would hold. I had a feeling.”',
    '“From the clouds to the crown—what a climb.”',
    '“The tide is quiet now. Listen to it glow.”',
  ],
  loseQuotes: [
    '“The lanterns dim, but you are still here. That is the whole game.”',
    '“Even a fallen floor teaches the hand something.”',
    '“Rest a moment. The ring will still be waiting.”',
    '“Dawn is patient. So is the spire.”',
  ],
};

let _moteTimer = 0;

function setMoteMessage(text) {
  if (!text || text === G.moteMessage) return;
  G.moteMessage = text;
  const el = $('mote-message');
  if (!el) return;
  el.classList.add('swap');
  clearTimeout(_moteTimer);
  _moteTimer = setTimeout(() => {
    el.textContent = text;
    el.classList.remove('swap');
  }, 170);
}

function setMoteTransient(mood, time) {
  G.moteTransient = mood;
  G.moteMoodTime = Math.max(G.moteMoodTime || 0, time);
}

/* ---------------------------- announcements & modals ---------------------------- */
const MODAL_IDS = ['how-modal', 'pause-modal', 'result-modal'];

function modalOpen(id) {
  const el = $(id);
  return Boolean(el && !el.hidden);
}

function openModal(id) {
  for (const mid of MODAL_IDS) {
    const el = $(mid);
    if (el) el.hidden = mid !== id;
  }
}

function closeModal(id) {
  setHidden($(id), true);
}

function closeAllModals() {
  for (const mid of MODAL_IDS) setHidden($(mid), true);
}

function showAnnouncement(eyebrow, title, time = 2.2) {
  const el = $('announcement');
  if (!el) return;
  el.innerHTML = '';
  const e = document.createElement('span');
  e.className = 'ann-eyebrow';
  e.textContent = eyebrow;
  const t = document.createElement('strong');
  t.textContent = title;
  el.appendChild(e);
  el.appendChild(t);
  el.classList.add('show');
  G.announcementTimer = time;
}

function hideAnnouncement() {
  const el = $('announcement');
  if (el) el.classList.remove('show');
  G.announcementTimer = 0;
}

/* ---------------------------- home stats ---------------------------- */
function updateHomeStats() {
  setText('stat-best', formatNumber(store.best));
  setText('stat-floor', `${store.bestFloor} / ${TOTAL_FLOORS}`);
  setText('stat-ascents', formatNumber(store.ascents));
}

/* ---------------------------- run setup & reset ---------------------------- */
function resetRun() {
  G.floor = 0;
  G.blocks = [];
  G.top = { x: 0, w: layout.initialWidth };
  G.moving = null;
  G.falling = null;
  G.sparks = START_SPARKS;
  G.score = 0;
  G.combo = 0;
  G.maxCombo = 0;
  G.perfects = 0;
  G.misses = 0;
  G.elapsed = 0;
  G.swayPhase = 0;
  G.swayAmp = 0;
  G.tether = { active: false, charge: 0, cooldown: 0, locked: false, overloadFlash: 0 };
  G.surge = { active: false, time: 0 };
  G.resolveTimer = 0;
  G.pendingResult = null;
  G.winTimer = 0;
  G.loseTimer = 0;
  G.resultShown = false;
  G.recorded = false;
  G.palette = getPaletteForFloor(0);
  G.inputHeld = false;
  G.particles.length = 0;
  G.announcementTimer = 0;
  G.moteMood = 'idle';
  G.moteTransient = 'idle';
  G.moteMoodTime = 0;
  G.moteMessage = '';
  G.flash = 0;
  G.shake = 0;
  G.spawnIndex = 0;
  G.surgePending = false;
  _moteTimer = 0;
}

function movingRange(w) {
  return Math.max(36, Math.min(layout.trackHalf, layout.W / 2 - w / 2 - 12));
}

function spawnMoving(first) {
  const w = G.top.w;
  const range = movingRange(w);
  const surge = !first && Boolean(G.surgePending);
  G.surgePending = false;

  const baseDir = G.spawnIndex % 2 === 0 ? 1 : -1;
  G.spawnIndex += 1;
  const dir = surge ? -baseDir : baseDir;
  const x = dir > 0 ? layout.cx - range : layout.cx + range;
  const baseSpeed = (122 + G.floor * 5.8) * layout.speedScale;

  G.moving = {
    x,
    w,
    sector: currentSectorIndex(),
    dir,
    range,
    baseSpeed,
    surge,
    surgeT: surge ? SURGE_DURATION : 0,
    boostT: 0,
  };
  G.phase = 'moving';

  if (surge) {
    G.surge.active = true;
    G.surge.time = SURGE_DURATION;
    audio.surge();
    showAnnouncement('TIDE SURGE', 'Drift reversed', 1.7);
    setMoteTransient('focus', 1.4);
    setMoteMessage(pick(LINES.surge));
  }
}

function startGame() {
  audio.unlock();
  closeAllModals();
  resetRun();
  G.screen = 'game';
  G.paused = false;
  G.phase = 'moving';
  document.body.dataset.screen = 'game';
  audio.setPaused(false);

  saveStore({ ascents: store.ascents + 1 });
  updateHomeStats();
  _textCache.clear();
  _htmlCache.clear();
  setText('mote-message', 'Hold to tether. Release to set.');
  G.moteMessage = 'Hold to tether. Release to set.';
  setClass($('mote-message'), 'swap', false);

  spawnMoving(true);
  showAnnouncement('SECTOR 01 · DRIFTGLASS SHALLOWS', 'Hold. Release. Ascend.', 2.3);
  setMoteMessage('Let’s wake the lanterns. Hold to pull the floor, release to set it.');
  updateHud();

  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function goHome() {
  G.screen = 'home';
  G.phase = 'idle';
  G.paused = false;
  G.inputHeld = false;
  G.resultShown = false;
  G.recorded = false;
  G.moving = null;
  G.falling = null;
  G.blocks = [];
  G.floor = 0;
  G.score = 0;
  G.combo = 0;
  G.sparks = START_SPARKS;
  G.top = { x: 0, w: layout.initialWidth };
  G.tether = { active: false, charge: 0, cooldown: 0, locked: false, overloadFlash: 0 };
  G.surge = { active: false, time: 0 };
  G.particles.length = 0;
  G.palette = getPaletteForFloor(HOME_PALETTE_FLOOR);
  G.winTimer = 0;
  G.loseTimer = 0;
  G.flash = 0;
  G.shake = 0;
  G.moteMood = 'happy';
  G.moteMoodTime = 0;

  audio.tetherStop();
  audio.setPaused(false);
  closeAllModals();
  hideAnnouncement();
  document.body.dataset.screen = 'home';
  updateHomeStats();
  _textCache.clear();
  _htmlCache.clear();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

/* ---------------------------- tether input ---------------------------- */
function startTether() {
  if (!G.moving || G.phase !== 'moving') return;
  const t = G.tether;
  if (t.active) return;
  t.active = true;
  t.charge = 0;
  audio.tetherStart();
  setMoteTransient('focus', 0.6);
}

function pressTether() {
  if (G.screen !== 'game' || G.paused || G.phase !== 'moving' || !G.moving) return;
  const t = G.tether;
  if (t.locked || G.inputHeld) return;
  G.inputHeld = true;
  if (t.cooldown <= 0 && !t.active) startTether();
  if (t.cooldown > 0 && !t.active) setMoteMessage('The tether is recharging—keep holding.');
}

function releaseTether() {
  if (!G.inputHeld) return;
  G.inputHeld = false;
  if (G.tether.active) resolveTetherRelease();
}

function resolveTetherRelease() {
  const t = G.tether;
  if (!t.active) return;
  t.active = false;
  t.charge = 0;
  t.cooldown = TETHER_COOLDOWN;
  t.locked = false;
  audio.tetherStop();
  if (G.phase === 'moving' && G.moving) placeFloor();
}

function overloadTether() {
  const t = G.tether;
  t.active = false;
  t.charge = 1;
  t.locked = true;
  t.cooldown = OVERLOAD_COOLDOWN;
  t.overloadFlash = 1;
  G.inputHeld = false;
  if (G.moving) {
    G.moving.boostT = 0.9;
    addFloatingText(G.moving.x, movingY() - layout.floorH * 1.1, 'LINE SNAPPED', '#ffb7a4', 1.25, 12.5);
    spawnShards(G.moving.x, movingY(), 12);
  }
  audio.tetherStop();
  audio.overload();
  G.shake = Math.max(G.shake, 7);
  G.flash = Math.max(G.flash, 0.22);
  setMoteTransient('overload', 1.2);
  setMoteMessage(pick(LINES.overload));
}

/* ---------------------------- scoring placement ---------------------------- */
function placeFloor() {
  const m = G.moving;
  if (!m) return;
  const topX = topWorldX();
  const diff = m.x - topX;
  const adiff = Math.abs(diff);
  const tol = perfectTolerance();
  const overlap = (G.top.w + m.w) / 2 - adiff;

  if (overlap < MIN_OVERLAP) {
    missFloor(m);
    return;
  }

  const sector = m.sector;
  const perfect = adiff <= tol;
  const y = layout.baseY - (G.floor + 0.28) * layout.floorH;
  const pal = G.palette;
  let block;

  if (perfect) {
    G.combo += 1;
    G.maxCombo = Math.max(G.maxCombo, G.combo);
    G.perfects += 1;
    const harmony = G.combo >= HARMONY_COMBO;
    const w = Math.min(layout.initialWidth, m.w + 8);
    block = {
      x: G.top.x,
      w,
      sector,
      level: G.floor,
      perfect: true,
      trimSide: 0,
      bornAt: G.elapsed,
    };
    const base = 120 + Math.min(G.combo, 10) * 20 + sector * 15;
    const gain = Math.round(base * (harmony ? 2 : 1));
    G.score += gain;
    spawnPlaceParticles(topX, y, pal, true, G.combo);
    addFloatingText(topX, y - layout.floorH - 8, `PERFECT +${gain}`, harmony ? '#ffe6a8' : '#c8fff4', 1.2, harmony ? 15 : 13);
    if (harmony) addFloatingText(topX, y - layout.floorH - 26, 'HARMONY ×2', '#ffd27a', 1.15, 10.5);
    audio.place(true, G.combo, harmony);
    G.flash = Math.min(1, G.flash + (harmony ? 0.55 : 0.38));
    G.shake = Math.max(G.shake, harmony ? 2 : 1);
    setMoteTransient('happy', 0.9 + Math.min(G.combo, 5) * 0.12);
    setMoteMessage(harmony && G.combo === HARMONY_COMBO ? 'Harmony! Every perfect drop now counts double.' : pick(LINES.perfect));
  } else {
    G.combo = 0;
    const left = Math.max(topX - G.top.w / 2, m.x - m.w / 2);
    const right = Math.min(topX + G.top.w / 2, m.x + m.w / 2);
    const center = (left + right) / 2;
    const w = Math.max(MIN_OVERLAP, right - left);
    const trimSide = m.x > topX ? 1 : -1;
    block = {
      x: center - layout.cx,
      w,
      sector,
      level: G.floor,
      perfect: false,
      trimSide,
      bornAt: G.elapsed,
    };
    const overlapRatio = clamp((right - left) / Math.min(G.top.w, m.w), 0, 1);
    const gain = Math.round(50 + 70 * overlapRatio + sector * 10);
    G.score += gain;
    spawnPlaceParticles(center, y, pal, false, 0);
    addFloatingText(center, y - layout.floorH - 8, `+${gain}`, '#f6f2e8', 1.0, 12);
    audio.place(false, 0, false);
    G.shake = Math.max(G.shake, 3);
    setMoteMessage(pick(LINES.good));
  }

  G.blocks.push(block);
  G.top = { x: block.x, w: block.w };
  G.floor += 1;
  G.moving = null;
  G.falling = null;
  G.surge.active = false;
  G.surge.time = 0;
  G.resolveTimer = RESOLVE_DELAY;
  G.phase = 'resolving';
  G.palette = getPaletteForFloor(G.floor);
  G.tether.active = false;
  G.tether.charge = 0;
  audio.tetherStop();

  if (G.floor >= TOTAL_FLOORS) {
    winRun();
    return;
  }

  if (G.floor % SECTOR_SIZE === 0) {
    const idx = Math.min(SECTORS.length - 1, Math.floor(G.floor / SECTOR_SIZE));
    G.score += 200;
    audio.sector();
    showAnnouncement(`SECTOR 0${idx + 1} · ${SECTORS[idx].short}`, SECTORS[idx].name, 2.4);
    setMoteMessage(pick(LINES.sector));
  }

  if (G.floor % 6 === 0) G.surgePending = true;
}

function missFloor(m) {
  const y = movingY();
  G.combo = 0;
  G.misses += 1;
  G.sparks = Math.max(0, G.sparks - 1);
  G.falling = {
    x: m.x,
    y,
    vx: m.dir * m.baseSpeed * 0.4,
    vy: -95,
    rot: 0,
    rotV: m.dir * 3.4,
    age: 0,
    w: m.w,
    sector: m.sector,
  };
  G.moving = null;
  G.surge.active = false;
  G.surge.time = 0;
  G.phase = 'resolving';
  G.resolveTimer = MISS_DELAY;
  G.tether.active = false;
  G.tether.charge = 0;
  G.tether.locked = false;
  audio.tetherStop();
  audio.miss();
  G.shake = Math.max(G.shake, 8);
  spawnMissParticles(m.x, y, G.palette);
  spawnShards(m.x, y, 10);
  addFloatingText(m.x, y - layout.floorH - 8, 'SPARK LOST', '#ffb7a4', 1.2, 12.5);
  setMoteTransient('sad', 1.4);
  setMoteMessage(pick(LINES.miss));

  if (G.sparks <= 0) loseRun();
}

/* ---------------------------- win / lose / results ---------------------------- */
function finalizeRun(won) {
  if (G.recorded) return;
  G.recorded = true;
  const bestBefore = store.best;
  const newBest = G.score > bestBefore;
  saveStore({
    best: Math.max(store.best, Math.round(G.score)),
    bestFloor: Math.max(store.bestFloor, G.floor),
    wins: store.wins + (won ? 1 : 0),
  });
  G.pendingResult = {
    won,
    newBest,
    best: store.best,
    score: Math.round(G.score),
    floor: G.floor,
    perfects: G.perfects,
    maxCombo: G.maxCombo,
    elapsed: G.elapsed,
  };
  updateHomeStats();
}

function winRun() {
  if (G.phase === 'won') return;
  const bonus = 600 + G.sparks * 250;
  G.score += bonus;
  G.phase = 'won';
  G.winTimer = 0;
  G.moving = null;
  G.falling = null;
  G.surge.active = false;
  G.surge.time = 0;
  G.tether.active = false;
  G.tether.charge = 0;
  G.tether.cooldown = 0;
  G.tether.locked = false;
  G.inputHeld = false;
  G.palette = getPaletteForFloor(TOTAL_FLOORS);
  audio.tetherStop();
  audio.win();
  G.flash = 1;
  G.shake = 0;
  spawnWinBurst(topWorldX(), topSurfaceY() - layout.floorH * 0.9);
  addFloatingText(topWorldX(), topSurfaceY() - layout.floorH * 2.6, `CROWN BONUS +${bonus}`, '#ffe6a8', 2.4, 16);
  setMoteMessage('The Lantern Crown is awake. You did this—look how the whole city glows.');
  showAnnouncement('ASCENT COMPLETE', 'Tidelight restored', 2.3);
  finalizeRun(true);
}

function loseRun() {
  if (G.phase === 'lost') return;
  G.phase = 'lost';
  G.loseTimer = 0;
  G.moving = null;
  G.surge.active = false;
  G.surge.time = 0;
  G.tether.active = false;
  G.tether.charge = 0;
  G.tether.cooldown = 0;
  G.tether.locked = false;
  G.inputHeld = false;
  audio.tetherStop();
  audio.lose();
  G.shake = Math.max(G.shake, 6);
  setMoteTransient('sad', 6);
  setMoteMessage('The lights dim—but dawn always comes back. Climb again when you’re ready.');
  finalizeRun(false);
}

function rankFor(result) {
  if (result.won) {
    if (result.score >= 13000) return 'Tidelight legend';
    if (result.score >= 9000) return 'Lantern keeper';
    if (result.score >= 6000) return 'Crown bearer';
    return 'Crown restored';
  }
  if (result.floor >= 17) return 'Crownbound';
  if (result.floor >= 9) return 'Aurora climber';
  if (result.floor >= 1) return 'Driftglass wanderer';
  return 'First light';
}

function showResult() {
  const r = G.pendingResult;
  if (!r) return;
  G.resultShown = true;
  document.body.dataset.screen = 'result';

  const emblem = $('result-emblem');
  if (emblem) {
    emblem.classList.toggle('lost', !r.won);
    emblem.innerHTML = r.won
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 14.6 9.4 21.4 12 14.6 14.6 12 21.4 9.4 14.6 2.6 12 9.4 9.4Z"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0 4.2-4.2M12 14l-4.2-4.2M5 19.5h14"/></svg>';
  }

  setText('result-kicker', r.won ? 'ASCENT COMPLETE' : 'THE LINE SLIPPED');
  setText('result-title', r.won ? 'Tidelight restored' : r.floor === 0 ? 'The first light waits' : 'The lanterns wait');
  setText(
    'result-lead',
    r.won
      ? `All ${TOTAL_FLOORS} floors hold. The Lantern Crown burns again, and the whole reach can find its way home.${r.newBest ? ' A new best light!' : ''}`
      : `The spire settled at floor ${pad2(r.floor)}. ${r.sparks === 0 ? 'The last spark slipped away, but Mote is already circling for another climb.' : 'Mote is already circling for another climb.'}${r.newBest ? ' A new best light, even so!' : ''}`
  );

  const rankEl = $('result-rank');
  if (rankEl) {
    rankEl.classList.toggle('lost', !r.won);
    rankEl.textContent = `✦ ${rankFor(r)}`;
  }

  setText('result-score', formatNumber(r.score));
  setText('result-floor', `${r.floor} / ${TOTAL_FLOORS}`);
  setText('result-perfects', formatNumber(r.perfects));
  setText('result-combo', `×${r.maxCombo}`);
  setText('result-time', formatTime(r.elapsed));
  setText('result-best', formatNumber(r.best));
  setText('result-quote', pick(r.won ? LINES.winQuotes : LINES.loseQuotes));
  setText('result-again-text', r.won ? 'Ascend again' : 'Climb again');

  openModal('result-modal');

  const btn = $('result-again-button');
  if (btn && btn.focus) {
    try {
      btn.focus({ preventScroll: true });
    } catch {
      /* ignore */
    }
  }
}

/* ---------------------------- pause ---------------------------- */
function pauseGame() {
  if (G.screen !== 'game' || G.paused) return;
  if (G.phase !== 'moving' && G.phase !== 'resolving') return;
  G.paused = true;
  G.inputHeld = false;
  const t = G.tether;
  if (t.active) {
    t.active = false;
    t.charge = 0;
    t.cooldown = 0;
    audio.tetherStop();
  }
  audio.setPaused(true);
  setText('pause-floor', `${pad2(G.floor)} / ${TOTAL_FLOORS}`);
  setText('pause-score', formatNumber(G.score));
  setText('pause-sparks', String(G.sparks));
  openModal('pause-modal');
}

function resumeGame() {
  if (!G.paused) return;
  G.paused = false;
  audio.setPaused(false);
  closeModal('pause-modal');
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function togglePause() {
  if (G.screen !== 'game') return;
  if (G.paused) resumeGame();
  else pauseGame();
}

function leaveToHome() {
  if (G.screen === 'game' && !G.recorded && (G.phase === 'moving' || G.phase === 'resolving')) {
    finalizeRun(false);
  }
  goHome();
}

/* ---------------------------- update: sway, game, decay ---------------------------- */
function updateSway(dt) {
  const home = G.screen === 'home';
  let target;
  if (G.reducedMotion) target = 0;
  else if (home) target = 5;
  else target = clamp((G.floor - 2) * 0.5, 0, 9) + (G.surge.active ? 1.6 : 0);
  G.swayAmp += (target - G.swayAmp) * Math.min(1, dt * 2.2);
  G.swayPhase += dt * (home ? 0.85 : 1.15);
}

function updateMoving(dt) {
  const m = G.moving;
  const t = G.tether;
  if (!m) return;

  if (G.surge.active) {
    G.surge.time -= dt;
    if (m.surge) m.surgeT = Math.max(0, G.surge.time);
    if (G.surge.time <= 0) {
      G.surge.active = false;
      G.surge.time = 0;
      if (m.surge) m.surgeT = 0;
    }
  }
  if (m.boostT > 0) m.boostT = Math.max(0, m.boostT - dt);

  let speedMul = 1;
  if (m.surge && m.surgeT > 0) speedMul *= 1.55;
  if (m.boostT > 0) speedMul *= 1.4;

  let slow = 1;
  let pull = 0;
  if (t.active) {
    const c = clamp(t.charge, 0, 1);
    slow = lerp(1, 0.17, easeOutCubic(c));
    pull = 1.15 + c * 3.4;
  }

  m.x += m.dir * m.baseSpeed * speedMul * slow * dt;
  if (pull > 0) {
    const ringX = topWorldX();
    m.x += (ringX - m.x) * clamp(pull * dt, 0, 1);
  }

  m.range = movingRange(m.w);
  const lo = layout.cx - m.range;
  const hi = layout.cx + m.range;
  if (m.x >= hi) {
    m.x = hi;
    m.dir = -1;
  } else if (m.x <= lo) {
    m.x = lo;
    m.dir = 1;
  }
}

function updateMoteMood() {
  const t = G.tether;
  if (G.phase === 'won') G.moteMood = 'win';
  else if (G.phase === 'lost') G.moteMood = 'sad';
  else if (t.overloadFlash > 0.25) G.moteMood = 'overload';
  else if (t.active) G.moteMood = t.charge >= TETHER_DANGER ? 'overload' : 'focus';
  else if (G.moteMoodTime > 0 && G.moteTransient) G.moteMood = G.moteTransient;
  else if (G.surge.active) G.moteMood = 'focus';
  else G.moteMood = 'idle';
}

function updateGame(dt) {
  const t = G.tether;

  if (t.cooldown > 0) {
    t.cooldown = Math.max(0, t.cooldown - dt);
    if (t.cooldown <= 0) {
      t.cooldown = 0;
      t.locked = false;
    }
  }
  if (t.overloadFlash > 0) t.overloadFlash = Math.max(0, t.overloadFlash - dt * 1.8);
  if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 2.2);
  if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 26);
  if (G.moteMoodTime > 0) G.moteMoodTime = Math.max(0, G.moteMoodTime - dt);

  if (G.announcementTimer > 0) {
    G.announcementTimer -= dt;
    if (G.announcementTimer <= 0) {
      const el = $('announcement');
      if (el) el.classList.remove('show');
      G.announcementTimer = 0;
    }
  }

  if (G.phase === 'moving' || G.phase === 'resolving') G.elapsed += dt;
  G.palette = getPaletteForFloor(G.floor);

  if (G.phase === 'moving' && G.moving) {
    if (G.inputHeld && !t.active && !t.locked && t.cooldown <= 0) startTether();
    if (t.active) {
      t.charge += dt / TETHER_TIME;
      if (t.charge >= 1) {
        overloadTether();
      } else if (t.charge >= TETHER_DANGER && Math.random() < dt * 9) {
        const m = G.moving;
        spawnShards(m.x + (Math.random() - 0.5) * m.w, movingY() + (Math.random() - 0.5) * 20, 2);
      }
      if (t.active) audio.tetherUpdate(t.charge);
    }
    updateMoving(dt);
  } else if (G.phase === 'resolving') {
    G.resolveTimer -= dt;
    if (G.resolveTimer <= 0) {
      if (G.sparks > 0 && G.floor < TOTAL_FLOORS) spawnMoving(false);
      else G.resolveTimer = 0.2;
    }
  } else if (G.phase === 'won') {
    G.winTimer += dt;
    if (!G.resultShown) {
      if (Math.random() < dt * 16) {
        const cx = topWorldX();
        spawnWinSpark(cx + (Math.random() - 0.5) * Math.min(layout.W * 0.6, 460), topSurfaceY() - layout.floorH * (1 + Math.random() * 7));
      }
      if (G.winTimer > 2.1) showResult();
    }
  } else if (G.phase === 'lost') {
    G.loseTimer += dt;
    if (!G.resultShown && G.loseTimer > 1.2) showResult();
  }

  updateMoteMood();
}

function tick(now) {
  const raw = (now - G.lastTime) / 1000;
  G.lastTime = now;
  const dt = clamp(Number.isFinite(raw) ? raw : 0.016, 0, 0.1);
  G.time += dt;

  updateAmbient(dt);
  updateSway(dt);

  if (G.screen === 'game' && !G.paused) updateGame(dt);
  else if (G.screen === 'home') {
    G.moteMoodTime = Math.max(0, G.moteMoodTime - dt);
  }

  updateParticles(dt);
  render();
  updateHud();

  requestAnimationFrame(tick);
}

/* ---------------------------- HUD sync ---------------------------- */
const _hudCache = {
  sector: -1,
  fills: ['', '', ''],
  surge: null,
  tetherKey: '',
  sparks: -1,
  width: -1,
  combo: -1,
  harmony: null,
  tetherPanel: null,
};

function updateHud() {
  if (G.screen === 'home') return;

  const sectorIdx = currentSectorIndex();
  if (_hudCache.sector !== sectorIdx) {
    _hudCache.sector = sectorIdx;
    setText('sector-kicker', `SECTOR 0${sectorIdx + 1} / 03`);
    setText('sector-name', SECTORS[sectorIdx].name);
  }
  for (let i = 0; i < 3; i++) {
    const pct = clamp(((G.floor - i * SECTOR_SIZE) / SECTOR_SIZE) * 100, 0, 100);
    const key = `${Math.round(pct * 10) / 10}%`;
    if (_hudCache.fills[i] !== key) {
      _hudCache.fills[i] = key;
      const el = $(`sector-fill-${i}`);
      if (el) el.style.width = key;
    }
  }

  setText('floor-count', pad2(G.floor));
  setText('score', formatNumber(G.score));
  const harmonyOn = G.combo >= HARMONY_COMBO && (G.phase === 'moving' || G.phase === 'resolving');
  if (_hudCache.harmony !== harmonyOn) {
    _hudCache.harmony = harmonyOn;
    setHidden($('harmony-badge'), !harmonyOn);
  }

  const surgeOn = G.surge.active && G.phase === 'moving';
  if (_hudCache.surge !== surgeOn) {
    _hudCache.surge = surgeOn;
    setHidden($('surge-banner'), !surgeOn);
  }

  if (_hudCache.sparks !== G.sparks) {
    _hudCache.sparks = G.sparks;
    const wrap = $('sparks');
    if (wrap) {
      const items = wrap.querySelectorAll('.spark');
      items.forEach((el, i) => el.classList.toggle('lost', i >= G.sparks));
      wrap.setAttribute('aria-label', `${G.sparks} spark${G.sparks === 1 ? '' : 's'} remaining`);
    }
  }

  const t = G.tether;
  const tActive = t.active;
  const tDanger = (t.active && t.charge >= TETHER_DANGER) || (t.locked && t.cooldown > 0);
  const tCool = !t.active && t.cooldown > 0;

  if (_hudCache.tetherPanel !== `${tActive}|${tDanger}|${tCool}`) {
    _hudCache.tetherPanel = `${tActive}|${tDanger}|${tCool}`;
    const panel = $('tether-panel');
    setClass(panel, 'active', tActive);
    setClass(panel, 'danger', tDanger);
    setClass(panel, 'cooldown', tCool);
  }

  let label = 'HOLD TO TETHER';
  let btnText = 'HOLD TO TETHER';
  let pctText = '0%';
  let fillPct = 0;
  if (tActive) {
    label = t.charge >= TETHER_DANGER ? 'LINE STRAINING' : 'TETHERING · RELEASE TO SET';
    btnText = 'RELEASE TO SET';
    pctText = `${Math.round(t.charge * 100)}%`;
    fillPct = t.charge * 100;
  } else if (tCool) {
    const total = t.locked ? OVERLOAD_COOLDOWN : TETHER_COOLDOWN;
    label = t.locked ? 'LINE SNAPPED · REST' : 'RECHARGING';
    btnText = t.locked ? 'LINE SNAPPED' : 'RECHARGING';
    pctText = `${t.cooldown.toFixed(1)}s`;
    fillPct = (t.cooldown / total) * 100;
  }
  const key = `${label}|${btnText}|${pctText}|${Math.round(fillPct * 2) / 2}`;
  if (_hudCache.tetherKey !== key) {
    _hudCache.tetherKey = key;
    setText('tether-label', label);
    setText('tether-button-text', btnText);
    setText('tether-pct', pctText);
    const fill = $('tether-fill');
    if (fill) fill.style.width = `${clamp(fillPct, 0, 100)}%`;
  }

  const widthPct = clamp(Math.round((G.top.w / layout.initialWidth) * 100), 0, 100);
  if (_hudCache.width !== widthPct) {
    _hudCache.width = widthPct;
    setText('width-pct', `${widthPct}%`);
    const wf = $('width-fill');
    if (wf) wf.style.width = `${widthPct}%`;
  }

  if (_hudCache.combo !== G.combo) {
    _hudCache.combo = G.combo;
    setText('combo-count', `×${G.combo}`);
  }
}

/* ---------------------------- input wiring ---------------------------- */
function toggleMute() {
  audio.unlock();
  const next = !store.muted;
  audio.setMuted(next);
  saveStore({ muted: next });
  const btn = $('sound-button');
  if (btn) {
    btn.classList.toggle('muted', next);
    btn.setAttribute('aria-label', next ? 'Unmute sound' : 'Mute sound');
  }
}

function handleResize() {
  const old = resizeCanvas();
  if (G.screen !== 'game') return;
  const ratio = old.initialWidth > 0 ? layout.initialWidth / old.initialWidth : 1;
  if (Math.abs(ratio - 1) > 0.0005) {
    G.top.w = clamp(G.top.w * ratio, MIN_OVERLAP, layout.initialWidth);
    G.top.x *= ratio;
    for (const b of G.blocks) {
      b.x *= ratio;
      b.w = clamp(b.w * ratio, MIN_OVERLAP, layout.initialWidth);
    }
    if (G.moving) {
      G.moving.w = clamp(G.moving.w * ratio, MIN_OVERLAP, layout.initialWidth);
      G.moving.x = layout.cx + (G.moving.x - old.cx) * ratio;
      G.moving.range = movingRange(G.moving.w);
    }
    if (G.falling) {
      G.falling.w = clamp(G.falling.w * ratio, MIN_OVERLAP, layout.initialWidth);
      G.falling.x = layout.cx + (G.falling.x - old.cx) * ratio;
    }
  }
  if (G.moving) {
    G.moving.range = movingRange(G.moving.w);
    G.moving.x = clamp(G.moving.x, layout.cx - G.moving.range, layout.cx + G.moving.range);
  }
  _hudCache.width = -1;
}

function bindUI() {
  $('play-button').addEventListener('click', () => {
    audio.unlock();
    startGame();
  });
  $('how-button').addEventListener('click', () => {
    audio.unlock();
    audio.click();
    openModal('how-modal');
  });
  $('how-button-2').addEventListener('click', () => {
    audio.unlock();
    audio.click();
    openModal('how-modal');
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close');
      audio.click();
      closeModal(id);
      if (id === 'how-modal' && G.screen === 'home' && btn.classList.contains('primary-btn')) {
        startGame();
      }
    });
  });

  $('sound-button').addEventListener('click', () => {
    audio.unlock();
    toggleMute();
  });

  $('pause-button').addEventListener('click', () => {
    audio.unlock();
    togglePause();
  });

  $('resume-button').addEventListener('click', () => {
    audio.click();
    resumeGame();
  });
  $('pause-restart-button').addEventListener('click', () => {
    audio.unlock();
    audio.click();
    audio.setPaused(false);
    startGame();
  });
  $('pause-home-button').addEventListener('click', () => {
    audio.click();
    leaveToHome();
  });

  $('result-again-button').addEventListener('click', () => {
    audio.unlock();
    startGame();
  });
  $('result-home-button').addEventListener('click', () => {
    audio.click();
    goHome();
  });

  $('brand-button').addEventListener('click', () => {
    audio.unlock();
    if (G.screen === 'game') {
      if (modalOpen('pause-modal')) {
        leaveToHome();
        return;
      }
      if (G.paused || G.phase === 'moving' || G.phase === 'resolving') {
        leaveToHome();
        return;
      }
      goHome();
      return;
    }
    if (G.screen === 'home' && modalOpen('how-modal')) closeModal('how-modal');
  });

  // Hold-to-tether via the on-screen button (mouse + touch + pen).
  const tetherBtn = $('tether-button');
  tetherBtn.addEventListener('pointerdown', (e) => {
    audio.unlock();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    try {
      tetherBtn.setPointerCapture(e.pointerId);
    } catch {
      /* not fatal */
    }
    pressTether();
  });
  tetherBtn.addEventListener('contextmenu', (e) => e.preventDefault());

  // Hold anywhere on the open sky to tether as well.
  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (G.screen !== 'game' || G.paused) return;
    if (e.target !== canvas) return;
    e.preventDefault();
    pressTether();
  });

  window.addEventListener('pointerup', () => releaseTether());
  window.addEventListener('pointercancel', () => releaseTether());

  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (key === 'm' || key === 'M') {
      if (!e.repeat) {
        audio.unlock();
        toggleMute();
      }
      return;
    }
    if (key === 'Escape') {
      if (modalOpen('how-modal')) {
        closeModal('how-modal');
      } else if (modalOpen('pause-modal')) {
        resumeGame();
      } else if (G.screen === 'game' && !modalOpen('result-modal')) {
        pauseGame();
      }
      return;
    }
    if (key === 'p' || key === 'P') {
      if (e.repeat) return;
      if (modalOpen('how-modal') || modalOpen('pause-modal')) return;
      if (G.screen === 'game' && !modalOpen('result-modal') && (G.phase === 'moving' || G.phase === 'resolving')) togglePause();
      return;
    }
    if (key === ' ' || e.code === 'Space') {
      if (G.screen === 'home') {
        if (!modalOpen('how-modal')) {
          e.preventDefault();
          if (!e.repeat) {
            audio.unlock();
            startGame();
          }
        }
        return;
      }
      if (G.screen === 'game') {
        if (modalOpen('result-modal') || modalOpen('pause-modal') || modalOpen('how-modal')) return;
        e.preventDefault();
        audio.unlock();
        if (!e.repeat) pressTether();
      }
      return;
    }
    if (key === 'Enter' && G.screen === 'home' && !e.repeat) {
      if (modalOpen('how-modal')) return;
      const ae = document.activeElement;
      if (!ae || ae.tagName !== 'BUTTON') {
        e.preventDefault();
        audio.unlock();
        startGame();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.code === 'Space') releaseTether();
  });

  window.addEventListener('blur', () => {
    releaseTether();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      releaseTether();
      if (G.screen === 'game' && !G.paused && (G.phase === 'moving' || G.phase === 'resolving')) pauseGame();
    }
  });

  let resizeTimer = 0;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 90);
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
}

/* ---------------------------- boot ---------------------------- */
function initGame() {
  loadStore();
  audio.muted = Boolean(store.muted);
  const soundBtn = $('sound-button');
  if (soundBtn) {
    soundBtn.classList.toggle('muted', audio.muted);
    soundBtn.setAttribute('aria-label', audio.muted ? 'Unmute sound' : 'Mute sound');
  }

  resizeCanvas();
  resetRun();
  goHome();
  bindUI();

  G.lastTime = performance.now();
  requestAnimationFrame(tick);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initGame);
} else {
  initGame();
}
