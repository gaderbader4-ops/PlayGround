/* ------------------------------------------------------------------
   Afterglow · Tidelight Reach — canvas setup, sky, clouds & particles
------------------------------------------------------------------- */
'use strict';

const canvas = document.getElementById('world');
const ctx = canvas.getContext('2d', { alpha: false });

let stars = [];
let cloudBack = null;
let cloudFront = null;

function resizeCanvas() {
  const W = Math.max(280, window.innerWidth || 1280);
  const H = Math.max(360, window.innerHeight || 720);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const old = { ...layout };
  Object.assign(layout, computeLayout(W, H, dpr));
  layout.homeShowcase = buildHomeShowcase(W, H);
  layout.reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  G.reducedMotion = layout.reducedMotion;

  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  buildStars();
  buildClouds();
  buildAmbient();
  return old;
}

/* ---------------------------- stars ---------------------------- */
function buildStars() {
  const { W, H } = layout;
  const rnd = mulberry32(20261226);
  const count = W < 700 ? 80 : 150;
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: rnd() * W,
      y: rnd() * H * 0.82,
      r: 0.35 + rnd() * 1.25,
      a: 0.25 + rnd() * 0.65,
      tw: 0.4 + rnd() * 2.2,
      phase: rnd() * TAU,
      big: rnd() > 0.94,
    });
  }
}

