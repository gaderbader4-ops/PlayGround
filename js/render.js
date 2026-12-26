/* Ligne Morte Arcade — canvas renderer (all neon is drawn procedurally). */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const C = {
    cyan: '#56eeff',
    cyanSoft: '#a8f8ff',
    white: '#f2fdff',
    pink: '#ff2e88',
    pinkSoft: '#ff86bb',
    gold: '#ffd166',
    goldSoft: '#ffe7a8',
    red: '#ff3b5c',
    redHot: '#ff6a8a',
    orange: '#ff9a4d',
    green: '#6dffb0',
    greenSoft: '#c4ffe2',
    deep: '#1a5cff',
  };

  let ctx = null;
  let W = 0;
  let H = 0;
  let DPR = 1;

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  function init(canvas) {
    ctx = canvas.getContext('2d', { alpha: false });
  }

  function resize(w, h, dpr) {
    W = w; H = h; DPR = dpr;
  }

  function rr(x, y, w, h, r) {
    const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  /* ───────────────────────── Background ───────────────────────── */

  function drawBackdrop(t) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#04060d';
    ctx.fillRect(0, 0, W, H);

    let g = ctx.createRadialGradient(W * 0.2, H * 0.12, 0, W * 0.2, H * 0.12, Math.max(W, H) * 0.72);
    g.addColorStop(0, 'rgba(26, 98, 172, 0.27)');
    g.addColorStop(0.5, 'rgba(14, 46, 100, 0.08)');
    g.addColorStop(1, 'rgba(4, 6, 13, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    g = ctx.createRadialGradient(W * 0.86, H * 0.94, 0, W * 0.86, H * 0.94, Math.max(W, H) * 0.64);
    g.addColorStop(0, 'rgba(190, 22, 104, 0.21)');
    g.addColorStop(0.55, 'rgba(90, 16, 70, 0.06)');
    g.addColorStop(1, 'rgba(4, 6, 13, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Sparse technical dot lattice outside the board.
    ctx.fillStyle = 'rgba(112, 172, 240, 0.13)';
    for (let y = 13; y < H; y += 28) {
      for (let x = 13; x < W; x += 28) ctx.fillRect(x, y, 1.2, 1.2);
    }

    // Slow sweeping horizon glow.
    const sy = ((t * 14) % (H + 160)) - 80;
    const sweep = ctx.createLinearGradient(0, sy - 60, 0, sy + 60);
    sweep.addColorStop(0, 'rgba(86, 238, 255, 0)');
    sweep.addColorStop(0.5, 'rgba(86, 238, 255, 0.035)');
    sweep.addColorStop(1, 'rgba(86, 238, 255, 0)');
    ctx.fillStyle = sweep;
    ctx.fillRect(0, sy - 60, W, 120);
  }

  /* ───────────────────────── Arena ───────────────────────── */

  function drawArenaBase(a, t) {
    ctx.save();
    rr(a.x, a.y, a.w, a.h, a.r);
    ctx.fillStyle = '#070c1b';
    ctx.fill();

    ctx.save();
    rr(a.x, a.y, a.w, a.h, a.r);
    ctx.clip();

    const cell = Math.min(a.w, a.h) < 520 ? 34 : 44;
    ctx.lineWidth = 1;
    let n = 0;
    for (let x = a.x + cell; x < a.x + a.w - 1; x += cell) {
      n++;
      ctx.strokeStyle = n % 4 === 0 ? 'rgba(98, 172, 255, 0.14)' : 'rgba(86, 150, 255, 0.07)';
      ctx.beginPath(); ctx.moveTo(x, a.y); ctx.lineTo(x, a.y + a.h); ctx.stroke();
    }
    n = 0;
    for (let y = a.y + cell; y < a.y + a.h - 1; y += cell) {
      n++;
      ctx.strokeStyle = n % 4 === 0 ? 'rgba(98, 172, 255, 0.14)' : 'rgba(86, 150, 255, 0.07)';
      ctx.beginPath(); ctx.moveTo(a.x, y); ctx.lineTo(a.x + a.w, y); ctx.stroke();
    }

    // Animated data pulses running along two bus lines.
    ctx.save();
    ctx.strokeStyle = 'rgba(86, 238, 255, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([2, 146]);
    ctx.lineDashOffset = -((t * 92) % 148);
    const vx = a.x + a.w * 0.5;
    ctx.beginPath(); ctx.moveTo(vx, a.y); ctx.lineTo(vx, a.y + a.h); ctx.stroke();
    ctx.lineDashOffset = ((t * 70) % 148);
    const hy = a.y + a.h * 0.5;
    ctx.beginPath(); ctx.moveTo(a.x, hy); ctx.lineTo(a.x + a.w, hy); ctx.stroke();
    ctx.restore();

    // Huge sector watermark.
    ctx.save();
    ctx.font = `900 ${Math.round(Math.min(a.w, a.h) * 0.34)}px Orbitron, Arial Black, sans-serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(86, 238, 255, 0.05)';
    ctx.fillText('04', a.x + a.w - 14, a.y + a.h + Math.min(a.w, a.h) * 0.035);
    ctx.restore();

    // Inner vignette.
    const vg = ctx.createRadialGradient(a.x + a.w / 2, a.y + a.h / 2, Math.min(a.w, a.h) * 0.22, a.x + a.w / 2, a.y + a.h / 2, Math.max(a.w, a.h) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = vg;
    ctx.fillRect(a.x, a.y, a.w, a.h);
    ctx.restore();

    // Live rail border.
    ctx.save();
    rr(a.x, a.y, a.w, a.h, a.r);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(86, 225, 255, 0.55)';
    ctx.shadowColor = 'rgba(65, 220, 255, 0.85)';
    ctx.shadowBlur = 16;
    ctx.stroke();
    ctx.restore();

    // Corner brackets.
    ctx.save();
    ctx.strokeStyle = 'rgba(172, 248, 255, 0.95)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'square';
    ctx.shadowColor = C.cyan;
    ctx.shadowBlur = 10;
    const L = Math.min(24, a.w * 0.05, a.h * 0.075);
    const d = 7;
    const corners = [
      [a.x + d, a.y + d, 1, 1],
      [a.x + a.w - d, a.y + d, -1, 1],
      [a.x + d, a.y + a.h - d, 1, -1],
      [a.x + a.w - d, a.y + a.h - d, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * L, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * L);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  /* ───────────────────────── Blackout dead zone ───────────────────────── */

  function drawDeadZone(a, live, inset, t) {
    if (inset <= 0.0008) return;
    const intensity = clamp((inset - 0.005) / 0.22, 0.25, 1);

    ctx.save();
    rr(a.x, a.y, a.w, a.h, a.r);
    ctx.clip();

    // Kill everything outside the live rectangle.
    ctx.beginPath();
    ctx.rect(a.x, a.y, a.w, a.h);
    ctx.rect(live.x + live.w, live.y, -live.w, live.h);
    ctx.fillStyle = 'rgba(2, 3, 9, 0.93)';
    ctx.fill('evenodd');

    ctx.save();
    ctx.beginPath();
    ctx.rect(a.x, a.y, a.w, a.h);
    ctx.rect(live.x + live.w, live.y, -live.w, live.h);
    ctx.clip('evenodd');
    // Dead-zone scanlines.
    for (let y = a.y + ((t * 24) % 7); y < a.y + a.h; y += 7) {
      ctx.fillStyle = 'rgba(255, 50, 110, 0.05)';
      ctx.fillRect(a.x, y, a.w, 1);
    }
    const gy = a.y + (((t * 0.13) % 1) * a.h);
    ctx.fillStyle = 'rgba(255, 50, 110, 0.11)';
    ctx.fillRect(a.x, gy, a.w, 2);
    // Faint "signal dead" diagonals near the arena corners.
    ctx.strokeStyle = 'rgba(255, 70, 120, 0.07)';
    ctx.lineWidth = 1;
    for (let k = -1; k < 4; k++) {
      ctx.beginPath();
      ctx.moveTo(a.x + k * 26, a.y);
      ctx.lineTo(a.x + k * 26 + a.h, a.y + a.h);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();

    // Collapsing frontier.
    const flick = 0.72 + 0.28 * Math.sin(t * 9.5);
    ctx.save();
    ctx.strokeStyle = `rgba(255, 72, 120, ${(0.55 + 0.3 * flick) * intensity})`;
    ctx.lineWidth = 1.7;
    ctx.shadowColor = '#ff2e63';
    ctx.shadowBlur = 16;
    ctx.strokeRect(live.x, live.y, live.w, live.h);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(255, 190, 214, ${0.45 + 0.3 * flick})`;
    ctx.lineWidth = 1;
    ctx.setLineDash([7, 9]);
    ctx.lineDashOffset = -((t * 36) % 16);
    ctx.strokeRect(live.x, live.y, live.w, live.h);
    ctx.setLineDash([]);

    // Red glow bleeding inward from each collapsing edge.
    const strip = Math.min(26, live.w * 0.09, live.h * 0.09);
    const ga = 0.22 * intensity;
    let lg = ctx.createLinearGradient(live.x, 0, live.x + strip, 0);
    lg.addColorStop(0, `rgba(255, 46, 100, ${ga})`); lg.addColorStop(1, 'rgba(255, 46, 100, 0)');
    ctx.fillStyle = lg; ctx.fillRect(live.x, live.y, strip, live.h);
    lg = ctx.createLinearGradient(live.x + live.w, 0, live.x + live.w - strip, 0);
    lg.addColorStop(0, `rgba(255, 46, 100, ${ga})`); lg.addColorStop(1, 'rgba(255, 46, 100, 0)');
    ctx.fillStyle = lg; ctx.fillRect(live.x + live.w - strip, live.y, strip, live.h);
    lg = ctx.createLinearGradient(0, live.y, 0, live.y + strip);
    lg.addColorStop(0, `rgba(255, 46, 100, ${ga})`); lg.addColorStop(1, 'rgba(255, 46, 100, 0)');
    ctx.fillStyle = lg; ctx.fillRect(live.x, live.y, live.w, strip);
    lg = ctx.createLinearGradient(0, live.y + live.h, 0, live.y + live.h - strip);
    lg.addColorStop(0, `rgba(255, 46, 100, ${ga})`); lg.addColorStop(1, 'rgba(255, 46, 100, 0)');
    ctx.fillStyle = lg; ctx.fillRect(live.x, live.y + live.h - strip, live.w, strip);
    ctx.restore();
  }

  /* ───────────────────────── Gate ───────────────────────── */

  function drawGate(g, gr, t) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.globalCompositeOperation = 'lighter';

    const halo = ctx.createRadialGradient(0, 0, gr * 0.2, 0, 0, gr * 2.25);
    halo.addColorStop(0, 'rgba(109, 255, 186, 0.34)');
    halo.addColorStop(0.45, 'rgba(86, 238, 255, 0.13)');
    halo.addColorStop(1, 'rgba(86, 238, 255, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(0, 0, gr * 2.25, 0, TAU); ctx.fill();

    ctx.save();
    ctx.rotate(t * 0.9);
    ctx.strokeStyle = 'rgba(109, 255, 186, 0.9)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([gr * 0.42, gr * 0.28]);
    ctx.beginPath(); ctx.arc(0, 0, gr * 1.2, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.save();
    ctx.rotate(-t * 1.7);
    ctx.strokeStyle = 'rgba(86, 238, 255, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([gr * 0.16, gr * 0.2]);
    ctx.beginPath(); ctx.arc(0, 0, gr * 0.9, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const core = ctx.createRadialGradient(0, 0, 0, 0, 0, gr * 0.8);
    core.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    core.addColorStop(0.28, 'rgba(125, 255, 200, 0.78)');
    core.addColorStop(0.68, 'rgba(30, 160, 190, 0.36)');
    core.addColorStop(1, 'rgba(8, 30, 50, 0.05)');
    ctx.fillStyle = core;
    ctx.beginPath(); ctx.arc(0, 0, gr * 0.78, 0, TAU); ctx.fill();

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(3, 22, 26, 0.86)';
    ctx.beginPath();
    ctx.moveTo(gr * 0.3, 0);
    ctx.lineTo(-gr * 0.2, -gr * 0.3);
    ctx.lineTo(-gr * 0.2, gr * 0.3);
    ctx.closePath();
    ctx.fill();

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const ang = t * 1.7 + (i * TAU) / 4;
      ctx.fillStyle = 'rgba(200, 255, 232, 0.92)';
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * gr * 1.33, Math.sin(ang) * gr * 1.33, Math.max(1.5, gr * 0.055), 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.font = `700 ${Math.max(9, Math.round(gr * 0.33))}px "Share Tech Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(176, 255, 224, 0.92)';
    ctx.shadowColor = 'rgba(70, 255, 180, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillText('E X I T', g.x, g.y - gr * 1.62);
    ctx.restore();
  }

  /* ───────────────────────── Spark cell ───────────────────────── */

  function drawCell(c, cr, t) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, cr * 2.5);
    glow.addColorStop(0, 'rgba(255, 209, 102, 0.42)');
    glow.addColorStop(0.5, 'rgba(255, 180, 60, 0.12)');
    glow.addColorStop(1, 'rgba(255, 180, 60, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, cr * 2.5, 0, TAU); ctx.fill();

    ctx.save();
    ctx.rotate(t * 1.5 + (c.ph || 0));
    ctx.strokeStyle = 'rgba(255, 225, 150, 0.62)';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.arc(0, 0, cr * 1.58, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.rotate(-t * 0.9 + (c.ph || 0));
    const s = cr * 0.78;
    ctx.fillStyle = 'rgba(255, 211, 102, 0.95)';
    ctx.shadowColor = '#ffc24a';
    ctx.shadowBlur = 18;
    rr(-s, -s, s * 2, s * 2, 3.2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255, 252, 230, 0.96)';
    rr(-s * 0.38, -s * 0.38, s * 0.76, s * 0.76, 1.6);
    ctx.fill();
    ctx.restore();

    // Tiny "spark" tick marks that stay upright.
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.strokeStyle = 'rgba(255, 236, 180, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    const a0 = t * 2.1;
    for (let i = 0; i < 4; i++) {
      const ang = a0 + (i * TAU) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * cr * 1.25, Math.sin(ang) * cr * 1.25);
      ctx.lineTo(Math.cos(ang) * cr * 1.55, Math.sin(ang) * cr * 1.55);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ───────────────────────── Drones (cutters) ───────────────────────── */

  function drawDrone(d, dr, t) {
    if (d.state === 'wait') return;
    ctx.save();
    ctx.translate(d.x, d.y);

    if (d.state === 'spawning') {
      const k = clamp(d.timer / (d.spawnDur || 0.85), 0, 1);
      const pulse = 0.55 + 0.45 * Math.sin(t * 15);
      ctx.fillStyle = 'rgba(255, 46, 100, 0.10)';
      ctx.beginPath(); ctx.arc(0, 0, dr * 1.25, 0, TAU); ctx.fill();
      ctx.strokeStyle = `rgba(255, 80, 130, ${0.45 + 0.4 * (1 - k)})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 5]);
      ctx.lineDashOffset = t * 34;
      ctx.beginPath(); ctx.arc(0, 0, dr * (1.45 + 0.75 * k), 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
      ctx.save();
      ctx.rotate(t * 2.6);
      ctx.strokeStyle = 'rgba(255, 140, 172, 0.85)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const a = (i * TAU) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * dr * 0.5, Math.sin(a) * dr * 0.5);
        ctx.lineTo(Math.cos(a) * dr * 1.02, Math.sin(a) * dr * 1.02);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = `rgba(255, 110, 145, ${0.6 + 0.4 * pulse})`;
      ctx.beginPath(); ctx.arc(0, 0, dr * 0.26, 0, TAU); ctx.fill();
      ctx.restore();
      return;
    }
    if (d.state !== 'active') { ctx.restore(); return; }

    // Afterglow streak.
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255, 60, 110, 0.22)';
    ctx.lineWidth = dr * 0.95;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-d.dx * dr * 1.1, -d.dy * dr * 1.1);
    ctx.lineTo(-d.dx * dr * 3.7, -d.dy * dr * 3.7);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';

    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, dr * 2.25);
    glow.addColorStop(0, 'rgba(255, 50, 110, 0.36)');
    glow.addColorStop(1, 'rgba(255, 50, 110, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, dr * 2.25, 0, TAU); ctx.fill();

    ctx.rotate(d.angle || 0);
    const teeth = 8;
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth;
      const rad = i % 2 === 0 ? dr * 1.34 : dr * 0.86;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = '#2a0716';
    ctx.fill();
    ctx.strokeStyle = '#ff3b6e';
    ctx.lineWidth = 2;
    ctx.lineJoin = 'miter';
    ctx.shadowColor = '#ff2e63';
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.beginPath(); ctx.arc(0, 0, dr * 0.62, 0, TAU);
    ctx.fillStyle = '#100611';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 130, 165, 0.78)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.rotate(-(d.angle || 0) * 2.0);
    ctx.strokeStyle = 'rgba(255, 190, 210, 0.8)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-dr * 0.46, 0); ctx.lineTo(dr * 0.46, 0);
    ctx.moveTo(0, -dr * 0.46); ctx.lineTo(0, dr * 0.46);
    ctx.stroke();
    ctx.fillStyle = '#ffd1dd';
    ctx.beginPath(); ctx.arc(0, 0, dr * 0.24, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ───────────────────────── Dead line / trail ───────────────────────── */

  function drawTrail(trail) {
    if (!trail || trail.length < 2) return;
    const path = new Path2D();
    let pen = false;
    let count = 0;
    for (let i = 0; i < trail.length - 1; i++) {
      const a = trail[i];
      const b = trail[i + 1];
      if (a.alive && b.alive) {
        if (!pen) { path.moveTo(a.x, a.y); pen = true; }
        path.lineTo(b.x, b.y);
        count++;
      } else {
        pen = false;
      }
    }
    if (!count) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255, 38, 130, 0.115)';
    ctx.lineWidth = 18;
    ctx.stroke(path);
    ctx.strokeStyle = 'rgba(255, 46, 136, 0.42)';
    ctx.lineWidth = 8.5;
    ctx.stroke(path);
    ctx.strokeStyle = 'rgba(255, 118, 178, 0.86)';
    ctx.lineWidth = 3.2;
    ctx.stroke(path);
    ctx.strokeStyle = 'rgba(255, 238, 247, 0.94)';
    ctx.lineWidth = 1.25;
    ctx.stroke(path);
    ctx.restore();
  }

  /* ───────────────────────── Light rider ───────────────────────── */

  function drawRider(x, y, dx, dy, r, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(dy, dx));

    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 3.4);
    g.addColorStop(0, 'rgba(86, 238, 255, 0.58)');
    g.addColorStop(0.42, 'rgba(86, 238, 255, 0.17)');
    g.addColorStop(1, 'rgba(86, 238, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r * 3.4, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    ctx.beginPath();
    ctx.moveTo(r * 1.8, 0);
    ctx.lineTo(-r * 0.98, -r * 0.95);
    ctx.lineTo(-r * 0.36, 0);
    ctx.lineTo(-r * 0.98, r * 0.95);
    ctx.closePath();
    ctx.fillStyle = '#dbfcff';
    ctx.shadowColor = '#45ecff';
    ctx.shadowBlur = 22;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#118dcd';
    ctx.lineWidth = Math.max(1.2, r * 0.17);
    ctx.lineJoin = 'miter';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(r * 1.0, 0);
    ctx.lineTo(-r * 0.26, -r * 0.36);
    ctx.lineTo(-r * 0.26, r * 0.36);
    ctx.closePath();
    ctx.fillStyle = '#12b7f2';
    ctx.fill();

    // tiny antenna glint
    const blink = 0.55 + 0.45 * Math.sin(t * 12);
    ctx.fillStyle = `rgba(255,255,255,${blink})`;
    ctx.beginPath(); ctx.arc(-r * 0.5, 0, Math.max(1, r * 0.16), 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* ───────────────────────── Arc-Pulse ring ───────────────────────── */

  function drawPulse(p) {
    const k = clamp(p.age / p.maxAge, 0, 1);
    const e = 1 - Math.pow(1 - k, 3);
    const rad = p.maxR * e;
    const alpha = Math.max(0, 1 - k);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const fill = ctx.createRadialGradient(p.x, p.y, rad * 0.25, p.x, p.y, Math.max(1, rad));
    fill.addColorStop(0, 'rgba(86, 238, 255, 0)');
    fill.addColorStop(0.84, `rgba(86, 238, 255, ${0.065 * alpha})`);
    fill.addColorStop(0.97, `rgba(86, 238, 255, ${0.2 * alpha})`);
    fill.addColorStop(1, 'rgba(86, 238, 255, 0)');
    ctx.fillStyle = fill;
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rad), 0, TAU); ctx.fill();

    ctx.strokeStyle = `rgba(160, 250, 255, ${0.9 * alpha + 0.05})`;
    ctx.lineWidth = 3.6 * (1 - k * 0.45);
    ctx.shadowColor = '#56eeff';
    ctx.shadowBlur = 24;
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rad), 0, TAU); ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = `rgba(255, 110, 180, ${0.5 * alpha})`;
    ctx.lineWidth = 10 * (1 - k * 0.45);
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rad * 0.93), 0, TAU); ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${0.65 * alpha})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1, rad * 1.025), 0, TAU); ctx.stroke();
    ctx.restore();
  }

  /* ───────────────────────── Particles & popups ───────────────────────── */

  function drawParticles(list) {
    if (!list || !list.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const a = clamp(p.life / p.max, 0, 1);
      if (a <= 0) continue;
      ctx.globalAlpha = a;
      if (p.streak) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(0.8, p.size * 0.85);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.034, p.y - p.vy * 0.034);
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.4, p.size * (0.45 + 0.55 * a)), 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawPopups(list) {
    if (!list || !list.length) return;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const k = clamp(p.life / p.max, 0, 1);
      const alpha = k < 0.14 ? k / 0.14 : 1 - Math.max(0, (k - 0.58) / 0.42);
      if (alpha <= 0) continue;
      ctx.globalAlpha = alpha;
      ctx.font = `800 ${p.size || 14}px Orbitron, Arial Black, sans-serif`;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.fillText(p.text, p.x, p.y);
    }
    ctx.restore();
  }

  /* ───────────────────────── Screen-space effects ───────────────────────── */

  function drawVignette(inset, t) {
    if (inset <= 0.015) return;
    const strength = clamp((inset - 0.01) / 0.24, 0, 1);
    const alpha = strength * (0.27 + 0.06 * Math.sin(t * 6.2));
    const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.32, W / 2, H / 2, Math.max(W, H) * 0.72);
    g.addColorStop(0, 'rgba(255, 30, 90, 0)');
    g.addColorStop(1, `rgba(255, 30, 90, ${alpha})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawFlash(alpha, color) {
    if (alpha <= 0.008) return;
    ctx.save();
    ctx.fillStyle = color || `rgba(225, 250, 255, ${Math.min(0.7, alpha)})`;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function setShake(active) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (active) ctx.translate(active.x, active.y);
  }

  window.LMRender = {
    C, init, resize, drawBackdrop, drawArenaBase, drawDeadZone, drawGate, drawCell, drawDrone,
    drawTrail, drawRider, drawPulse, drawParticles, drawPopups, drawVignette, drawFlash, setShake,
  };
})();
