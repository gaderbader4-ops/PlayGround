/* ------------------------------------------------------------------
   Afterglow · Tidelight Reach — tower, blocks, tether, Mote & beacon
------------------------------------------------------------------- */
'use strict';

function drawBlockShape(x, y, w, h, sector, opts = {}) {
  const pal = SECTOR_PALETTES[sector] || SECTOR_PALETTES[0];
  const r = Math.min(8, h * 0.34, w * 0.18);
  const level = opts.level ?? 0;

  if (opts.glow) {
    const rad = Math.max(w * 0.62, 40);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, rgba(pal.glow, 0.22));
    g.addColorStop(1, rgba(pal.glow, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, h * 2.2, 0, 0, TAU);
    ctx.fill();
  }

  const body = ctx.createLinearGradient(x - w / 2, y - h / 2, x + w / 2, y + h / 2);
  body.addColorStop(0, pal.blockTop);
  body.addColorStop(0.42, pal.blockMid);
  body.addColorStop(1, pal.blockBottom);
  ctx.fillStyle = body;
  roundRectPath(ctx, x - w / 2, y - h / 2, w, h, r);
  ctx.fill();

  const sheen = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.35, 'rgba(255,255,255,0.02)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = sheen;
  roundRectPath(ctx, x - w / 2, y - h / 2, w, h, r);
  ctx.fill();

  ctx.strokeStyle = rgba(pal.trim, 0.6);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - w / 2 + r, y - h / 2 + 1.2);
  ctx.lineTo(x + w / 2 - r, y - h / 2 + 1.2);
  ctx.stroke();

  const count = Math.max(2, Math.floor(w / 26));
  const winW = Math.min(4.6, Math.max(2.2, (w / count) * 0.18));
  const winH = Math.max(3, h * 0.26);
  for (let j = 0; j < count; j++) {
    const wx = x - w / 2 + (j + 0.5) * (w / count);
    const lit = opts.perfect ? true : seeded(level * 37 + j * 11 + 5) > 0.34;
    if (!lit) continue;
    const wy = y - h * 0.06;
    ctx.fillStyle = rgba(pal.window, opts.perfect ? 0.95 : 0.78);
    roundRectPath(ctx, wx - winW / 2, wy - winH / 2, winW, winH, winW * 0.4);
    ctx.fill();
    ctx.fillStyle = rgba(pal.window, 0.1);
    ctx.beginPath();
    ctx.arc(wx, wy, winW * 2.4, 0, TAU);
    ctx.fill();
  }

  if (opts.perfect) {
    ctx.strokeStyle = rgba(pal.trim, 0.9);
    ctx.lineWidth = 1.3;
    roundRectPath(ctx, x - w / 2 + 1, y - h / 2 + 1, w - 2, h - 2, Math.max(1, r - 1));
    ctx.stroke();
    ctx.fillStyle = '#fff8dc';
    ctx.beginPath();
    ctx.moveTo(x, y - h / 2 - 2.5);
    ctx.lineTo(x + 3.2, y - h / 2 + 1.5);
    ctx.lineTo(x, y - h / 2 + 5.5);
    ctx.lineTo(x - 3.2, y - h / 2 + 1.5);
    ctx.closePath();
    ctx.fill();
  }

  if (opts.trimSide) {
    const ex = opts.trimSide < 0 ? x - w / 2 : x + w / 2;
    ctx.strokeStyle = rgba(pal.trim, 0.8);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let k = 0; k <= 4; k++) {
      const yy = y - h / 2 + (h * k) / 4;
      const xx = ex + (k % 2 === 0 ? 0 : opts.trimSide * 3);
      if (k === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }

  if (opts.lantern && w > 60) {
    const lx = x + (seeded(level * 7 + 3) - 0.5) * w * 0.55;
    const ly = y + h / 2;
    ctx.strokeStyle = 'rgba(8,18,34,0.8)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly + 7);
    ctx.stroke();
    ctx.fillStyle = rgba(pal.window, 0.95);
    ctx.beginPath();
    ctx.arc(lx, ly + 9, 2.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = rgba(pal.window, 0.16);
    ctx.beginPath();
    ctx.arc(lx, ly + 9, 7, 0, TAU);
    ctx.fill();
  }

  if (opts.sprout && w > 74) {
    const sx = x + (seeded(level * 13 + 9) - 0.5) * w * 0.5;
    const sy = y - h / 2;
    ctx.strokeStyle = rgba(pal.accent, 0.8);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 1.5, sy - 6);
    ctx.stroke();
    ctx.fillStyle = rgba(pal.accent, 0.95);
    ctx.beginPath();
    ctx.arc(sx + 1.5, sy - 7, 1.8, 0, TAU);
    ctx.fill();
  }

  if (opts.isMoving) {
    ctx.strokeStyle = rgba(pal.trim, 0.55 + 0.2 * Math.sin(G.time * 5));
    ctx.lineWidth = 1.3;
    roundRectPath(ctx, x - w / 2, y - h / 2, w, h, r);
    ctx.stroke();
  }
}