function drawStars(t) {
  const { W, H } = layout;
  ctx.save();
  for (const s of stars) {
    const twinkle = G.reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(t * s.tw + s.phase);
    const a = s.a * twinkle;
    ctx.fillStyle = `rgba(228,240,255,${a})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, TAU);
    ctx.fill();
    if (s.big) {
      ctx.strokeStyle = `rgba(228,240,255,${a * 0.45})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(s.x - s.r * 4, s.y);
      ctx.lineTo(s.x + s.r * 4, s.y);
      ctx.moveTo(s.x, s.y - s.r * 4);
      ctx.lineTo(s.x, s.y + s.r * 4);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/* ---------------------------- aurora ---------------------------- */
function drawAurora(t, pal) {
  const { W, H } = layout;
  const motion = G.reducedMotion ? 0 : 1;
  const boost = G.screen === 'home' ? 1.12 : 1;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const colors = [pal.aurora1, pal.aurora2, pal.aurora3];
  const ribbons = W < 700 ? 2 : 3;
  for (let i = 0; i < ribbons; i++) {
    const baseY = H * (0.15 + i * 0.085);
    const amp = H * (0.042 + i * 0.012);
    const speed = 0.1 + i * 0.035;
    ctx.beginPath();
    const steps = 26;
    for (let s = 0; s <= steps; s++) {
      const x = -40 + ((W + 80) * s) / steps;
      const y =
        baseY +
        Math.sin(s * 0.55 + t * speed * motion + i * 1.7) * amp +
        Math.sin(s * 0.23 - t * speed * 0.7 * motion + i * 0.9) * amp * 0.55;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, rgba(colors[i], 0));
    grad.addColorStop(0.22, rgba(colors[i], 0.1 * boost));
    grad.addColorStop(0.52, rgba(colors[(i + 1) % 3], 0.15 * boost));
    grad.addColorStop(0.8, rgba(colors[i], 0.08 * boost));
    grad.addColorStop(1, rgba(colors[i], 0));
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(46, Math.min(120, H * 0.085));
    ctx.globalAlpha = 0.42;
    ctx.stroke();
    ctx.lineWidth = Math.max(22, Math.min(58, H * 0.04));
    ctx.globalAlpha = 0.7;
    ctx.stroke();
    ctx.lineWidth = Math.max(5, Math.min(12, H * 0.009));
    ctx.globalAlpha = 0.85;
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------------------- moon ---------------------------- */
function drawMoon(pal) {
  const { W, H } = layout;
  const x = W * 0.83;
  const y = H * 0.15;
  const r = clamp(W * 0.028, 20, 42);
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 4.6);
  halo.addColorStop(0, 'rgba(210,230,255,0.2)');
  halo.addColorStop(0.35, 'rgba(160,200,255,0.08)');
  halo.addColorStop(1, 'rgba(120,160,255,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 4.6, 0, TAU);
  ctx.fill();

  const body = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  body.addColorStop(0, '#fffdf2');
  body.addColorStop(0.55, '#f1e8cf');
  body.addColorStop(1, '#b9c9df');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();

  // Carve a crescent with a sky-coloured disc.
  ctx.fillStyle = rgba(pal.skyTop, 0.95);
  ctx.beginPath();
  ctx.arc(x - r * 0.4, y - r * 0.12, r * 0.94, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* ---------------------------- floating islands ---------------------------- */
function drawIsland(x, y, s, seed, pal, alpha, t) {
  const rnd = mulberry32(seed * 9173 + 11);
  const bob = G.reducedMotion ? 0 : Math.sin(t * 0.24 + seed) * s * 0.06;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y + bob);
  ctx.scale(s, s);

  // soft under-glow
  const glow = ctx.createRadialGradient(0, 0.35, 0.1, 0, 0.35, 1.9);
  glow.addColorStop(0, rgba(pal.glow, 0.12));
  glow.addColorStop(1, rgba(pal.glow, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0.35, 1.9, 0, TAU);
  ctx.fill();

  // rock body
  const rock = ctx.createLinearGradient(0, 0, 0, 1.2);
  rock.addColorStop(0, 'rgba(28,52,84,0.96)');
  rock.addColorStop(0.5, 'rgba(13,26,48,0.97)');
  rock.addColorStop(1, 'rgba(4,9,20,0.98)');
  ctx.fillStyle = rock;
  ctx.beginPath();
  ctx.moveTo(-1.15, 0);
  ctx.lineTo(1.15, 0);
  ctx.lineTo(0.95, 0.22);
  ctx.lineTo(0.72, 0.38);
  ctx.lineTo(0.5, 0.72);
  ctx.lineTo(0.28, 0.58);
  ctx.lineTo(0.08, 1.15);
  ctx.lineTo(-0.12, 0.72);
  ctx.lineTo(-0.38, 0.86);
  ctx.lineTo(-0.58, 0.46);
  ctx.lineTo(-0.86, 0.38);
  ctx.lineTo(-1.02, 0.18);
  ctx.closePath();
  ctx.fill();

  // top surface
  ctx.fillStyle = 'rgba(42,76,112,0.92)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 1.15, 0.16, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = rgba(pal.accent, 0.28);
  ctx.lineWidth = 0.035;
  ctx.beginPath();
  ctx.ellipse(0, -0.01, 1.05, 0.12, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  // tiny spires
  const spires = 3;
  let tallest = null;
  for (let i = 0; i < spires; i++) {
    const sx = (rnd() - 0.5) * 1.55;
    const sh = 0.24 + rnd() * 0.62;
    const sw = 0.1 + rnd() * 0.12;
    ctx.fillStyle = 'rgba(9,20,38,0.96)';
    ctx.fillRect(sx - sw / 2, -sh, sw, sh + 0.02);
    ctx.beginPath();
    ctx.moveTo(sx - sw * 0.7, -sh);
    ctx.lineTo(sx, -sh - sw * 0.9);
    ctx.lineTo(sx + sw * 0.7, -sh);
    ctx.closePath();
    ctx.fill();
    if (!tallest || sh > tallest.sh) tallest = { sx, sh };
    const windows = 2 + Math.floor(rnd() * 3);
    for (let w = 0; w < windows; w++) {
      const wx = sx + (rnd() - 0.5) * sw * 0.55;
      const wy = -sh + 0.08 + rnd() * (sh - 0.1);
      ctx.fillStyle = rgba(pal.window, 0.9);
      ctx.beginPath();
      ctx.arc(wx, wy, 0.028, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba(pal.window, 0.14);
      ctx.beginPath();
      ctx.arc(wx, wy, 0.09, 0, TAU);
      ctx.fill();
    }
  }
  if (tallest) {
    ctx.fillStyle = rgba(pal.accent2, 0.95);
    ctx.beginPath();
    ctx.arc(tallest.sx, -tallest.sh - 0.12, 0.045, 0, TAU);
    ctx.fill();
    ctx.fillStyle = rgba(pal.accent2, 0.16);
    ctx.beginPath();
    ctx.arc(tallest.sx, -tallest.sh - 0.12, 0.18, 0, TAU);
    ctx.fill();
  }

  // hanging vines
  for (let i = 0; i < 3; i++) {
    const vx = (rnd() - 0.5) * 1.1;
    const len = 0.35 + rnd() * 0.55;
    ctx.strokeStyle = 'rgba(34,82,88,0.8)';
    ctx.lineWidth = 0.035;
    ctx.beginPath();
    ctx.moveTo(vx, 0.25 + rnd() * 0.25);
    ctx.quadraticCurveTo(vx + 0.08, 0.25 + len * 0.6, vx - 0.03, 0.25 + len);
    ctx.stroke();
    ctx.fillStyle = rgba(pal.window, 0.75);
    ctx.beginPath();
    ctx.arc(vx - 0.03, 0.25 + len, 0.035, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawIslands(t, pal) {
  const { W, H } = layout;
  const base = clamp(Math.min(W, H) * 0.075, 26, 72);
  for (const isl of ISLANDS) {
    if (W < 700 && isl.s < 0.55) continue;
    drawIsland(isl.x * W, isl.y * H, base * isl.s, isl.seed, pal, isl.alpha, t);
  }
}

/* ---------------------------- clouds ---------------------------- */
function makeCloudStrip(seed, cssW, cssH, dpr, warmChance) {
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.round(cssW * dpr));
  c.height = Math.max(2, Math.round(cssH * dpr));
  const x = c.getContext('2d');
  x.scale(dpr, dpr);
  const rnd = mulberry32(seed);
  const unit = Math.max(cssW * 0.5, 520);
  const count = Math.round(26 * (cssW / 1400) + 20);

  const blob = (bx, by, r, warm, alpha) => {
    for (const shift of [-cssW, 0, cssW]) {
      const g = x.createRadialGradient(bx + shift, by, 0, bx + shift, by, r);
      if (warm) {
        g.addColorStop(0, `rgba(255,214,190,${0.2 * alpha})`);
        g.addColorStop(0.45, `rgba(220,170,190,${0.1 * alpha})`);
        g.addColorStop(1, 'rgba(180,140,190,0)');
      } else {
        g.addColorStop(0, `rgba(150,190,235,${0.22 * alpha})`);
        g.addColorStop(0.45, `rgba(100,145,205,${0.1 * alpha})`);
        g.addColorStop(1, 'rgba(60,100,160,0)');
      }
      x.fillStyle = g;
      x.beginPath();
      x.arc(bx + shift, by, r, 0, TAU);
      x.fill();
    }
  };

  for (let i = 0; i < count; i++) {
    const bx = rnd() * cssW;
    const by = cssH * (0.5 + rnd() * 0.3);
    const r = (0.075 + rnd() * 0.11) * unit;
    blob(bx, by, r, rnd() < warmChance, 1);
  }
  for (let i = 0; i < count * 0.55; i++) {
    const bx = rnd() * cssW;
    const by = cssH * (0.44 + rnd() * 0.14);
    const r = (0.04 + rnd() * 0.06) * unit;
    for (const shift of [-cssW, 0, cssW]) {
      const g = x.createRadialGradient(bx + shift, by, 0, bx + shift, by, r);
      g.addColorStop(0, 'rgba(220,235,255,0.15)');
      g.addColorStop(1, 'rgba(180,210,255,0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(bx + shift, by, r, 0, TAU);
      x.fill();
    }
  }
  return { canvas: c, cssW, cssH };
}

function buildClouds() {
  const { W, H, dpr } = layout;
  cloudBack = makeCloudStrip(101, Math.ceil(W * 2), Math.ceil(H * 0.3), dpr, 0.2);
  cloudFront = makeCloudStrip(202, Math.ceil(W * 2), Math.ceil(H * 0.22), dpr, 0.35);
}

function drawCloudLayer(strip, t, centerYFrac, speed, dir) {
  if (!strip) return;
  const { W, H } = layout;
  const motion = G.reducedMotion ? 0 : 1;
  const span = W;
  const shift = ((t * speed * motion) % span + span) % span;
  const x = dir > 0 ? -shift : -span + shift;
  const y = H * centerYFrac - strip.cssH / 2;
  ctx.drawImage(strip.canvas, x, y, strip.cssW, strip.cssH);
  ctx.drawImage(strip.canvas, x + strip.cssW, y, strip.cssW, strip.cssH);
}

function drawCloudBack(t) {
  drawCloudLayer(cloudBack, t, 0.68, 7, 1);
}

function drawCloudFront(t) {
  drawCloudLayer(cloudFront, t, 0.985, 12, -1);
}

function drawCloudSea(t, pal) {
  const { W, H } = layout;
  const topY = H * 0.8;
  const motion = G.reducedMotion ? 0 : 1;
  const grad = ctx.createLinearGradient(0, topY, 0, H);
  grad.addColorStop(0, rgba(pal.glow, 0));
  grad.addColorStop(0.32, rgba(pal.glow, 0.1));
  grad.addColorStop(1, rgba(pal.accent2, 0.22));
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, topY);
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const x = (W * i) / steps;
    const y = topY + Math.sin(x * 0.008 + t * 0.5 * motion) * 8 + Math.sin(x * 0.017 - t * 0.3 * motion) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.lineWidth = 1;
  for (let k = 0; k < 4; k++) {
    ctx.strokeStyle = rgba(k % 2 ? pal.accent2 : pal.accent, 0.11 - k * 0.018);
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = (W * i) / steps;
      const y = topY + 20 + k * 19 + Math.sin(x * 0.011 + t * 0.45 * motion + k * 1.3) * (5 + k);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

/* ---------------------------- ambient motes ---------------------------- */
function buildAmbient() {
  const { W, H } = layout;
  const rnd = mulberry32(777);
  const count = W < 700 ? 26 : 44;
  G.ambient = [];
  for (let i = 0; i < count; i++) {
    G.ambient.push({
      x: rnd() * W,
      y: rnd() * H,
      r: 0.7 + rnd() * 2.1,
      vy: 4 + rnd() * 10,
      phase: rnd() * TAU,
      drift: 6 + rnd() * 14,
      ci: Math.floor(rnd() * 3),
      a: 0.22 + rnd() * 0.4,
    });
  }
}

function updateAmbient(dt) {
  const { W, H } = layout;
  const motion = G.reducedMotion ? 0.25 : 1;
  for (const p of G.ambient) {
    p.y -= p.vy * dt * motion;
    p.x += Math.sin(G.time * 0.3 + p.phase) * p.drift * dt * motion;
    if (p.y < -12) {
      p.y = H + 12;
      p.x = Math.random() * W;
    }
    if (p.x < -12) p.x = W + 12;
    if (p.x > W + 12) p.x = -12;
  }
}

function drawAmbientMotes(t, foreground = false) {
  const pal = G.palette;
  const colors = [pal.accent, pal.accent2, pal.window];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < G.ambient.length; i++) {
    const p = G.ambient[i];
    if (foreground !== (i % 4 === 0)) continue;
    const tw = 0.65 + 0.35 * Math.sin(t * 1.3 + p.phase);
    const a = p.a * tw * (foreground ? 0.8 : 1);
    const r = p.r * (foreground ? 1.5 : 1);
    ctx.fillStyle = rgba(colors[p.ci], a);
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, TAU);
    ctx.fill();
    ctx.fillStyle = rgba(colors[p.ci], a * 0.16);
    ctx.beginPath();
    ctx.arc(p.x, p.y, r * 4, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ---------------------------- particles ---------------------------- */
function addParticle(p) {
  if (G.particles.length > 260) G.particles.splice(0, G.particles.length - 240);
  G.particles.push(p);
}

function updateParticles(dt) {
  const arr = G.particles;
  for (let i = arr.length - 1; i >= 0; i--) {
    const p = arr[i];
    p.life -= dt;
    if (p.life <= 0) {
      arr.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.gravity) p.vy += p.gravity * dt;
    if (p.drag) {
      const d = Math.exp(-p.drag * dt);
      p.vx *= d;
      p.vy *= d;
    }
    if (p.rotV) p.rot += p.rotV * dt;
  }
  if (G.falling) {
    const f = G.falling;
    f.age += dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.vy += 980 * dt;
    f.rot += f.rotV * dt;
    if (f.age > 1.25) G.falling = null;
  }
}

function drawParticles() {
  const arr = G.particles;
  if (!arr.length) return;
  ctx.save();
  for (const p of arr) {
    const k = clamp(p.life / p.maxLife, 0, 1);
    if (p.type === 'spark') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = rgba(p.color, k);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.5 + k * 0.5), 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba(p.color, k * 0.16);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3.2, 0, TAU);
      ctx.fill();
    } else if (p.type === 'ring') {
      ctx.globalCompositeOperation = 'lighter';
      const prog = 1 - k;
      ctx.strokeStyle = rgba(p.color, k * 0.85);
      ctx.lineWidth = Math.max(0.5, p.lineWidth * k);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius + prog * p.grow, 0, TAU);
      ctx.stroke();
    } else if (p.type === 'shard') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.strokeStyle = rgba(p.color, k);
      ctx.lineWidth = p.size;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-p.size * 2.2, 0);
      ctx.lineTo(p.size * 2.2, 0);
      ctx.stroke();
      ctx.restore();
    } else if (p.type === 'confetti') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = rgba(p.color, Math.min(1, k * 1.6));
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, TAU);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
      }
      ctx.restore();
    } else if (p.type === 'text') {
      ctx.globalCompositeOperation = 'source-over';
      const a = clamp(p.life / (p.maxLife * 0.45), 0, 1);
      ctx.globalAlpha = a;
      ctx.font = `800 ${p.size}px Manrope, "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(3,8,20,0.6)';
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
}

function spawnPlaceParticles(x, y, pal, perfect, combo) {
  addParticle({ type: 'ring', x, y, vx: 0, vy: 0, life: 0.5, maxLife: 0.5, radius: 16, grow: 76, color: pal.accent, lineWidth: 2.2 });
  if (perfect) {
    addParticle({ type: 'ring', x, y, vx: 0, vy: 0, life: 0.68, maxLife: 0.68, radius: 8, grow: 104, color: pal.window, lineWidth: 1.8 });
  }
  const count = perfect ? 18 + Math.min(combo, 6) * 2 : 9;
  const colors = [pal.accent, pal.trim, pal.window, '#ffffff'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * TAU;
    const sp = 55 + Math.random() * (perfect ? 210 : 130);
    addParticle({
      type: 'spark',
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 8,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - (perfect ? 40 : 10),
      gravity: 150,
      drag: 1.4,
      life: 0.45 + Math.random() * 0.55,
      maxLife: 1,
      size: 1.4 + Math.random() * 2.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  if (perfect && combo >= 5) {
    for (let i = 0; i < 8; i++) {
      addParticle({
        type: 'spark',
        x,
        y,
        vx: (Math.random() - 0.5) * 260,
        vy: -90 - Math.random() * 180,
        gravity: 220,
        drag: 1.1,
        life: 0.7 + Math.random() * 0.5,
        maxLife: 1.2,
        size: 2 + Math.random() * 2.4,
        color: '#ffe6a8',
      });
    }
  }
}

function spawnMissParticles(x, y, pal) {
  addParticle({ type: 'ring', x, y, vx: 0, vy: 0, life: 0.45, maxLife: 0.45, radius: 12, grow: 60, color: '#ff8f7a', lineWidth: 2 });
  for (let i = 0; i < 14; i++) {
    const ang = Math.random() * TAU;
    const sp = 40 + Math.random() * 150;
    addParticle({
      type: 'spark',
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp + 20,
      gravity: 260,
      drag: 1.2,
      life: 0.4 + Math.random() * 0.5,
      maxLife: 0.9,
      size: 1.4 + Math.random() * 2,
      color: Math.random() < 0.5 ? '#ff8f7a' : '#ffd0b8',
    });
  }
}

function spawnShards(x, y, count) {
  const colors = ['#ff8f7a', '#ffd27a', '#7ff5e0', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * TAU;
    const sp = 110 + Math.random() * 240;
    addParticle({
      type: 'shard',
      x,
      y,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 30,
      gravity: 320,
      drag: 1.1,
      rot: Math.random() * TAU,
      rotV: (Math.random() - 0.5) * 14,
      life: 0.45 + Math.random() * 0.5,
      maxLife: 0.95,
      size: 1.2 + Math.random() * 1.8,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

function spawnWinBurst(x, y) {
  const colors = ['#ffd27a', '#fff4cf', '#7ff5e0', '#ff8f7a', '#b79bff', '#ffffff'];
  addParticle({ type: 'ring', x, y, vx: 0, vy: 0, life: 0.9, maxLife: 0.9, radius: 20, grow: 240, color: '#ffd27a', lineWidth: 3 });
  addParticle({ type: 'ring', x, y, vx: 0, vy: 0, life: 1.2, maxLife: 1.2, radius: 10, grow: 340, color: '#7ff5e0', lineWidth: 2 });
  for (let i = 0; i < 90; i++) {
    const ang = Math.random() * TAU;
    const sp = 70 + Math.random() * 380;
    const conf = Math.random() < 0.55;
    addParticle({
      type: conf ? 'confetti' : 'spark',
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 16,
      vx: Math.cos(ang) * sp,
      vy: Math.sin(ang) * sp - 120,
      gravity: conf ? 190 : 120,
      drag: 0.9,
      rot: Math.random() * TAU,
      rotV: (Math.random() - 0.5) * 12,
      life: 1.2 + Math.random() * 1.8,
      maxLife: 3,
      size: conf ? 2.2 + Math.random() * 2.8 : 1.6 + Math.random() * 2.6,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() < 0.5 ? 'circle' : 'rect',
    });
  }
}

function spawnWinSpark(x, y) {
  const colors = ['#ffd27a', '#fff4cf', '#7ff5e0', '#ff8f7a', '#ffffff'];
  const conf = Math.random() < 0.5;
  addParticle({
    type: conf ? 'confetti' : 'spark',
    x: x + (Math.random() - 0.5) * 60,
    y: y + (Math.random() - 0.5) * 20,
    vx: (Math.random() - 0.5) * 220,
    vy: -90 - Math.random() * 260,
    gravity: conf ? 150 : 70,
    drag: 0.7,
    rot: Math.random() * TAU,
    rotV: (Math.random() - 0.5) * 10,
    life: 1.2 + Math.random() * 1.6,
    maxLife: 2.8,
    size: conf ? 2 + Math.random() * 2.6 : 1.4 + Math.random() * 2.2,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: Math.random() < 0.5 ? 'circle' : 'rect',
  });
}

function addFloatingText(x, y, text, color, life = 1.1, size = 13) {
  addParticle({ type: 'text', x, y, vx: 0, vy: -34, life, maxLife: life, text, color, size });
}

/* ---------------------------- background ---------------------------- */
function drawBackground(t) {
  const { W, H } = layout;
  const pal = G.palette;

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, pal.skyTop);
  sky.addColorStop(0.44, pal.skyMid);
  sky.addColorStop(0.78, pal.skyLow);
  sky.addColorStop(1, pal.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const hg = ctx.createRadialGradient(W * 0.5, H * 0.82, 0, W * 0.5, H * 0.82, W * 0.68);
  hg.addColorStop(0, rgba(pal.glow, 0.18));
  hg.addColorStop(0.5, rgba(pal.accent2, 0.06));
  hg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, W, H);

  drawAurora(t, pal);
  drawStars(t);
  drawMoon(pal);
  drawIslands(t, pal);
  drawCloudBack(t);
  drawCloudSea(t, pal);
  drawAmbientMotes(t, false);
}
