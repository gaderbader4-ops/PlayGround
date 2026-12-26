/* ═══════════════════════════════════════════════════════════════════════════
   LIGNE MORTE ARCADE — LE DERNIER FIL
   Core game loop, level logic and UI glue.
   - Your line is lethal. One life, no brakes.
   - NEW MECHANIC  ARC-PULSE : burn a charge to sever your own dead line.
   - NEW LEVEL     04 · LE DERNIER FIL : bank 5 sparks, then escape the blackout.
   ═══════════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const R = window.LMRender;
  const Sound = window.LMSound;
  const C = R.C;
  const TAU = Math.PI * 2;

  /* ───────────────────────────── DOM ───────────────────────────── */
  const $ = (id) => document.getElementById(id);
  const canvas = $('game');
  const stage = $('stage');
  const hud = $('hud');
  const banner = $('banner');
  const bannerKicker = banner.querySelector('.banner-kicker');
  const bannerTitle = banner.querySelector('.banner-title');

  const screens = {
    title: $('screen-title'),
    pause: $('screen-pause'),
    gameover: $('screen-gameover'),
    clear: $('screen-clear'),
  };

  const ui = {
    powerFill: $('power-fill'),
    powerVal: $('power-val'),
    powerStatus: $('power-status'),
    powerBar: $('power-bar'),
    relayPips: Array.from($('relay-pips').children),
    relayVal: $('relay-val'),
    score: $('hud-score'),
    pulsePips: Array.from($('pulse-pips').children),
    pulsePipsWrap: $('pulse-pips'),
    pulseMeter: $('pulse-meter'),
    pulseTouch: $('btn-pulse-touch'),
    pulseTouchCount: $('touch-pulse-count'),
    titleBest: $('title-best'),
    goScore: $('go-score'),
    goSparks: $('go-sparks'),
    goTime: $('go-time'),
    goBest: $('go-best'),
    goRecord: $('go-record'),
    goTitle: $('gameover-title'),
    goReason: $('gameover-reason'),
    clearScore: $('clear-score'),
    clearTime: $('clear-time'),
    clearPower: $('clear-power'),
    clearBreakdown: $('clear-breakdown'),
    clearBest: $('clear-best'),
    clearRecord: $('clear-record'),
  };

  /* ───────────────────────────── Config ───────────────────────────── */
  const CFG = {
    need: 5,
    maxCharges: 3,
    startCharges: 1,
    grace: 3.6,          // seconds before the blackout starts closing in
    shrinkDur: 52,       // seconds from 100% grid to the 34% "last wire" board
    finaleDur: 5.5,      // seconds for the board to collapse completely after that
    baseInset: 0.33,     // each side loses 33% of its dimension at full shrink
    trailStep: 4,
    trailStub: 34,
    turnSpacing: 8,
    droneCount: 3,
    moveSubstep: 4,
  };

  const STORE_BEST = 'ligneMorte.lastWire.best';
  const STORE_MUTE = 'ligneMorte.lastWire.muted';

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, k) => a + (b - a) * k;
  const fmt = (n, len = 6) => String(Math.max(0, Math.floor(n))).padStart(len, '0');
  const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
  const timeStr = (s) => `${s.toFixed(1)}s`;

  function loadNum(key, fallback) {
    try {
      const v = Number(window.localStorage.getItem(key));
      return Number.isFinite(v) ? v : fallback;
    } catch (e) { return fallback; }
  }
  function saveNum(key, value) {
    try { window.localStorage.setItem(key, String(value)); } catch (e) { /* private mode */ }
  }

  let best = Math.max(0, Math.floor(loadNum(STORE_BEST, 0)));
  let muted = loadNum(STORE_MUTE, 0) === 1;
  Sound.muted = muted;
  document.body.classList.toggle('muted', muted);

  /* ───────────────────────────── State ───────────────────────────── */
  let state = 'title';        // title | playing | paused | dying | gameover | clear
  let W = 0, H = 0, DPR = 1;
  let arena = { x: 0, y: 0, w: 0, h: 0, r: 10 };
  let time = 0;               // global animation clock (seconds)
  let lastFrame = 0;
  let run = null;             // active run (also kept while paused / dying / result screens)
  let attract = null;
  let bannerTimer = 0;
  let swipe = null;
  let hudCache = {};

  /* ───────────────────────────── Geometry ───────────────────────────── */
  function computeArena() {
    const pad = W < 560 ? 7 : W < 900 ? 10 : 14;
    arena = { x: pad, y: pad, w: Math.max(1, W - pad * 2), h: Math.max(1, H - pad * 2), r: W < 560 ? 8 : 11 };
    return arena;
  }
  const minDim = () => Math.min(arena.w, arena.h);
  const playerRadius = () => clamp(minDim() * 0.014, 6.5, 10);
  const playerSpeed = () => clamp(minDim() * 0.43, 170, 265);
  const pulseRadius = () => clamp(minDim() * 0.30, 120, 215);
  const droneRadius = () => clamp(minDim() * 0.024, 11, 16);
  const cellRadius = () => clamp(minDim() * 0.026, 13, 19);
  const gateRadius = () => clamp(minDim() * 0.058, 24, 40);

  function getShrink() {
    if (!run) return { p: 0, f: 0, inset: 0 };
    const t = run.elapsed - CFG.grace;
    if (t <= 0) return { p: 0, f: 0, inset: 0 };
    const p = Math.min(1, t / CFG.shrinkDur);
    const f = t > CFG.shrinkDur ? Math.min(1, (t - CFG.shrinkDur) / CFG.finaleDur) : 0;
    const inset = Math.min(0.5, p * CFG.baseInset + f * (0.5 - CFG.baseInset));
    return { p, f, inset };
  }

  function getLiveRect() {
    const s = getShrink();
    return {
      x: arena.x + arena.w * s.inset,
      y: arena.y + arena.h * s.inset,
      w: arena.w * (1 - 2 * s.inset),
      h: arena.h * (1 - 2 * s.inset),
      inset: s.inset,
    };
  }

  function getPower() {
    return Math.max(0, Math.min(100, Math.round((1 - 2 * getShrink().inset) * 100)));
  }

  /* ───────────────────────────── Screen / banner ───────────────────────────── */
  function showScreen(name) {
    for (const key of Object.keys(screens)) {
      const el = screens[key];
      el.hidden = key !== name;
      if (key === name && el.classList.contains('modal-screen')) {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      }
    }
  }

  function setState(next) {
    state = next;
    document.body.dataset.state = next;
    hud.classList.toggle('hidden', next === 'title');
  }

  function hideBanner() {
    clearTimeout(bannerTimer);
    banner.classList.remove('show');
  }

  function showBanner(kicker, title, tone = 'cyan', ms = 2000) {
    clearTimeout(bannerTimer);
    bannerKicker.textContent = kicker;
    bannerTitle.textContent = title;
    banner.className = `banner tone-${tone}`;
    void banner.offsetWidth;
    banner.classList.add('show');
    bannerTimer = setTimeout(() => banner.classList.remove('show'), ms);
  }

  /* ───────────────────────────── Canvas sizing ───────────────────────────── */
  function fitCanvas() {
    const rect = stage.getBoundingClientRect();
    const nw = Math.max(280, Math.round(rect.width));
    const nh = Math.max(240, Math.round(rect.height));
    if (nw === W && nh === H && canvas.width > 0) return;
    const oldW = W, oldH = H;
    W = nw; H = nh;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    R.resize(W, H, DPR);
    if (run && oldW > 0 && oldH > 0) {
      scaleRunTo(nw / oldW, nh / oldH);
    } else if (state === 'title') {
      setupAttract();
    } else {
      computeArena();
    }
  }

  function scaleRunTo(sx, sy) {
    if (!run) return;
    computeArena();
    const P = run.player;
    P.x *= sx; P.y *= sy; P.r = playerRadius(); P.speed = playerSpeed();
    for (const pt of run.trail) { pt.x *= sx; pt.y *= sy; }
    for (const d of run.drones) { d.x *= sx; d.y *= sy; d.speed = droneSpeed(d.index); }
    if (run.cell) { run.cell.x *= sx; run.cell.y *= sy; }
    if (run.gate) { run.gate.x *= sx; run.gate.y *= sy; }
    for (const p of run.pulses) { p.x *= sx; p.y *= sy; p.maxR = pulseRadius(); }
    for (const p of run.particles) { p.x *= sx; p.y *= sy; p.vx *= sx; p.vy *= sy; }
    for (const p of run.popups) { p.x *= sx; p.y *= sy; }
  }

  /* ───────────────────────────── Attract mode (title backdrop) ───────────────────────────── */
  function setupAttract() {
    computeArena();
    const a = arena;
    const frac = [
      [0.055, 0.16], [0.945, 0.16], [0.945, 0.33], [0.075, 0.33], [0.075, 0.50],
      [0.925, 0.50], [0.925, 0.67], [0.095, 0.67], [0.095, 0.84], [0.945, 0.84],
    ];
    const path = frac.map(([x, y]) => ({ x: a.x + a.w * x, y: a.y + a.h * y }));
    const speed = playerSpeed();
    attract = {
      t: 0,
      path,
      seg: 0,
      x: path[0].x,
      y: path[0].y,
      dx: 1,
      dy: 0,
      r: playerRadius(),
      speed,
      trail: [],
      pulseT: 0,
      pulse: null,
      pulseR: pulseRadius(),
      particles: [],
      popups: [],
      drones: [
        { x: a.x + a.w * 0.72, y: a.y + a.h * 0.27, vx: 74, vy: 48, angle: 0, dx: 0.84, dy: 0.54, state: 'active' },
        { x: a.x + a.w * 0.26, y: a.y + a.h * 0.74, vx: -58, vy: -54, angle: 1, dx: -0.73, dy: -0.68, state: 'active' },
        { x: a.x + a.w * 0.56, y: a.y + a.h * 0.62, vx: 50, vy: -66, angle: 2, dx: 0.6, dy: -0.8, state: 'active' },
      ],
      cells: [
        { x: a.x + a.w * 0.64, y: a.y + a.h * 0.74, ph: 0.4 },
        { x: a.x + a.w * 0.30, y: a.y + a.h * 0.24, ph: 2.1 },
      ],
      gate: { x: a.x + a.w * 0.80, y: a.y + a.h * 0.56 },
    };
  }

  function updateAttract(dt) {
    const a = attract;
    if (!a) return;
    a.t += dt;
    let move = a.speed * dt;
    let guard = 0;
    while (move > 0.0001 && a.seg < a.path.length - 1 && guard++ < 8) {
      const next = a.path[a.seg + 1];
      const ddx = next.x - a.x, ddy = next.y - a.y;
      const dist = Math.hypot(ddx, ddy) || 1;
      const step = Math.min(move, dist);
      a.x += (ddx / dist) * step;
      a.y += (ddy / dist) * step;
      a.dx = ddx / dist;
      a.dy = ddy / dist;
      move -= step;
      if (step >= dist - 0.001) a.seg++;
    }
    const last = a.trail[a.trail.length - 1];
    if (!last || Math.hypot(a.x - last.x, a.y - last.y) >= 4.5) {
      a.trail.push({ x: a.x, y: a.y, alive: true, life: 7.5 });
    }
    for (const pt of a.trail) pt.life -= dt;
    while (a.trail.length && a.trail[0].life <= 0) a.trail.shift();
    if (a.trail.length > 1000) a.trail.splice(0, a.trail.length - 1000);

    if (a.seg >= a.path.length - 1) {
      a.trail.length = 0;
      a.x = a.path[0].x; a.y = a.path[0].y;
      a.seg = 0; a.dx = 1; a.dy = 0;
    }

    a.pulseT += dt;
    if (a.pulseT >= 2.9) {
      a.pulseT = 0;
      const Rr = a.pulseR;
      a.pulse = { x: a.x, y: a.y, age: 0, maxAge: 0.58, maxR: Rr };
      a.trail = a.trail.filter((pt) => Math.hypot(pt.x - a.x, pt.y - a.y) > Rr);
      burstInto(a.particles, a.x, a.y, 24, { colors: [C.cyan, C.white, C.pink], speed: [70, 270], life: [0.3, 0.7], size: [1.2, 3] });
      a.popups.push({ x: a.x, y: a.y - a.r * 3.4, text: 'LINE CUT', color: C.cyan, life: 0, max: 0.9, size: 13 });
    }
    if (a.pulse) {
      a.pulse.age += dt;
      if (a.pulse.age >= a.pulse.maxAge) a.pulse = null;
    }

    const dr = droneRadius();
    const pad = dr * 2.2;
    for (let i = 0; i < a.drones.length; i++) {
      const d = a.drones[i];
      d.angle += dt * (i % 2 ? -2.2 : 2.2);
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < arena.x + pad) { d.x = arena.x + pad; d.vx = Math.abs(d.vx); }
      if (d.x > arena.x + arena.w - pad) { d.x = arena.x + arena.w - pad; d.vx = -Math.abs(d.vx); }
      if (d.y < arena.y + pad) { d.y = arena.y + pad; d.vy = Math.abs(d.vy); }
      if (d.y > arena.y + arena.h - pad) { d.y = arena.y + arena.h - pad; d.vy = -Math.abs(d.vy); }
      const sp = Math.hypot(d.vx, d.vy) || 1;
      d.dx = d.vx / sp; d.dy = d.vy / sp;
    }
    updateEffectsList(a.particles, a.popups, dt);
  }

  function drawAttract() {
    const t = time;
    R.drawBackdrop(t);
    R.drawArenaBase(arena, t);
    if (!attract) return;
    R.drawGate(attract.gate, gateRadius(), t);
    for (const c of attract.cells) R.drawCell(c, cellRadius(), t);
    for (const d of attract.drones) R.drawDrone(d, droneRadius(), t);
    R.drawTrail(attract.trail);
    if (attract.pulse) R.drawPulse(attract.pulse);
    R.drawRider(attract.x, attract.y, attract.dx, attract.dy, attract.r, t);
    R.drawParticles(attract.particles);
    R.drawPopups(attract.popups);
  }

  /* ───────────────────────────── FX helpers ───────────────────────────── */
  function burstInto(list, x, y, count, opts = {}) {
    const colors = opts.colors || [C.cyan];
    const speed = opts.speed || [60, 260];
    const life = opts.life || [0.3, 0.8];
    const size = opts.size || [1.5, 3.2];
    const drag = opts.drag == null ? 0.915 : opts.drag;
    const streak = !!opts.streak;
    const grav = opts.grav || 0;
    for (let i = 0; i < count; i++) {
      if (list.length > 520) list.shift();
      const ang = Math.random() * TAU;
      const sp = speed[0] + Math.random() * (speed[1] - speed[0]);
      const lf = life[0] + Math.random() * (life[1] - life[0]);
      list.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        life: lf, max: lf,
        size: size[0] + Math.random() * (size[1] - size[0]),
        color: colors[(Math.random() * colors.length) | 0],
        drag, streak, grav,
      });
    }
  }

  function updateEffectsList(particles, popups, dt) {
    const dragK = Math.pow(0.915, dt * 60);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vx *= dragK; p.vy *= dragK;
      if (p.grav) p.vy += p.grav * dt;
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.life += dt;
      p.y -= 28 * dt;
      if (p.life >= p.max) popups.splice(i, 1);
    }
  }

  function burst(x, y, count, opts) { burstInto(run.particles, x, y, count, opts); }
  function popup(x, y, text, color, size = 14, max = 0.9) {
    if (run.popups.length > 24) run.popups.shift();
    run.popups.push({ x, y, text, color, size, life: 0, max });
  }

  /* ───────────────────────────── Run setup ───────────────────────────── */
  function droneSpeed(i) {
    return clamp(playerSpeed() * (0.28 + 0.036 * i), 58, 126);
  }

  function safeBounds(L, margin) {
    return {
      x1: Math.min(L.x + margin, L.x + L.w - margin),
      x2: Math.max(L.x + margin, L.x + L.w - margin),
      y1: Math.min(L.y + margin, L.y + L.h - margin),
      y2: Math.max(L.y + margin, L.y + L.h - margin),
    };
  }

  function resetRun() {
    computeArena();
    const pr = playerRadius();
    const sp = playerSpeed();
    const P = {
      x: arena.x + arena.w * 0.14,
      y: arena.y + arena.h * 0.5,
      dx: 1, dy: 0,
      r: pr,
      speed: sp,
      queue: [],
      lastTurnAt: -999,
      traveled: 0,
    };

    const trail = [];
    const steps = Math.ceil(CFG.trailStub / CFG.trailStep);
    for (let i = steps; i >= 1; i--) {
      const d = -((CFG.trailStub * i) / steps);
      trail.push({ x: P.x + d, y: P.y, d, alive: true });
    }
    trail.push({ x: P.x, y: P.y, d: 0, alive: true });

    const drones = [];
    for (let i = 0; i < CFG.droneCount; i++) {
      const d = {
        index: i, x: 0, y: 0, dx: 1, dy: 0, speed: droneSpeed(i),
        angle: i * 1.3, state: 'wait', timer: 0, spawnDur: 0.85,
      };
      if (i === 0) {
        d.x = arena.x + arena.w * 0.78;
        d.y = arena.y + arena.h * 0.26;
        const th = 2.48;
        d.dx = Math.cos(th); d.dy = Math.sin(th);
        d.state = 'active';
      } else {
        d.timer = i === 1 ? 1.7 : 3.2;
      }
      drones.push(d);
    }

    run = {
      elapsed: 0,
      player: P,
      trail,
      lastSampleD: 0,
      charges: CFG.startCharges,
      collected: 0,
      score: 0,
      sparksScore: 0,
      cutterScore: 0,
      pulseCount: 0,
      drones,
      cell: null,
      gate: null,
      pulses: [],
      particles: [],
      popups: [],
      shake: 0,
      flash: 0,
      blackoutStarted: false,
      criticalWarned: false,
      lowBeepAt: 0,
      deathReason: null,
      deathTimer: 0,
      deathFx: false,
      final: null,
      record: false,
    };
    spawnCell(true);
  }

  function spawnCell(first) {
    if (!run) return;
    const L = getLiveRect();
    const P = run.player;
    const cr = cellRadius();
    const margin = cr + 12;

    if (first) {
      const ahead = Math.min(arena.w * 0.34, 340);
      const x = clamp(P.x + ahead, L.x + margin, L.x + L.w - margin);
      const y = clamp(P.y, L.y + margin, L.y + L.h - margin);
      run.cell = { x, y, ph: 0 };
      return;
    }

    const b = safeBounds(L, margin);
    let bestC = null;
    let bestScore = -Infinity;
    for (let i = 0; i < 56; i++) {
      const cx = lerp(b.x1, b.x2, Math.random());
      const cy = lerp(b.y1, b.y2, Math.random());
      const dP = Math.hypot(cx - P.x, cy - P.y);
      let score = Math.min(dP, 280);
      if (dP < 95) score -= 700;
      const step = Math.max(1, Math.floor(run.trail.length / 140));
      for (let k = 0; k < run.trail.length; k += step) {
        const pt = run.trail[k];
        if (!pt.alive) continue;
        if (Math.hypot(pt.x - cx, pt.y - cy) < 34) { score -= 110; break; }
      }
      for (const d of run.drones) {
        if (d.state !== 'active') continue;
        const dd = Math.hypot(d.x - cx, d.y - cy);
        if (dd < 80) score -= (80 - dd) * 2.2;
      }
      score += Math.random() * 60;
      if (score > bestScore) {
        bestScore = score;
        bestC = { x: cx, y: cy, ph: Math.random() * TAU };
      }
    }
    run.cell = bestC || { x: (L.x + L.w) / 2, y: (L.y + L.h) / 2, ph: 0 };
  }

  function openGate() {
    const L = getLiveRect();
    const P = run.player;
    const gr = gateRadius();
    const b = safeBounds(L, gr + 14);
    let bestC = null;
    let bestScore = -Infinity;
    for (let i = 0; i < 72; i++) {
      const cx = lerp(b.x1, b.x2, Math.random());
      const cy = lerp(b.y1, b.y2, Math.random());
      const dP = Math.hypot(cx - P.x, cy - P.y);
      let score = Math.min(dP, 420);
      for (const d of run.drones) {
        if (d.state !== 'active' && d.state !== 'spawning') continue;
        const dd = Math.hypot(d.x - cx, d.y - cy);
        if (dd < gr + 70) score -= (gr + 70 - dd) * 1.5;
      }
      score += Math.random() * 30;
      if (score > bestScore) {
        bestScore = score;
        bestC = { x: cx, y: cy, age: 0 };
      }
    }
    run.gate = bestC || { x: (L.x + L.w) / 2, y: (L.y + L.h) / 2, age: 0 };
    run.cell = null;
    // Cutters already hunting you stay; no fresh respawns now that the exit is live.
    for (const d of run.drones) {
      if (d.state === 'wait') d.timer = 99;
    }
  }

  function relocateGate() {
    const L = getLiveRect();
    const P = run.player;
    const gr = gateRadius();
    const b = safeBounds(L, gr + 14);
    let bestC = null;
    let bestScore = -Infinity;
    for (let i = 0; i < 48; i++) {
      const cx = lerp(b.x1, b.x2, Math.random());
      const cy = lerp(b.y1, b.y2, Math.random());
      let score = Math.min(Math.hypot(cx - P.x, cy - P.y), 350);
      for (const d of run.drones) {
        if (d.state !== 'active') continue;
        const dd = Math.hypot(d.x - cx, d.y - cy);
        if (dd < gr + 60) score -= (gr + 60 - dd);
      }
      if (score > bestScore) { bestScore = score; bestC = { x: cx, y: cy }; }
    }
    if (bestC && run.gate) {
      run.gate.x = bestC.x;
      run.gate.y = bestC.y;
      run.gate.age = 0;
      run.gate.justMoved = true;
    }
  }

  function placeDroneSpawn(d) {
    const L = getLiveRect();
    const P = run.player;
    const dr = droneRadius();
    const b = safeBounds(L, dr + 8);
    let best = null;
    let bestScore = -Infinity;
    for (let k = 0; k < 28; k++) {
      const x = lerp(b.x1, b.x2, Math.random());
      const y = lerp(b.y1, b.y2, Math.random());
      let score = Math.min(Math.hypot(x - P.x, y - P.y), 280) + Math.random() * 50;
      for (const o of run.drones) {
        if (o === d || o.state !== 'active') continue;
        if (Math.hypot(o.x - x, o.y - y) < dr * 5) score -= 60;
      }
      if (score > bestScore) { bestScore = score; best = { x, y }; }
    }
    d.x = best.x; d.y = best.y;
    const th = Math.random() * TAU;
    d.dx = Math.cos(th); d.dy = Math.sin(th);
    d.angle = Math.random() * TAU;
    d.state = 'spawning';
    d.spawnDur = 0.85;
    d.timer = 0.85;
  }

  /* ───────────────────────────── Input → run ───────────────────────────── */
  function queueTurn(nx, ny) {
    if (state !== 'playing' || !run) return;
    const P = run.player;
    const last = P.queue.length ? P.queue[P.queue.length - 1] : P;
    if (nx === -last.dx && ny === -last.dy) return;   // no 180s into your own neck
    if (nx === last.dx && ny === last.dy) return;     // already heading that way
    if (P.queue.length >= 2) return;
    P.queue.push({ dx: nx, dy: ny });
  }

  function eraseTrail(cx, cy, Rr) {
    const r2 = Rr * Rr;
    let cut = 0;
    for (const pt of run.trail) {
      if (!pt.alive) continue;
      const dx = pt.x - cx, dy = pt.y - cy;
      if (dx * dx + dy * dy < r2) { pt.alive = false; cut++; }
    }
    return cut;
  }

  function triggerPulse() {
    if (state !== 'playing' || !run) return;
    const P = run.player;
    if (run.pulses.length > 0) return;
    if (run.charges <= 0) { denyPulse(); return; }

    run.charges--;
    run.pulseCount++;
    const Rr = pulseRadius();
    const cut = eraseTrail(P.x, P.y, Rr);
    run.pulses.push({ x: P.x, y: P.y, age: 0, maxAge: 0.58, maxR: Rr });

    let killed = 0;
    for (const d of run.drones) {
      if (d.state !== 'active' && d.state !== 'spawning') continue;
      if (Math.hypot(d.x - P.x, d.y - P.y) <= Rr + droneRadius() * 0.35) {
        killDrone(d);
        killed++;
      }
    }

    burst(P.x, P.y, 38, {
      colors: [C.cyan, C.white, C.pink, C.gold],
      speed: [80, 330], life: [0.3, 0.75], size: [1.4, 3.6], streak: true,
    });
    run.shake = Math.max(run.shake, 7 + killed * 2.5);
    run.flash = Math.max(run.flash, 0.13);
    popup(
      P.x, P.y - P.r * 3.4,
      killed ? `ARC-PULSE ×${killed}` : (cut > 0 ? 'LINE CUT' : 'ARC-PULSE'),
      C.cyan, 14, 0.95,
    );
    Sound.pulse();
    updateHud(true);
  }

  function denyPulse() {
    Sound.deny();
    popup(run.player.x, run.player.y - run.player.r * 3.2, 'NO CHARGE', C.pinkSoft, 12, 0.65);
    for (const el of [ui.pulsePipsWrap, ui.pulseTouch]) {
      el.classList.remove('deny');
      void el.offsetWidth;
      el.classList.add('deny');
    }
  }

  function killDrone(d) {
    burst(d.x, d.y, 28, {
      colors: [C.red, C.orange, C.white, C.gold],
      speed: [70, 300], life: [0.35, 0.85], size: [1.5, 3.8], streak: true,
    });
    run.score += 75;
    run.cutterScore += 75;
    popup(d.x, d.y - droneRadius() * 1.6, '+75', C.gold, 14, 0.9);
    run.shake = Math.max(run.shake, 9);
    Sound.droneKill();
    d.state = 'wait';
    d.timer = run.gate ? 99 : 5.2 + Math.random() * 1.6;
    d.spawnDur = 0.85;
  }

  /* ───────────────────────────── Collision helpers ───────────────────────────── */
  function segDistSq(px, py, ax, ay, bx, by) {
    const vx = bx - ax, vy = by - ay;
    const len = vx * vx + vy * vy;
    let t = len > 0 ? ((px - ax) * vx + (py - ay) * vy) / len : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const dx = px - (ax + vx * t);
    const dy = py - (ay + vy * t);
    return dx * dx + dy * dy;
  }

  function hitsOwnTrail() {
    const P = run.player;
    const pts = run.trail;
    if (pts.length < 2) return false;
    const skip = Math.max(20, P.r * 2.4 + 6);
    const thr = Math.max(3.4, P.r * 0.62);
    const thr2 = thr * thr;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!a.alive || !b.alive) continue;
      if (P.traveled - b.d < skip) continue;
      if ((a.x < P.x - thr && b.x < P.x - thr) || (a.x > P.x + thr && b.x > P.x + thr)) continue;
      if ((a.y < P.y - thr && b.y < P.y - thr) || (a.y > P.y + thr && b.y > P.y + thr)) continue;
      if (segDistSq(P.x, P.y, a.x, a.y, b.x, b.y) < thr2) return true;
    }
    return false;
  }

  /* ───────────────────────────── Per-frame run update ───────────────────────────── */
  function updatePlayer(dt) {
    const P = run.player;

    // Apply one queued quarter-turn once we have moved far enough to make a clean corner.
    if (P.queue.length && P.traveled - P.lastTurnAt >= CFG.turnSpacing) {
      const turn = P.queue.shift();
      if (!(turn.dx === -P.dx && turn.dy === -P.dy)) {
        P.dx = turn.dx; P.dy = turn.dy;
        P.lastTurnAt = P.traveled;
        const lastPt = run.trail[run.trail.length - 1];
        if (lastPt && (Math.abs(lastPt.x - P.x) > 0.05 || Math.abs(lastPt.y - P.y) > 0.05)) {
          run.trail.push({ x: P.x, y: P.y, d: P.traveled, alive: true });
        }
        run.lastSampleD = P.traveled;
        burst(P.x, P.y, 4, { colors: [C.cyan, C.white], speed: [25, 95], life: [0.18, 0.36], size: [1, 2.2] });
        Sound.turn();
      }
    }

    let remain = P.speed * dt;
    let guard = 0;
    while (remain > 0.0001 && guard++ < 40) {
      const step = Math.min(CFG.moveSubstep, remain);
      P.x += P.dx * step;
      P.y += P.dy * step;
      P.traveled += step;
      remain -= step;

      if (P.traveled - run.lastSampleD >= CFG.trailStep) {
        run.trail.push({ x: P.x, y: P.y, d: P.traveled, alive: true });
        run.lastSampleD = P.traveled;
      }

      const L = getLiveRect();
      if (P.x < L.x || P.x > L.x + L.w || P.y < L.y || P.y > L.y + L.h) {
        die(getShrink().inset > 0.03 ? 'blackout' : 'wall');
        return;
      }
      if (hitsOwnTrail()) {
        die('trail');
        return;
      }
    }
  }

  function updateDrones(dt) {
    const L = getLiveRect();
    const dr = droneRadius();
    for (const d of run.drones) {
      if (d.state === 'wait') {
        if (d.timer > 20) continue; // parked after gate opens
        d.timer -= dt;
        if (d.timer <= 0 && !run.gate) placeDroneSpawn(d);
        continue;
      }
      d.angle += dt * (d.index % 2 ? -2.5 : 2.5);
      if (d.state === 'spawning') {
        d.timer -= dt;
        if (d.timer <= 0) {
          d.state = 'active';
          d.timer = 0;
          burst(d.x, d.y, 8, { colors: [C.red, C.orange], speed: [30, 110], life: [0.2, 0.4], size: [1, 2.4] });
        }
        continue;
      }
      // Active cutter: bounce inside the shrinking live rectangle.
      d.x += d.dx * d.speed * dt;
      d.y += d.dy * d.speed * dt;
      const b = safeBounds(L, dr * 0.95);
      if (b.x1 === b.x2) {
        d.x = b.x1;
      } else if (d.x < b.x1) {
        d.x = b.x1; d.dx = Math.abs(d.dx);
      } else if (d.x > b.x2) {
        d.x = b.x2; d.dx = -Math.abs(d.dx);
      }
      if (b.y1 === b.y2) {
        d.y = b.y1;
      } else if (d.y < b.y1) {
        d.y = b.y1; d.dy = Math.abs(d.dy);
      } else if (d.y > b.y2) {
        d.y = b.y2; d.dy = -Math.abs(d.dy);
      }
    }
  }

  function updateEffects(dt) {
    updateEffectsList(run.particles, run.popups, dt);
    for (let i = run.pulses.length - 1; i >= 0; i--) {
      const p = run.pulses[i];
      p.age += dt;
      if (p.age >= p.maxAge) run.pulses.splice(i, 1);
    }
    if (run.gate) run.gate.age += dt;
    run.shake *= Math.exp(-dt * 8.5);
    if (run.shake < 0.05) run.shake = 0;
    run.flash *= Math.exp(-dt * 8);
    if (run.flash < 0.008) run.flash = 0;
  }

  function updateBlackout() {
    if (!run.blackoutStarted && run.elapsed >= CFG.grace) {
      run.blackoutStarted = true;
      if (!run.gate) showBanner('ALERTE // GRID FAILURE', 'BLACKOUT IN PROGRESS', 'red', 2000);
      Sound.blackout();
      run.shake = Math.max(run.shake, 5);
    }

    const s = getShrink();
    if (s.inset <= 0.0005) return;
    const L = getLiveRect();

    // The blackout eats old trail as it sweeps past.
    for (const pt of run.trail) {
      if (!pt.alive) continue;
      if (pt.x < L.x - 0.5 || pt.x > L.x + L.w + 0.5 || pt.y < L.y - 0.5 || pt.y > L.y + L.h + 0.5) {
        pt.alive = false;
      }
    }

    // Rescuing objectives that are about to be swallowed by the dead zone.
    if (run.cell) {
      const c = run.cell;
      const cr = cellRadius();
      const m = cr * 0.55;
      if (c.x < L.x + m || c.x > L.x + L.w - m || c.y < L.y + m || c.y > L.y + L.h - m) {
        burst(c.x, c.y, 10, { colors: [C.gold, C.orange], speed: [25, 90], life: [0.25, 0.5], size: [1, 2.4] });
        spawnCell(false);
      }
    }
    if (run.gate) {
      const g = run.gate;
      const gr = gateRadius();
      const m = gr * 0.7;
      if (g.x < L.x + m || g.x > L.x + L.w - m || g.y < L.y + m || g.y > L.y + L.h - m) relocateGate();
    }
  }

  function collectCell(c) {
    run.collected++;
    run.charges = Math.min(CFG.maxCharges, run.charges + 1);
    run.score += 100;
    run.sparksScore += 100;
    burst(c.x, c.y, 26, {
      colors: [C.gold, C.goldSoft, C.white, C.cyan],
      speed: [60, 260], life: [0.3, 0.75], size: [1.4, 3.4], streak: true,
    });
    popup(c.x, c.y - 8, '+100', C.gold, 15, 0.95);
    Sound.cell();

    if (run.collected >= CFG.need) {
      run.cell = null;
      openGate();
      burst(run.gate.x, run.gate.y, 30, { colors: [C.green, C.cyan, C.white], speed: [50, 240], life: [0.4, 0.8], size: [1.4, 3.2] });
      popup(run.gate.x, run.gate.y - gateRadius() * 2.1, 'GATE ONLINE', C.green, 13, 1.15);
      showBanner('EXTRACTION // GATE ONLINE', 'GET OUT BEFORE THE GRID DIES', 'green', 2600);
      Sound.gate();
      run.flash = Math.max(run.flash, 0.16);
      run.shake = Math.max(run.shake, 6);
    } else {
      spawnCell(false);
    }
    updateHud(true);
  }

  function checkPickups() {
    const P = run.player;
    if (run.cell) {
      const c = run.cell;
      if (Math.hypot(P.x - c.x, P.y - c.y) < P.r * 0.9 + cellRadius() * 0.72 + 3) {
        collectCell(c);
      }
    }
    if (state !== 'playing') return;
    if (run.gate) {
      const g = run.gate;
      if (Math.hypot(P.x - g.x, P.y - g.y) < P.r * 0.7 + gateRadius() * 0.6) {
        winRun();
        return;
      }
    }
    for (const d of run.drones) {
      if (d.state !== 'active') continue;
      const hit = P.r * 0.72 + droneRadius() * 0.74;
      if (Math.hypot(P.x - d.x, P.y - d.y) < hit) {
        die('drone');
        return;
      }
    }
  }

  function updateRun(dt) {
    run.elapsed += dt;
    updateBlackout();
    updatePlayer(dt);
    if (state !== 'playing') { updateEffects(dt); return; }
    updateDrones(dt);
    updateEffects(dt);
    checkPickups();
    if (state !== 'playing') return;

    const power = getPower();
    if (!run.criticalWarned && power <= 45 && !run.gate) {
      run.criticalWarned = true;
      showBanner('ALERTE // GRID FAILURE', 'POWER CRITICAL — BANK THE SPARKS', 'red', 1900);
      Sound.blackout();
    }
    if (power <= 25 && run.elapsed >= run.lowBeepAt) {
      Sound.beep();
      run.lowBeepAt = run.elapsed + (power <= 10 ? 0.5 : 0.85);
    }
    updateHud();
  }

  /* ───────────────────────────── Death / win / lifecycle ───────────────────────────── */
  const REASONS = {
    trail: { title: 'LIGNE COUPÉE', text: 'You crossed your own dead line. Cut it with an Arc-Pulse next time.' },
    wall: { title: 'HORS PISTE', text: 'You hit the live rail. The grid does not forgive an edge.' },
    drone: { title: 'SIGNAL DÉCHIQUETÉ', text: 'A cutter shredded your signal. Burn an Arc-Pulse or steer clear.' },
    blackout: { title: 'COUPURE GÉNÉRALE', text: 'The blackout swallowed your line. Bank the sparks faster.' },
  };

  function die(reason) {
    if (state !== 'playing' || !run) return;
    run.deathReason = reason;
    run.deathTimer = 0;
    const P = run.player;
    run.shake = 18;
    run.flash = 0.75;
    burst(P.x, P.y, 60, {
      colors: [C.cyan, C.pink, C.white, C.gold, C.red],
      speed: [90, 460], life: [0.45, 1.15], size: [1.6, 4.4], streak: true, drag: 0.935,
    });
    burst(P.x, P.y, 20, { colors: [C.pink, C.red], speed: [40, 160], life: [0.5, 1.0], size: [2, 4.5] });
    popup(P.x, P.y - P.r * 2.6, 'SIGNAL LOST', C.pink, 13, 1.05);
    P.queue.length = 0;
    Sound.stopMusic();
    Sound.death();
    hideBanner();
    setState('dying');
    showScreen(null);
  }

  function updateDying(dt) {
    run.deathTimer += dt;
    updateEffectsList(run.particles, run.popups, dt);
    run.shake *= Math.exp(-dt * 6.5);
    if (run.shake < 0.05) run.shake = 0;
    run.flash *= Math.exp(-dt * 7.5);
    if (run.flash < 0.008) run.flash = 0;
    if (run.deathTimer >= 1.05) showGameOver();
  }

  function showGameOver() {
    const r = REASONS[run.deathReason] || REASONS.trail;
    const prevBest = best;
    const isRecord = run.score > prevBest;
    if (isRecord) {
      best = run.score;
      saveNum(STORE_BEST, best);
    }
    run.record = isRecord;
    ui.goTitle.textContent = r.title;
    ui.goReason.textContent = r.text;
    ui.goSparks.textContent = `${run.collected}/${CFG.need}`;
    ui.goTime.textContent = timeStr(run.elapsed);
    ui.goBest.textContent = fmt(best);
    ui.goRecord.hidden = !isRecord;
    ui.titleBest.textContent = fmt(best);
    setState('gameover');
    showScreen('gameover');
    countUp(ui.goScore, run.score, 650);
  }

  function winRun() {
    if (state !== 'playing' || !run) return;
    const power = getPower();
    const escapeBonus = 500 + power;
    const finalScore = run.score + escapeBonus;
    const prevBest = best;
    const isRecord = finalScore > prevBest;
    if (isRecord) {
      best = finalScore;
      saveNum(STORE_BEST, best);
    }
    run.final = { power, escapeBonus, finalScore };
    run.record = isRecord;

    const g = run.gate || run.player;
    burst(g.x, g.y, 46, {
      colors: [C.green, C.cyan, C.white, C.gold],
      speed: [80, 360], life: [0.5, 1.1], size: [1.5, 4], streak: true,
    });
    run.flash = Math.max(run.flash, 0.34);
    run.shake = Math.max(run.shake, 7);
    Sound.stopMusic();
    Sound.win();

    ui.clearTime.textContent = timeStr(run.elapsed);
    ui.clearPower.textContent = `${power}%`;
    ui.clearBreakdown.textContent = `SPARKS +${run.sparksScore} · CUTTERS +${run.cutterScore} · ESCAPE BONUS +${escapeBonus}`;
    ui.clearBest.textContent = fmt(best);
    ui.clearRecord.hidden = !isRecord;
    ui.titleBest.textContent = fmt(best);
    hideBanner();
    setState('clear');
    showScreen('clear');
    countUp(ui.clearScore, finalScore, 900);
  }

  function startRun() {
    Sound.init();
    Sound.resume();
    run = null;
    swipe = null;
    hideBanner();
    setState('playing');
    showScreen(null);
    fitCanvas();          // layout now includes the HUD: measure the new stage size
    resetRun();
    hudCache = {};
    updateHud(true);
    Sound.stopMusic();
    Sound.startMusic();
    Sound.start();
    showBanner('OBJECTIVE // LEVEL 04', 'BANK 5 SPARKS · REACH THE GATE', 'cyan', 2500);
  }

  function pauseGame() {
    if (state !== 'playing' || !run) return;
    run.player.queue.length = 0;
    swipe = null;
    Sound.stopMusic();
    hideBanner();
    setState('paused');
    showScreen('pause');
  }

  function resumeGame() {
    if (state !== 'paused' || !run) return;
    setState('playing');
    showScreen(null);
    Sound.resume();
    Sound.startMusic();
  }

  function goTitle() {
    Sound.stopMusic();
    hideBanner();
    swipe = null;
    run = null;
    attract = null;
    setState('title');
    showScreen('title');
    ui.titleBest.textContent = fmt(best);
    screens.title.scrollTop = 0;
    fitCanvas();
    if (!attract) setupAttract();
  }

  /* ───────────────────────────── HUD ───────────────────────────── */
  function updateHud(force = false) {
    if (!run) return;
    const power = getPower();
    const status = power > 75 ? 'STABLE' : power > 45 ? 'FADING' : power > 20 ? 'CRITICAL' : 'COLLAPSING';
    const mode = power > 75 ? '' : power > 45 ? 'warn' : 'danger';

    if (force || hudCache.score !== run.score) {
      ui.score.textContent = fmt(run.score);
      hudCache.score = run.score;
    }
    if (force || hudCache.power !== power) {
      ui.powerVal.textContent = `${power}%`;
      ui.powerFill.style.width = `${power}%`;
      ui.powerBar.setAttribute('aria-valuenow', String(power));
      hudCache.power = power;
    }
    if (force || hudCache.status !== status) {
      ui.powerStatus.textContent = status;
      hudCache.status = status;
    }
    if (force || hudCache.mode !== mode) {
      hud.classList.toggle('warn', mode === 'warn');
      hud.classList.toggle('danger', mode === 'danger');
      hudCache.mode = mode;
    }
    if (force || hudCache.collected !== run.collected) {
      ui.relayPips.forEach((el, i) => el.classList.toggle('on', i < run.collected));
      ui.relayVal.textContent = `${run.collected}/${CFG.need}`;
      hudCache.collected = run.collected;
    }
    if (force || hudCache.charges !== run.charges) {
      ui.pulsePips.forEach((el, i) => el.classList.toggle('on', i < run.charges));
      ui.pulseMeter.classList.toggle('charged', run.charges > 0);
      ui.pulseTouch.classList.toggle('empty', run.charges <= 0);
      ui.pulseTouchCount.textContent = String(run.charges);
      hudCache.charges = run.charges;
    }
  }

  const countTokens = new WeakMap();
  function countUp(el, to, dur = 700) {
    const token = {};
    countTokens.set(el, token);
    const start = performance.now();
    const step = (now) => {
      if (countTokens.get(el) !== token) return;
      const k = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmtInt(to * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ───────────────────────────── Render active run ───────────────────────────── */
  function renderRun() {
    if (!run) return;
    R.drawBackdrop(time);

    let shake = null;
    if (run.shake > 0.05) {
      shake = { x: (Math.random() * 2 - 1) * run.shake, y: (Math.random() * 2 - 1) * run.shake };
    }
    R.setShake(shake);
    R.drawArenaBase(arena, time);

    const s = getShrink();
    const live = getLiveRect();
    if (s.inset > 0.0008) R.drawDeadZone(arena, live, s.inset, time);

    if (run.gate) R.drawGate(run.gate, gateRadius(), time);
    if (run.cell) R.drawCell(run.cell, cellRadius(), time);
    for (const d of run.drones) R.drawDrone(d, droneRadius(), time);
    R.drawTrail(run.trail);
    for (const p of run.pulses) R.drawPulse(p);
    if (state === 'playing' || state === 'paused') {
      const P = run.player;
      R.drawRider(P.x, P.y, P.dx, P.dy, P.r, time);
    }
    R.drawParticles(run.particles);
    R.drawPopups(run.popups);
    R.setShake(null);

    R.drawVignette(s.inset, time);
    if (run.flash > 0.008) {
      const isDeath = state === 'dying';
      R.drawFlash(run.flash, isDeath ? `rgba(255, 208, 224, ${Math.min(0.62, run.flash)})` : undefined);
    }
  }

  /* ───────────────────────────── Main loop ───────────────────────────── */
  function frame(now) {
    requestAnimationFrame(frame);
    if (!lastFrame) lastFrame = now;
    let dt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (!(dt > 0)) dt = 0;
    if (dt > 0.05) dt = 0.05; // keep physics fair through frame hitches
    time += dt;

    if (state === 'title') {
      if (attract) updateAttract(dt);
      drawAttract();
    } else if (state === 'playing') {
      if (run) updateRun(dt);
      if (run) renderRun();
    } else if (state === 'dying') {
      if (run) {
        updateDying(dt);
        renderRun();
      }
    } else if (state === 'paused') {
      if (run) renderRun();
    } else if (state === 'gameover' || state === 'clear') {
      if (run) {
        updateEffects(dt);
        renderRun();
      }
    }
  }

  /* ───────────────────────────── Sound toggle ───────────────────────────── */
  function toggleMute() {
    Sound.init();
    Sound.resume();
    muted = !muted;
    Sound.setMuted(muted);
    document.body.classList.toggle('muted', muted);
    saveNum(STORE_MUTE, muted ? 1 : 0);
  }

  /* ───────────────────────────── Events ───────────────────────────── */
  const DIRS = {
    up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0],
  };

  function bindEvents() {
    const clicks = {
      'btn-start': startRun,
      'btn-retry': startRun,
      'btn-replay': startRun,
      'btn-pause-restart': startRun,
      'btn-resume': resumeGame,
      'btn-pause': pauseGame,
      'btn-pause-quit': goTitle,
      'btn-gameover-menu': goTitle,
      'btn-clear-menu': goTitle,
      'btn-sound': toggleMute,
      'btn-sound-hud': toggleMute,
    };
    for (const id of Object.keys(clicks)) {
      const el = $(id);
      if (el) el.addEventListener('click', (e) => { e.preventDefault(); clicks[id](); });
    }

    // D-pad (touch / pointer)
    document.querySelectorAll('.dpad-btn').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        Sound.init(); Sound.resume();
        const d = DIRS[btn.dataset.dir];
        if (d) queueTurn(d[0], d[1]);
        btn.classList.add('pressed');
        try { btn.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
      });
      const release = () => btn.classList.remove('pressed');
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
      btn.addEventListener('pointerleave', release);
      btn.addEventListener('click', (e) => {
        if (e.detail === 0) {
          const d = DIRS[btn.dataset.dir];
          if (d) queueTurn(d[0], d[1]);
        }
      });
    });

    // Touch Arc-Pulse button
    const pulseBtn = ui.pulseTouch;
    pulseBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      Sound.init(); Sound.resume();
      triggerPulse();
      pulseBtn.classList.add('pressed');
      try { pulseBtn.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    });
    const releasePulse = () => pulseBtn.classList.remove('pressed');
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => pulseBtn.addEventListener(ev, releasePulse));
    pulseBtn.addEventListener('click', (e) => {
      if (e.detail === 0) { Sound.init(); Sound.resume(); triggerPulse(); }
    });

    // Swipe (or mouse-drag) steering anywhere on the playfield.
    stage.addEventListener('pointerdown', (e) => {
      if (state !== 'playing') return;
      if (e.target && e.target.closest && e.target.closest('button')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    });
    stage.addEventListener('pointermove', (e) => {
      if (!swipe || e.pointerId !== swipe.id || state !== 'playing') return;
      const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
      const threshold = 22;
      if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;
      if (Math.abs(dx) >= Math.abs(dy)) {
        queueTurn(dx > 0 ? 1 : -1, 0);
      } else {
        queueTurn(0, dy > 0 ? 1 : -1);
      }
      swipe.x = e.clientX; swipe.y = e.clientY;
    });
    const endSwipe = (e) => {
      if (swipe && e.pointerId === swipe.id) swipe = null;
    };
    stage.addEventListener('pointerup', endSwipe);
    stage.addEventListener('pointercancel', endSwipe);
    stage.addEventListener('lostpointercapture', () => { swipe = null; });

    window.addEventListener('keydown', (e) => {
      const k = e.key;
      const isSpace = k === ' ' || k === 'Spacebar' || e.code === 'Space';
      const isArrow = k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight';
      if (state !== 'title' && (isSpace || isArrow)) e.preventDefault();
      if (e.repeat) return;

      if (state === 'title') {
        if (k === 'Enter' || isSpace) { e.preventDefault(); startRun(); }
        else if (k === 'm' || k === 'M') toggleMute();
        return;
      }
      if (state === 'playing') {
        if (k === 'ArrowUp' || k === 'w' || k === 'W') queueTurn(0, -1);
        else if (k === 'ArrowDown' || k === 's' || k === 'S') queueTurn(0, 1);
        else if (k === 'ArrowLeft' || k === 'a' || k === 'A') queueTurn(-1, 0);
        else if (k === 'ArrowRight' || k === 'd' || k === 'D') queueTurn(1, 0);
        else if (isSpace || k === 'Shift' || k === 'e' || k === 'E') { e.preventDefault(); triggerPulse(); }
        else if (k === 'p' || k === 'P' || k === 'Escape') { e.preventDefault(); pauseGame(); }
        else if (k === 'm' || k === 'M') toggleMute();
        return;
      }
      if (state === 'paused') {
        if (k === 'Escape' || k === 'p' || k === 'P' || k === 'Enter' || isSpace) { e.preventDefault(); resumeGame(); }
        else if (k === 'r' || k === 'R') startRun();
        else if (k === 'm' || k === 'M') toggleMute();
        return;
      }
      if (state === 'gameover' || state === 'clear') {
        if (k === 'r' || k === 'R' || k === 'Enter' || isSpace) { e.preventDefault(); startRun(); }
        else if (k === 'Escape') goTitle();
        else if (k === 'm' || k === 'M') toggleMute();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && state === 'playing') pauseGame();
    });
    window.addEventListener('blur', () => { swipe = null; });
  }

  /* ───────────────────────────── Boot ───────────────────────────── */
  function init() {
    R.init(canvas);

    // Show touch controls on coarse-pointer devices (and as soon as a touch happens).
    const coarse = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (coarse || (navigator.maxTouchPoints > 0 && 'ontouchstart' in window)) {
      document.body.classList.add('is-touch');
    }
    window.addEventListener('touchstart', () => document.body.classList.add('is-touch'), { passive: true, once: true });

    bindEvents();
    ui.titleBest.textContent = fmt(best);
    setState('title');
    showScreen('title');
    fitCanvas();
    if (!attract) setupAttract();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => fitCanvas());
      ro.observe(stage);
    }
    window.addEventListener('resize', () => fitCanvas());
    window.addEventListener('orientationchange', () => setTimeout(() => fitCanvas(), 120));

    // Small read-only-ish debug hook for automated smoke tests and curious players.
    window.__LM = {
      version: '1.0',
      snapshot(full = false) {
        if (!run) return { state, arena: { ...arena }, best, size: { w: W, h: H } };
        const live = getLiveRect();
        const P = run.player;
        const stride = full ? 1 : 4;
        const trail = [];
        for (let i = 0; i < run.trail.length; i += stride) {
          const pt = run.trail[i];
          if (pt.alive) trail.push([Math.round(pt.x * 10) / 10, Math.round(pt.y * 10) / 10]);
        }
        return {
          state, elapsed: run.elapsed, score: run.score, collected: run.collected,
          charges: run.charges, pulseCount: run.pulseCount, power: getPower(),
          arena: { ...arena },
          live: { x: live.x, y: live.y, w: live.w, h: live.h },
          player: {
            x: P.x, y: P.y, dx: P.dx, dy: P.dy, r: P.r, speed: P.speed,
            traveled: P.traveled, lastTurnAt: P.lastTurnAt, queueLen: P.queue.length,
          },
          cell: run.cell ? { x: run.cell.x, y: run.cell.y } : null,
          gate: run.gate ? { x: run.gate.x, y: run.gate.y, r: gateRadius() } : null,
          drones: run.drones.map((d) => ({ x: d.x, y: d.y, dx: d.dx, dy: d.dy, state: d.state, r: droneRadius() })),
          trail,
          best,
          reason: run.deathReason,
          final: run.final,
          size: { w: W, h: H },
        };
      },
      turn(nx, ny) { queueTurn(nx, ny); },
      pulse() { Sound.init(); triggerPulse(); },
      start() { startRun(); },
      pause() { pauseGame(); },
      resume() { resumeGame(); },
      title() { goTitle(); },
    };

    lastFrame = performance.now();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