function drawBaseIslandAt(x, baseY, floorH, baseW, pal) {
  const topY = baseY - 0.14 * floorH;
  const glow = ctx.createRadialGradient(x, topY + 30, 0, x, topY + 30, baseW * 0.95);
  glow.addColorStop(0, rgba(pal.glow, 0.2));
  glow.addColorStop(1, rgba(pal.glow, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(x, topY + 30, baseW * 0.95, baseW * 0.55, 0, 0, TAU);
  ctx.fill();

  const rockTop = baseY + 0.42 * floorH;
  const rock = ctx.createLinearGradient(0, rockTop, 0, rockTop + 110);
  rock.addColorStop(0, '#1a3354');
  rock.addColorStop(0.5, '#0c1a32');
  rock.addColorStop(1, '#040914');
  ctx.fillStyle = rock;
  ctx.beginPath();
  ctx.moveTo(x - baseW * 0.56, rockTop);
  ctx.lineTo(x + baseW * 0.56, rockTop);
  ctx.lineTo(x + baseW * 0.44, rockTop + 30);
  ctx.lineTo(x + baseW * 0.24, rockTop + 58);
  ctx.lineTo(x + baseW * 0.08, rockTop + 96);
  ctx.lineTo(x - baseW * 0.1, rockTop + 68);
  ctx.lineTo(x - baseW * 0.3, rockTop + 78);
  ctx.lineTo(x - baseW * 0.46, rockTop + 42);
  ctx.lineTo(x - baseW * 0.56, rockTop + 20);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = rgba(pal.accent, 0.22);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x - baseW * 0.56, rockTop);
  ctx.lineTo(x - baseW * 0.46, rockTop + 42);
  ctx.lineTo(x - baseW * 0.3, rockTop + 78);
  ctx.stroke();

  for (let i = 0; i < 3; i++) {
    const vx = x + (i - 1) * baseW * 0.22 + (seeded(i * 7 + 3) - 0.5) * baseW * 0.1;
    const len = 26 + seeded(i * 11 + 5) * 34;
    ctx.strokeStyle = 'rgba(40,92,98,0.8)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(vx, rockTop + 8);
    ctx.quadraticCurveTo(vx + 6, rockTop + 8 + len * 0.6, vx - 3, rockTop + 8 + len);
    ctx.stroke();
    ctx.fillStyle = rgba(pal.window, 0.85);
    ctx.beginPath();
    ctx.arc(vx - 3, rockTop + 8 + len, 2.2, 0, TAU);
    ctx.fill();
  }

  drawBlockShape(x, baseY + 0.14 * floorH, baseW * 0.83, floorH * 0.56, 0, {
    level: -1,
    perfect: false,
    trimSide: 0,
    glow: false,
  });

  ctx.strokeStyle = rgba(pal.accent, 0.35);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(x, topY, baseW * 0.3, 4, 0, 0, TAU);
  ctx.stroke();
}

function getMotePos() {
  const tx = topWorldX();
  const ty = topSurfaceY();
  const side = G.top.w / 2 + (layout.W < 700 ? 30 : 38);
  const x = clamp(tx + side, 28, layout.W - 28);
  const y = clamp(ty - layout.floorH * 0.9, 92, layout.H - 120);
  return { x, y, scale: layout.W < 700 ? 0.82 : 1 };
}

function drawMote(x, y, scale, mood, t, pal) {
  const bob = G.reducedMotion ? 0 : Math.sin(t * 2.2) * 2;
  const tilt = mood === 'sad' ? 0.18 : mood === 'happy' ? Math.sin(t * 10) * 0.06 : Math.sin(t * 1.4) * 0.04;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(scale, scale);
  ctx.rotate(tilt);

  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 38);
  glow.addColorStop(0, rgba(pal.accent, 0.2));
  glow.addColorStop(1, rgba(pal.accent, 0));
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, TAU);
  ctx.fill();

  // scarf
  const wave = Math.sin(t * 4) * 3;
  ctx.fillStyle = '#ff8f7a';
  ctx.beginPath();
  ctx.moveTo(-10, 4);
  ctx.quadraticCurveTo(-22, 4 + wave, -32, 12 + wave);
  ctx.quadraticCurveTo(-24, 13 + wave, -20, 17 + wave);
  ctx.quadraticCurveTo(-14, 10, -8, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffb39e';
  ctx.beginPath();
  ctx.moveTo(-10, 6);
  ctx.quadraticCurveTo(-20, 10 + wave, -27, 19 + wave);
  ctx.quadraticCurveTo(-18, 16 + wave, -8, 11);
  ctx.closePath();
  ctx.fill();

  // fins
  ctx.fillStyle = pal.accent;
  ctx.beginPath();
  ctx.moveTo(-8, -10);
  ctx.lineTo(-19, -21);
  ctx.lineTo(-4, -15);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = rgba(pal.accent, 0.7);
  ctx.beginPath();
  ctx.moveTo(-12, 8);
  ctx.lineTo(-23, 14);
  ctx.lineTo(-10, 14);
  ctx.closePath();
  ctx.fill();

  // body
  const body = ctx.createRadialGradient(-5, -6, 2, 0, 0, 17);
  body.addColorStop(0, '#fffaf0');
  body.addColorStop(0.62, '#d7e7ef');
  body.addColorStop(1, '#8fb6c9');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#0b1a2e';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // visor
  ctx.fillStyle = '#0b1a2e';
  roundRectPath(ctx, -1, -8, 17, 15, 7.5);
  ctx.fill();

  const eyeColor = mood === 'overload' ? '#ff8f7a' : mood === 'sad' ? '#7a8fa6' : mood === 'win' ? '#ffd27a' : pal.accent;
  if (mood === 'happy' || mood === 'win') {
    ctx.strokeStyle = eyeColor;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(8, 1.5, 4, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  } else {
    ctx.fillStyle = eyeColor;
    ctx.beginPath();
    ctx.arc(8, 0, mood === 'sad' ? 3.2 : 4.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.arc(9.3, -1.2, 1.3, 0, TAU);
    ctx.fill();
  }
  if (mood === 'sad') {
    ctx.fillStyle = 'rgba(150,210,255,0.85)';
    ctx.beginPath();
    ctx.arc(11, 6, 1.5, 0, TAU);
    ctx.fill();
  }
  if (mood === 'focus' || mood === 'overload') {
    ctx.strokeStyle = rgba(eyeColor, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(8, 0, 6.2, 0, TAU);
    ctx.stroke();
  }

  // antenna
  ctx.strokeStyle = '#0b1a2e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-4, -14);
  ctx.lineTo(-8, -23);
  ctx.stroke();
  ctx.fillStyle = pal.accent;
  ctx.beginPath();
  ctx.arc(-8, -24, 2.6, 0, TAU);
  ctx.fill();

  // lantern
  ctx.strokeStyle = 'rgba(8,18,34,0.8)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.lineTo(0, 22);
  ctx.stroke();
  ctx.fillStyle = pal.window;
  ctx.beginPath();
  ctx.arc(0, 25, 4, 0, TAU);
  ctx.fill();
  ctx.fillStyle = rgba(pal.window, 0.2);
  ctx.beginPath();
  ctx.arc(0, 25, 10, 0, TAU);
  ctx.fill();

  // thruster
  ctx.fillStyle = rgba(pal.accent, 0.45 + 0.2 * Math.sin(t * 18));
  ctx.beginPath();
  ctx.ellipse(0, 18, 5, 2, 0, 0, TAU);
  ctx.fill();

  if (mood === 'happy' || mood === 'win') {
    const spark = 0.6 + 0.4 * Math.sin(t * 9);
    ctx.fillStyle = rgba(pal.window, spark);
    for (const [sx, sy, sr] of [
      [-22, -18, 2.2],
      [19, -17, 1.8],
      [23, 9, 1.6],
    ]) {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawMooringRing(t, tx, ty, active, charge) {
  const pal = G.palette;
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  ctx.save();
  ctx.strokeStyle = rgba(pal.accent, 0.32 + 0.18 * pulse);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(tx, ty, Math.min(G.top.w / 2, 48), 5.5, 0, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = rgba(pal.accent, 0.55);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(tx, ty, 16 + pulse * 2, 2.6, 0, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = rgba(pal.trim, 0.9);
  ctx.beginPath();
  ctx.moveTo(tx, ty - 5);
  ctx.lineTo(tx + 3.2, ty - 1);
  ctx.lineTo(tx, ty + 3);
  ctx.lineTo(tx - 3.2, ty - 1);
  ctx.closePath();
  ctx.fill();
  if (active) {
    ctx.strokeStyle = rgba(pal.accent, 0.5 + 0.3 * charge);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(tx, ty, 24 + charge * 12, 7 + charge * 2, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTetherBeam(t, m, mote) {
  const pal = G.palette;
  const c = G.tether.charge;
  const danger = c >= TETHER_DANGER;
  const col1 = danger ? '#ffb36b' : pal.accent;
  const col2 = danger ? '#ff6b6b' : pal.window;
  const mx = mote.x - 6;
  const my = mote.y + 1;
  const ex = m.x;
  const ey = movingY();
  const jitter = danger ? (Math.random() - 0.5) * 5 : 0;
  const cxp = (mx + ex) / 2 + jitter;
  const cyp = Math.min(my, ey) - 34 - c * 18 + jitter;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  const grad = ctx.createLinearGradient(mx, my, ex, ey);
  grad.addColorStop(0, rgba(col1, 0.85));
  grad.addColorStop(1, rgba(col2, 0.95));
  ctx.strokeStyle = grad;
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.quadraticCurveTo(cxp, cyp, ex, ey);
  ctx.lineWidth = 9 + c * 7;
  ctx.globalAlpha = 0.12;
  ctx.stroke();
  ctx.lineWidth = 4 + c * 3;
  ctx.globalAlpha = 0.35;
  ctx.stroke();
  ctx.lineWidth = 1.6 + c * 1.2;
  ctx.globalAlpha = 0.95;
  ctx.stroke();

  for (let i = 0; i < 7; i++) {
    const u = (t * 1.4 + i / 7) % 1;
    const x = (1 - u) * (1 - u) * mx + 2 * (1 - u) * u * cxp + u * u * ex;
    const y = (1 - u) * (1 - u) * my + 2 * (1 - u) * u * cyp + u * u * ey;
    ctx.fillStyle = rgba(col2, 0.8 * (1 - u * 0.4));
    ctx.beginPath();
    ctx.arc(x, y, 1.4 + c * 1.4, 0, TAU);
    ctx.fill();
  }

  const tx = topWorldX();
  const ty = topSurfaceY();
  ctx.strokeStyle = rgba(col1, 0.55 + c * 0.35);
  ctx.lineWidth = 2 + c * 2.5;
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.restore();

  const rad = Math.max(22, layout.floorH * 0.72 * 1.15);
  ctx.save();
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.arc(ex, ey, rad, 0, TAU);
  ctx.stroke();
  ctx.strokeStyle = danger ? '#ff8f7a' : pal.accent;
  ctx.beginPath();
  ctx.arc(ex, ey, rad, -Math.PI / 2, -Math.PI / 2 + c * TAU);
  ctx.stroke();
  ctx.restore();
}

function drawMovingFloor(t) {
  const m = G.moving;
  if (!m) return;
  const y = movingY();
  const h = layout.floorH * 0.72;
  const sector = currentSectorIndex();
  const pal = SECTOR_PALETTES[sector];

  if (m.surge && m.surgeT > 0) {
    ctx.save();
    ctx.strokeStyle = rgba(pal.accent, 0.35);
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const ly = y - 7 + i * 7;
      const len = 20 + i * 8 + 8 * Math.sin(t * 8 + i);
      const start = m.x - m.dir * (m.w / 2 + 8);
      ctx.beginPath();
      ctx.moveTo(start, ly);
      ctx.lineTo(start - m.dir * len, ly);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawBlockShape(m.x, y, m.w, h, sector, {
    level: G.floor,
    perfect: false,
    trimSide: 0,
    glow: true,
    isMoving: true,
  });

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const side of [-1, 1]) {
    const tx = m.x + side * m.w * 0.3;
    const ty = y + h / 2 + 3;
    const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 9);
    g.addColorStop(0, rgba(pal.accent, 0.35));
    g.addColorStop(1, rgba(pal.accent, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(tx, ty, 9, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  if (G.tether.overloadFlash > 0) {
    ctx.save();
    ctx.strokeStyle = rgba('#ff8f7a', G.tether.overloadFlash);
    ctx.lineWidth = 2;
    roundRectPath(ctx, m.x - m.w / 2 - 2, y - h / 2 - 2, m.w + 4, h + 4, 9);
    ctx.stroke();
    ctx.restore();
  }
}

function drawFallingFloor() {
  if (!G.falling) return;
  const f = G.falling;
  const alpha = clamp(1 - f.age / 1.15, 0, 1);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(f.x, f.y);
  ctx.rotate(f.rot);
  drawBlockShape(0, 0, f.w, layout.floorH * 0.72, f.sector, {
    level: 0,
    perfect: false,
    trimSide: 0,
    glow: false,
  });
  ctx.restore();
}

function drawBeaconAt(x, y, floorH, scale, t) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beamH = Math.min(layout.H * 0.55, 420);
  const bw = (18 + pulse * 8) * scale;
  const grad = ctx.createLinearGradient(0, y, 0, y - beamH);
  grad.addColorStop(0, 'rgba(255,220,150,0.34)');
  grad.addColorStop(0.5, 'rgba(255,210,122,0.12)');
  grad.addColorStop(1, 'rgba(255,210,122,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x - bw * 0.5, y);
  ctx.lineTo(x + bw * 0.5, y);
  ctx.lineTo(x + bw * 2.4, y - beamH);
  ctx.lineTo(x - bw * 2.4, y - beamH);
  ctx.closePath();
  ctx.fill();

  const glow = ctx.createRadialGradient(x, y - 10 * scale, 0, x, y - 10 * scale, 90 * scale);
  glow.addColorStop(0, `rgba(255,236,180,${0.5 + pulse * 0.15})`);
  glow.addColorStop(0.4, 'rgba(255,210,122,0.18)');
  glow.addColorStop(1, 'rgba(255,210,122,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - 10 * scale, 90 * scale, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = 'rgba(255,230,170,0.35)';
  ctx.lineWidth = 1.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = t * 0.25 + (i * TAU) / 8;
    const r1 = 22 + pulse * 3;
    const r2 = 34 + pulse * 8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r1, -12 + Math.sin(a) * r1 * 0.55);
    ctx.lineTo(Math.cos(a) * r2, -12 + Math.sin(a) * r2 * 0.55);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd27a';
  roundRectPath(ctx, -15, -8, 30, 8, 3);
  ctx.fill();
  ctx.fillStyle = '#fff4cf';
  roundRectPath(ctx, -11, -18, 22, 11, 3);
  ctx.fill();
  ctx.fillStyle = '#ffd27a';
  ctx.beginPath();
  ctx.moveTo(-11, -18);
  ctx.lineTo(-15, -30);
  ctx.lineTo(-5, -22);
  ctx.lineTo(0, -34);
  ctx.lineTo(5, -22);
  ctx.lineTo(15, -30);
  ctx.lineTo(11, -18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(0, -12, 3.2 + pulse * 0.8, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawTowerBase() {
  const pal = G.palette;
  const { cx, baseY, floorH, initialWidth } = layout;
  const topY = baseY - TOTAL_FLOORS * floorH;
  const g = ctx.createLinearGradient(0, baseY, 0, topY);
  g.addColorStop(0, rgba(pal.glow, 0.16));
  g.addColorStop(0.5, rgba(pal.glow, 0.06));
  g.addColorStop(1, rgba(pal.glow, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - initialWidth * 0.9, baseY);
  ctx.lineTo(cx + initialWidth * 0.9, baseY);
  ctx.lineTo(cx + initialWidth * 0.55, topY);
  ctx.lineTo(cx - initialWidth * 0.55, topY);
  ctx.closePath();
  ctx.fill();
  drawBaseIslandAt(cx, baseY, floorH, initialWidth * 1.35, pal);
}

function drawBlocks() {
  const { cx, baseY, floorH } = layout;
  for (let i = 0; i < G.blocks.length; i++) {
    const b = G.blocks[i];
    const worldX = cx + b.x + blockSwayOffset(i, G.floor);
    const y = baseY - (i + 0.5) * floorH;
    const age = G.elapsed - b.bornAt;
    const bounce = age < 0.3 ? Math.sin(clamp(age / 0.3, 0, 1) * Math.PI) * 3 : 0;
    const isTop = i === G.blocks.length - 1;
    drawBlockShape(worldX, y - bounce, b.w, floorH * 0.72, b.sector, {
      level: b.level,
      perfect: b.perfect,
      trimSide: b.trimSide,
      isTop,
      glow: isTop || (b.perfect && age < 0.5),
      lantern: b.level % 3 === 1 && b.w > 64,
      sprout: b.level % 4 === 2 && b.w > 76,
    });
  }
}

function drawTowerTop(t) {
  const pal = G.palette;
  const tx = topWorldX();
  const ty = topSurfaceY();
  const h = layout.floorH * 0.72;
  const mote = getMotePos();

  if (G.phase === 'moving' && G.moving) {
    const my = movingY();
    ctx.save();
    ctx.strokeStyle = rgba(pal.accent, 0.28);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    ctx.moveTo(tx, ty - 6);
    ctx.lineTo(tx, my - h / 2 - 16);
    ctx.stroke();
    ctx.setLineDash([]);
    const tol = perfectTolerance();
    ctx.strokeStyle = rgba(pal.accent, 0.55);
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      const bx = tx + side * tol;
      ctx.beginPath();
      ctx.moveTo(bx, my - h / 2 - 8);
      ctx.lineTo(bx, my + h / 2 + 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx, my - h / 2 - 8);
      ctx.lineTo(bx - side * 4, my - h / 2 - 8);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bx, my + h / 2 + 8);
      ctx.lineTo(bx - side * 4, my + h / 2 + 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (G.tether.active && G.moving) drawTetherBeam(t, G.moving, mote);
  if (G.phase === 'moving' && G.moving) drawMovingFloor(t);
  if (G.falling) drawFallingFloor();
  drawMooringRing(t, tx, ty, G.tether.active, G.tether.charge);
  if (G.phase === 'won') drawBeaconAt(tx, ty, layout.floorH, 1, t);
  drawMote(mote.x, mote.y, mote.scale, G.moteMood, t, pal);
}

function drawShowcaseTower(t) {
  const hs = layout.homeShowcase;
  if (!hs) return;
  const pal = G.palette;
  const { x, baseY, floorH, blocks } = hs;
  const topY = baseY - blocks.length * floorH;
  const g = ctx.createLinearGradient(0, baseY, 0, topY - 40);
  g.addColorStop(0, rgba(pal.glow, 0.18));
  g.addColorStop(1, rgba(pal.glow, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - hs.width * 1.1, baseY);
  ctx.lineTo(x + hs.width * 1.1, baseY);
  ctx.lineTo(x + hs.width * 0.7, topY - 40);
  ctx.lineTo(x - hs.width * 0.7, topY - 40);
  ctx.closePath();
  ctx.fill();

  drawBaseIslandAt(x, baseY, floorH, hs.width * 1.35, pal);

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const wx = x + b.x + G.swayAmp * Math.pow((i + 1) / blocks.length, 1.25) * Math.sin(G.swayPhase);
    const y = baseY - (i + 0.5) * floorH;
    drawBlockShape(wx, y, b.w, floorH * 0.72, b.sector, {
      level: i,
      perfect: b.perfect,
      trimSide: 0,
      isTop: i === blocks.length - 1,
      glow: i === blocks.length - 1,
      lantern: i % 3 === 1 && b.w > 60,
      sprout: i % 4 === 2 && b.w > 70,
    });
  }

  const topX = x + G.swayAmp * Math.sin(G.swayPhase);
  const topY2 = baseY - (blocks.length - 0.14) * floorH;
  drawBeaconAt(topX, topY2, floorH, 0.72, t);
}

function drawShowcaseMote(t) {
  const hs = layout.homeShowcase;
  if (!hs) return;
  const pal = G.palette;
  const topX = hs.x + G.swayAmp * Math.sin(G.swayPhase);
  const topY = hs.baseY - hs.blocks.length * hs.floorH;
  const mx = clamp(topX + hs.width * 0.5 + 44, 30, layout.W - 30);
  const my = clamp(topY - 6 + Math.sin(t * 1.6) * 4, 90, layout.H - 100);
  drawMote(mx, my, layout.W < 700 ? 0.85 : 1, 'happy', t, pal);
}

function render() {
  const t = G.time;
  const { W, H, dpr } = layout;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  let sx = 0;
  let sy = 0;
  if (G.shake > 0.1 && !G.reducedMotion) {
    sx = (Math.random() - 0.5) * G.shake;
    sy = (Math.random() - 0.5) * G.shake;
  }

  ctx.save();
  ctx.translate(sx, sy);
  drawBackground(t);
  if (G.screen === 'home') {
    drawShowcaseTower(t);
    drawCloudFront(t);
    drawShowcaseMote(t);
    drawParticles();
    drawAmbientMotes(t, true);
  } else {
    drawTowerBase();
    drawBlocks();
    drawCloudFront(t);
    drawTowerTop(t);
    drawParticles();
    drawAmbientMotes(t, true);
  }
  ctx.restore();

  if (G.flash > 0) {
    ctx.fillStyle = `rgba(255,240,200,${G.flash * 0.32})`;
    ctx.fillRect(0, 0, W, H);
  }
  if (G.phase === 'won') {
    const a = Math.min(0.2, G.winTimer * 0.12);
    const g = ctx.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, Math.max(W, H) * 0.72);
    g.addColorStop(0, `rgba(255,220,150,${a})`);
    g.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
}
