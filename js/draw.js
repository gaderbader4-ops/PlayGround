/* ==========================================================================
   VICE 6 — Entity & map renderers (top-down procedural canvas art)
   ========================================================================== */
import { CFG, R, POI, drawWorldOverview } from './world.js';

function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function hexA(hex, a) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function shade(hex, k) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (k >= 0) { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
  else { r *= 1 + k; g *= 1 + k; b *= 1 + k; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

/* ==========================================================================
   VEHICLES
   ========================================================================== */
export function drawVehicle(ctx, v, t, night, o = {}) {
  const spec = v.spec, l = spec.l, w = spec.w, kind = spec.kind;
  const color = v.color || spec.color, accent = v.accent || spec.accent || '#222';
  ctx.save();
  ctx.translate(v.x, v.y);

  // drop shadow
  ctx.save(); ctx.translate(5, 7); ctx.rotate(v.angle);
  ctx.fillStyle = 'rgba(3,5,14,.42)'; rr(ctx, -l / 2, -w / 2, l, w, Math.min(12, w * 0.3)); ctx.fill();
  ctx.restore();

  // neon underglow (featured / player cars)
  if (spec.glow && night > 0.12 && !v.destroyed) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, l * 0.72);
    g.addColorStop(0, hexA(spec.glow, 0.34 * night)); g.addColorStop(0.55, hexA(spec.glow, 0.12 * night)); g.addColorStop(1, hexA(spec.glow, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, l * 0.72, l * 0.52, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // extruded body base: gives every car a raised, 3D silhouette above its shadow
  ctx.save(); ctx.translate(1.2, 3.6); ctx.rotate(v.angle);
  ctx.fillStyle = shade(color, -0.58);
  rr(ctx, -l / 2, -w / 2, l, w, Math.min(w * 0.34, 12)); ctx.fill();
  ctx.restore();

  ctx.rotate(v.angle);

  // wheels
  ctx.fillStyle = '#0b0d15';
  const wx = l * 0.3, wy = w * 0.5 - 0.5;
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    rr(ctx, sx * wx - l * 0.085, sy * wy - 3.4, l * 0.17, 6.8, 2.2); ctx.fill();
  }

  // body
  const bg = ctx.createLinearGradient(0, -w / 2, 0, w / 2);
  bg.addColorStop(0, shade(color, 0.26)); bg.addColorStop(0.42, color); bg.addColorStop(1, shade(color, -0.3));
  ctx.fillStyle = bg;
  const bodyR = Math.min(w * 0.34, 11);
  rr(ctx, -l / 2, -w / 2, l, w, bodyR); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(6,8,18,.72)'; ctx.stroke();
  // body highlight
  ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-l / 2 + 12, -w / 2 + 4); ctx.lineTo(l / 2 - 14, -w / 2 + 4); ctx.stroke();

  const glass = '#14213d';
  if (kind === 'sports' || kind === 'race') {
    // low wedge hood + roof + rear deck
    ctx.fillStyle = shade(color, -0.14); rr(ctx, -l * 0.19, -w * 0.34, l * 0.3, w * 0.68, 5); ctx.fill();
    // stripes
    if (kind === 'race' || spec.id === 'runner' || spec.id === 'neonGT') {
      ctx.fillStyle = accent;
      rr(ctx, -l / 2 + 5, -w * 0.09, l - 10, w * 0.065, 1.5); ctx.fill();
      rr(ctx, -l / 2 + 5, w * 0.025, l - 10, w * 0.065, 1.5); ctx.fill();
    }
    // windshield + rear glass
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(l * 0.11, -w * 0.34); ctx.lineTo(l * 0.22, -w * 0.27); ctx.lineTo(l * 0.22, w * 0.27); ctx.lineTo(l * 0.11, w * 0.34); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-l * 0.2, -w * 0.32); ctx.lineTo(-l * 0.3, -w * 0.26); ctx.lineTo(-l * 0.3, w * 0.26); ctx.lineTo(-l * 0.2, w * 0.32); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(140,220,255,.4)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(l * 0.13, -w * 0.3); ctx.lineTo(l * 0.205, -w * 0.25); ctx.stroke();
    // spoiler
    ctx.fillStyle = shade(color, -0.45); rr(ctx, -l / 2 - 2, -w * 0.46, 6, w * 0.92, 2); ctx.fill();
    // hood vents / lights
    ctx.fillStyle = accent;
    rr(ctx, l * 0.3, -w * 0.3, 5, 3, 1.5); ctx.fill(); rr(ctx, l * 0.3, w * 0.3 - 3, 5, 3, 1.5); ctx.fill();
  } else if (kind === 'van' || kind === 'suv') {
    // long cabin + cargo
    ctx.fillStyle = shade(color, -0.12); rr(ctx, -l * 0.36, -w * 0.38, l * 0.62, w * 0.76, 5); ctx.fill();
    ctx.fillStyle = accent; rr(ctx, -l * 0.36, -w * 0.07, l * 0.62, w * 0.14, 1); ctx.fill();
    if (kind === 'van') {
      ctx.fillStyle = 'rgba(20,14,40,.35)'; rr(ctx, -l * 0.32, -w * 0.3, l * 0.38, w * 0.6, 3); ctx.fill();
      ctx.fillStyle = accent; rr(ctx, -l * 0.3, -w * 0.12, l * 0.3, w * 0.24, 2); ctx.fill();
    }
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(l * 0.24, -w * 0.36); ctx.lineTo(l * 0.34, -w * 0.28); ctx.lineTo(l * 0.34, w * 0.28); ctx.lineTo(l * 0.24, w * 0.36); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(140,220,255,.35)'; ctx.lineWidth = 1; ctx.stroke();
    // roof rails
    ctx.strokeStyle = 'rgba(15,18,28,.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-l * 0.3, -w * 0.4); ctx.lineTo(-l * 0.3, w * 0.4); ctx.moveTo(-l * 0.1, -w * 0.4); ctx.lineTo(-l * 0.1, w * 0.4); ctx.stroke();
  } else if (kind === 'truck') {
    // cargo box + cab
    ctx.fillStyle = shade(color, -0.08); rr(ctx, -l / 2 + 2, -w * 0.46, l * 0.58, w * 0.92, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(10,12,20,.35)'; ctx.lineWidth = 1.4;
    for (let x = -l / 2 + 12; x < -l * 0.18; x += 9) { ctx.beginPath(); ctx.moveTo(x, -w * 0.44); ctx.lineTo(x, w * 0.44); ctx.stroke(); }
    ctx.fillStyle = shade(color, 0.12); rr(ctx, l * 0.12, -w * 0.44, l * 0.36, w * 0.88, 6); ctx.fill();
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(l * 0.3, -w * 0.36); ctx.lineTo(l * 0.4, -w * 0.28); ctx.lineTo(l * 0.4, w * 0.28); ctx.lineTo(l * 0.3, w * 0.36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = accent; rr(ctx, -l / 2 + 4, -w * 0.08, l * 0.56, w * 0.16, 1.5); ctx.fill();
  } else {
    // sedan / taxi / police
    // roof + cabin
    ctx.fillStyle = shade(color, -0.1); rr(ctx, -l * 0.22, -w * 0.37, l * 0.42, w * 0.74, 6); ctx.fill();
    // roof sign
    if (spec.id === 'taxi') {
      ctx.fillStyle = '#fff6d8'; rr(ctx, -l * 0.05, -w * 0.14, l * 0.1, w * 0.28, 2); ctx.fill();
      ctx.fillStyle = '#1b1b22'; ctx.font = '900 7px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TAXI', 0, 0.5);
    }
    if (kind === 'police') {
      // blue livery stripes
      ctx.fillStyle = accent; rr(ctx, -l / 2 + 5, -w * 0.1, l - 10, w * 0.2, 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.font = '900 7px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#20305a'; ctx.fillText('VCPD', -l * 0.27, 0.5);
      // light bar
      const ph = Math.floor(t * 9) % 2;
      ctx.fillStyle = '#141826'; rr(ctx, -5, -w * 0.36, 10, w * 0.72, 3); ctx.fill();
      ctx.fillStyle = ph ? '#ff3352' : '#3b82ff'; rr(ctx, -3.5, -w * 0.33, 7, w * 0.31, 2); ctx.fill();
      ctx.fillStyle = ph ? '#3b82ff' : '#ff3352'; rr(ctx, -3.5, w * 0.02, 7, w * 0.31, 2); ctx.fill();
      if (night > 0.15) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowBlur = 18; ctx.shadowColor = ph ? '#ff3352' : '#3b82ff';
        ctx.fillStyle = ph ? '#ff3352' : '#3b82ff'; ctx.fillRect(-3, -w * 0.3, 6, w * 0.28);
        ctx.shadowColor = ph ? '#3b82ff' : '#ff3352'; ctx.fillStyle = ph ? '#3b82ff' : '#ff3352'; ctx.fillRect(-3, w * 0.02, 6, w * 0.28);
        ctx.restore();
      }
    }
    // glass
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(l * 0.17, -w * 0.33); ctx.lineTo(l * 0.27, -w * 0.27); ctx.lineTo(l * 0.27, w * 0.27); ctx.lineTo(l * 0.17, w * 0.33); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-l * 0.2, -w * 0.33); ctx.lineTo(-l * 0.29, -w * 0.27); ctx.lineTo(-l * 0.29, w * 0.27); ctx.lineTo(-l * 0.2, w * 0.33); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(140,220,255,.4)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(l * 0.19, -w * 0.29); ctx.lineTo(l * 0.255, -w * 0.25); ctx.stroke();
  }

  // mirrors
  ctx.fillStyle = shade(color, -0.35);
  rr(ctx, l * 0.07, -w * 0.5 - 2.5, 5, 4, 1.5); ctx.fill();
  rr(ctx, l * 0.07, w * 0.5 - 1.5, 5, 4, 1.5); ctx.fill();

  // headlights
  ctx.fillStyle = '#fff7cc';
  rr(ctx, l / 2 - 4, -w * 0.36, 4, w * 0.17, 1.6); ctx.fill();
  rr(ctx, l / 2 - 4, w * 0.36 - w * 0.17, 4, w * 0.17, 1.6); ctx.fill();
  // tail lights
  const tail = o.braking ? '#ff5e7a' : '#d92045';
  ctx.fillStyle = tail;
  rr(ctx, -l / 2 + 0.5, -w * 0.36, 3.2, w * 0.18, 1.4); ctx.fill();
  rr(ctx, -l / 2 + 0.5, w * 0.36 - w * 0.18, 3.2, w * 0.18, 1.4); ctx.fill();
  if (o.braking) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,60,90,.35)';
    ctx.beginPath(); ctx.arc(-l / 2, -w * 0.27, 7, 0, Math.PI * 2); ctx.arc(-l / 2, w * 0.27, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  // headlight beams at night
  if (night > 0.2 && !v.destroyed) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(l / 2, 0, l / 2 + 130, 0);
    g.addColorStop(0, `rgba(255,240,190,${0.2 * night})`); g.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(l / 2 - 2, -w * 0.3); ctx.lineTo(l / 2 + 130, -w * 0.75); ctx.lineTo(l / 2 + 130, w * 0.75); ctx.lineTo(l / 2 - 2, w * 0.3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

/* ==========================================================================
   PEOPLE (top-down)
   ========================================================================== */
export function drawPerson(ctx, p, t, kind) {
  const isPlayer = kind === 'player', isEnemy = kind === 'enemy';
  const dead = !!p.dead;
  const scale = isPlayer ? 1.06 : 1;
  ctx.save();
  ctx.translate(p.x, p.y);
  if (dead) {
    ctx.rotate(p.angle + Math.PI / 2);
    ctx.fillStyle = 'rgba(3,5,14,.3)'; ctx.beginPath(); ctx.ellipse(2, 4, 15, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.shirt || '#888'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.pants || '#223'; ctx.beginPath(); ctx.ellipse(-13, -4, 7, 4, 0.2, 0, Math.PI * 2); ctx.ellipse(-13, 4, 7, 4, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.skin || '#c98d5a'; ctx.beginPath(); ctx.arc(8, 0, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.hair || '#1a1420'; ctx.beginPath(); ctx.arc(6, 0, 5, Math.PI * 0.5, Math.PI * 1.5); ctx.fill();
    ctx.restore(); return;
  }
  // shadow
  ctx.fillStyle = 'rgba(3,5,14,.34)';
  ctx.beginPath(); ctx.ellipse(3 * scale, 5 * scale, 13 * scale, 10 * scale, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(p.angle);
  ctx.scale(scale, scale);
  const walk = p.walk || 0;
  const moving = p.moving !== false;
  const stride = moving ? Math.sin(walk) * 4.2 : 0;
  const pants = p.pants || '#1f2740';
  // legs
  ctx.fillStyle = pants;
  rr(ctx, -13 + stride, -7, 11, 5.4, 2.4); ctx.fill();
  rr(ctx, -13 - stride, 1.6, 11, 5.4, 2.4); ctx.fill();
  // arms
  const shirt = p.shirt || (isPlayer ? '#f2f5ff' : isEnemy ? '#3a2465' : '#e06a8a');
  if (isPlayer || isEnemy) {
    // arms extended forward holding weapon
    ctx.fillStyle = isPlayer ? '#ff2e88' : '#251644';
    rr(ctx, -2, -12, 11, 4.6, 2.3); ctx.fill();
    rr(ctx, -2, 7.4, 11, 4.6, 2.3); ctx.fill();
    ctx.fillStyle = p.skin || '#c98d5a';
    ctx.beginPath(); ctx.arc(9.5, -9.5, 2.9, 0, Math.PI * 2); ctx.arc(9.5, 9.5, 2.9, 0, Math.PI * 2); ctx.fill();
    // weapon
    ctx.fillStyle = '#10131d'; rr(ctx, 10, -1.8, 15, 3.6, 1.2); ctx.fill();
    ctx.fillStyle = '#394158'; rr(ctx, 12, -2.6, 4, 5.2, 1); ctx.fill();
  } else {
    ctx.fillStyle = shirt;
    ctx.beginPath(); ctx.ellipse(stride * 0.8, -10, 5.4, 3.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-stride * 0.8, 10, 5.4, 3.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.skin || '#c98d5a';
    ctx.beginPath(); ctx.arc(stride * 0.8 + 2, -11.5, 2.4, 0, Math.PI * 2); ctx.arc(-stride * 0.8 + 2, 11.5, 2.4, 0, Math.PI * 2); ctx.fill();
  }
  // torso (shoulders wide)
  const tg = ctx.createLinearGradient(0, -9, 0, 9);
  tg.addColorStop(0, shade(shirt, 0.2)); tg.addColorStop(1, shade(shirt, -0.22));
  ctx.fillStyle = tg;
  rr(ctx, -8, -9.5, 17, 19, 7.5); ctx.fill();
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(6,8,18,.55)'; ctx.stroke();
  if (isPlayer) {
    // collar + neon V stripe
    ctx.fillStyle = '#ff2e88'; ctx.beginPath(); ctx.moveTo(-2, -7); ctx.lineTo(5, 0); ctx.lineTo(-2, 7); ctx.lineTo(-5, 5); ctx.lineTo(0, 0); ctx.lineTo(-5, -5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#38e8ff'; rr(ctx, -8.5, -3.5, 3, 7, 1.5); ctx.fill();
  } else if (isEnemy) {
    ctx.fillStyle = '#ff2e88'; rr(ctx, -3, -8, 5, 16, 2); ctx.fill();
    ctx.fillStyle = '#38e8ff'; rr(ctx, 2.5, -6, 2.5, 12, 1); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255,255,255,.16)'; rr(ctx, -6, -6, 3, 12, 1.2); ctx.fill();
  }
  // head + hair
  ctx.fillStyle = p.skin || '#c98d5a';
  ctx.beginPath(); ctx.arc(2.5, 0, 6.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = p.hair || '#1a1420';
  ctx.beginPath(); ctx.arc(0.6, 0, 5.7, Math.PI * 0.42, Math.PI * 1.58); ctx.closePath(); ctx.fill();
  if (p.hat) {
    ctx.fillStyle = p.hat;
    ctx.beginPath(); ctx.arc(2.2, 0, 6.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(1, -1.5, 3, 0, Math.PI * 2); ctx.fill();
  }
  if (isEnemy) {
    // glowing visor / sunglasses hint
    ctx.fillStyle = '#38e8ff'; rr(ctx, 6.4, -3.4, 2, 6.8, 1); ctx.fill();
  }
  ctx.restore();
}

/* ==========================================================================
   COLLECTIBLES, MARKERS & CHECKPOINTS (ground overlays, bright)
   ========================================================================== */
export function drawCollectible(ctx, c, t) {
  const bob = Math.sin(t * 2.2 + c.x * 0.01) * 2.5;
  const x = c.x, y = c.y;
  ctx.save();
  // glow
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, 2, x, y, 46);
  g.addColorStop(0, 'rgba(255,209,102,.5)'); g.addColorStop(0.5, 'rgba(255,120,190,.18)'); g.addColorStop(1, 'rgba(255,120,190,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 46, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // disc
  ctx.translate(x, y + bob);
  ctx.fillStyle = 'rgba(4,6,16,.4)'; ctx.beginPath(); ctx.ellipse(3, 16 - bob, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(t * 1.2);
  ctx.fillStyle = '#14101f'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
  const rg = ctx.createLinearGradient(-14, -14, 14, 14);
  rg.addColorStop(0, '#ffe08a'); rg.addColorStop(0.35, '#ff5aa5'); rg.addColorStop(0.7, '#38e8ff'); rg.addColorStop(1, '#ffe08a');
  ctx.strokeStyle = rg; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 0, 7, 0.3, 2.2); ctx.stroke();
  ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, 0, 4.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1a1420'; ctx.beginPath(); ctx.arc(0, 0, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.rotate(-t * 1.2);
  // sparkles
  const sp = 0.5 + 0.5 * Math.sin(t * 4 + c.x);
  ctx.strokeStyle = `rgba(255,255,255,${0.35 + 0.5 * sp})`; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(12, -18); ctx.lineTo(12, -10); ctx.moveTo(8, -14); ctx.lineTo(16, -14); ctx.stroke();
  ctx.restore();
}

export function drawObjectiveMarker(ctx, x, y, t, color, radius = 36, opts = {}) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.4);
  const col = color || '#ffd166';
  ctx.save();
  ctx.translate(x, y);
  // soft beacon
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 2.2);
  g.addColorStop(0, hexA(col, 0.32)); g.addColorStop(0.6, hexA(col, 0.1)); g.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, radius * 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // expanding rings
  for (let i = 0; i < 2; i++) {
    const k = ((t * 0.7 + i * 0.5) % 1);
    const rr0 = radius * (0.85 + k * 0.9);
    ctx.strokeStyle = hexA(col, (1 - k) * 0.65); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, rr0, 0, Math.PI * 2); ctx.stroke();
  }
  // base ring
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, radius + 5, 0, Math.PI * 2); ctx.stroke();
  // rotating dashed ring
  ctx.save(); ctx.rotate(t * 0.8);
  ctx.strokeStyle = hexA(col, 0.85); ctx.lineWidth = 2.4; ctx.setLineDash([10, 12]);
  ctx.beginPath(); ctx.arc(0, 0, radius + 12, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  if (!opts.noDiamond) {
    // diamond
    const s = 9 + pulse * 2.5;
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16;
    rr(ctx, -s / 2, -s / 2, s, s, 2); ctx.fill();
    ctx.shadowBlur = 0; ctx.rotate(-Math.PI / 4);
    ctx.fillStyle = '#1a1020'; ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawStartMarker(ctx, x, y, t) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 3);
  const col = '#ffd166';
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 86);
  g.addColorStop(0, `rgba(255,209,102,${0.3 + 0.12 * pulse})`); g.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 86, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // rotating dashed ring
  ctx.save(); ctx.rotate(-t * 0.6);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4; ctx.setLineDash([16, 10]);
  ctx.beginPath(); ctx.arc(0, 0, 38 + pulse * 3, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, 46 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
  // flag badge
  ctx.fillStyle = 'rgba(10,8,22,.82)'; ctx.beginPath(); ctx.arc(0, 0, 23, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 12); ctx.lineTo(-6, -13); ctx.stroke();
  ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(-5, -12); ctx.lineTo(11, -6); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawWaypointMarker(ctx, x, y, t) {
  const col = '#38e8ff'; const p = 0.5 + 0.5 * Math.sin(t * 3.2);
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 60);
  g.addColorStop(0, hexA(col, 0.3)); g.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 60, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, 24 + p * 4, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, 0, 31 + p * 4, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -11); ctx.bezierCurveTo(9, -11, 9, 0, 0, 10); ctx.bezierCurveTo(-9, 0, -9, -11, 0, -11); ctx.fill();
  ctx.fillStyle = '#062330'; ctx.beginPath(); ctx.arc(0, -4, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawEnemyRing(ctx, x, y, t) {
  const p = 0.5 + 0.5 * Math.sin(t * 5);
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = `rgba(255,70,96,${0.55 + 0.35 * p})`; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 0, 21 + p * 3, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ff4660';
  ctx.beginPath(); ctx.moveTo(0, -33 - p * 3); ctx.lineTo(6, -24 - p * 3); ctx.lineTo(-6, -24 - p * 3); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawCheckpoint(ctx, x, y, t, r, state) {
  const next = state === 'next';
  const col = next ? '#38e8ff' : '#7a8fb5';
  ctx.save(); ctx.translate(x, y);
  const p = 0.5 + 0.5 * Math.sin(t * 4);
  if (next) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.6);
    g.addColorStop(0, 'rgba(56,232,255,0)'); g.addColorStop(0.62, 'rgba(56,232,255,.14)'); g.addColorStop(1, 'rgba(56,232,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  ctx.lineWidth = next ? 7 : 4;
  ctx.strokeStyle = next ? col : 'rgba(140,160,200,.45)';
  if (next) { ctx.shadowColor = col; ctx.shadowBlur = 18 + p * 10; }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = next ? 'rgba(255,255,255,.9)' : 'rgba(190,205,235,.25)'; ctx.lineWidth = next ? 2.2 : 1.4;
  ctx.beginPath(); ctx.arc(0, 0, r + 8, 0, Math.PI * 2); ctx.stroke();
  if (next) {
    ctx.save(); ctx.rotate(t * 0.9);
    ctx.strokeStyle = 'rgba(255,209,102,.9)'; ctx.lineWidth = 3.5; ctx.setLineDash([14, 16]);
    ctx.beginPath(); ctx.arc(0, 0, r - 9, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    // chevrons
    ctx.fillStyle = `rgba(56,232,255,${0.55 + 0.4 * p})`;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + t * 0.4;
      ctx.save(); ctx.rotate(a); ctx.translate(r, 0); ctx.rotate(Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(4, 0); ctx.lineTo(-6, 8); ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
}

/* ==========================================================================
   PARTICLES, BULLETS, FLOATING TEXT
   ========================================================================== */
export function drawParticles(ctx, particles) {
  if (!particles.length) return;
  ctx.save();
  for (const p of particles) {
    const a = Math.max(0, p.life / p.max);
    if (p.type === 'smoke') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = p.color ? hexA(p.color, 0.42 * a) : `rgba(60,64,82,${0.42 * a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.6 - a * 0.6), 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'ring') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = hexA(p.color || '#ffb347', a * 0.9); ctx.lineWidth = 3 + 6 * a;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1.4 - a), 0, Math.PI * 2); ctx.stroke();
    } else if (p.type === 'spark' || p.type === 'flame' || p.type === 'trail') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = p.type === 'trail' ? a * 0.7 : a;
      ctx.strokeStyle = p.color; ctx.lineWidth = p.size; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * (p.type === 'trail' ? 0.05 : 0.03), p.y - p.vy * (p.type === 'trail' ? 0.05 : 0.03)); ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (p.type === 'debris') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0);
      ctx.fillStyle = hexA(p.color || '#2a2d3c', Math.min(1, a * 1.4));
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7); ctx.restore();
    } else if (p.type === 'muzzle') {
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * (1 + (1 - a)));
      g.addColorStop(0, `rgba(255,246,200,${a})`); g.addColorStop(0.5, `rgba(255,170,80,${a * 0.7})`); g.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 + (1 - a)), 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'coin') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = Math.min(1, a * 2);
      ctx.fillStyle = p.color || '#ffd166'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(p.x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = a * 0.75;
      ctx.fillStyle = p.color || '#ddd'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * a + 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
}

export function drawBullets(ctx, bullets) {
  if (!bullets.length) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const b of bullets) {
    const len = 0.028;
    ctx.strokeStyle = b.color || '#ffe59a'; ctx.lineWidth = b.owner === 'player' ? 2.6 : 2.2;
    ctx.shadowColor = b.color || '#ffe59a'; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.moveTo(b.x - b.vx * len, b.y - b.vy * len); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b.x, b.y, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawFloatingTexts(ctx, texts) {
  if (!texts.length) return;
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const f of texts) {
    const a = Math.max(0, Math.min(1, f.life / f.max * 1.6));
    ctx.globalAlpha = a;
    ctx.font = `900 ${f.size || 17}px Cairo, "Segoe UI", sans-serif`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(8,8,20,.8)'; ctx.strokeText(f.text, f.x, f.y);
    ctx.fillStyle = f.color || '#fff'; ctx.fillText(f.text, f.x, f.y);
  }
  ctx.restore();
}

/* ==========================================================================
   MINIMAP (round, north-up, objective clamped to the rim)
   ========================================================================== */
function blockFill(b) {
  if (b.type === 'park' || b.type === 'residential' || b.type === 'safehouse') return '#2c5a49';
  if (b.type === 'parking' || b.type === 'yard' || b.type === 'harbor' || b.type === 'industrial') return '#404a5e';
  if (b.type === 'hotel' || b.type === 'resort') return '#5b485d';
  if (b.type === 'police') return '#35476b';
  if (b.type === 'hospital') return '#6a6478';
  if (b.type === 'club') return '#402a5b';
  if (b.type === 'ammo') return '#5b4636';
  if (b.type === 'burger') return '#6a4050';
  if (b.type === 'garage') return '#3c4e62';
  if (b.type === 'downtown') return '#34405f';
  return '#474765';
}

export function drawMinimap(ctx, W, d, world) {
  const R0 = W / 2;
  const S = R0 / 430; // world px -> minimap px
  ctx.save();
  ctx.clearRect(0, 0, W, W);
  ctx.beginPath(); ctx.arc(R0, R0, R0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#1a2334'; ctx.fillRect(0, 0, W, W);

  const px = d.px, py = d.py, range = 430 + 80;
  ctx.save();
  ctx.translate(R0 - px * S, R0 - py * S);
  ctx.scale(S, S);

  // beach & ocean
  if (px + range > CFG.BEACH_START) {
    ctx.fillStyle = '#d9b982'; ctx.fillRect(CFG.BEACH_START, py - range, CFG.OCEAN_START - CFG.BEACH_START, range * 2);
    ctx.fillStyle = '#1f6f9c'; ctx.fillRect(CFG.OCEAN_START, py - range, 420, range * 2);
    ctx.fillStyle = '#92704b'; ctx.fillRect(CFG.BEACH_START + 4, CFG.PIER_Y - CFG.PIER_HALF, 728, CFG.PIER_HALF * 2);
  }
  // roads
  ctx.strokeStyle = '#52617d'; ctx.lineWidth = 128; ctx.lineCap = 'butt';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = R(i);
    if (Math.abs(r - px) < range + 80) { ctx.moveTo(r, py - range); ctx.lineTo(r, py + range); }
    if (Math.abs(r - py) < range + 80) { ctx.moveTo(px - range, r); ctx.lineTo(px + range, r); }
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,198,92,.38)'; ctx.lineWidth = 5; ctx.setLineDash([26, 22]);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = R(i);
    if (Math.abs(r - px) < range + 80) { ctx.moveTo(r, py - range); ctx.lineTo(r, py + range); }
    if (Math.abs(r - py) < range + 80) { ctx.moveTo(px - range, r); ctx.lineTo(px + range, r); }
  }
  ctx.stroke(); ctx.setLineDash([]);

  // blocks
  for (const b of world.blocks) {
    if (Math.abs(b.cx - px) > range + 250 || Math.abs(b.cy - py) > range + 250) continue;
    ctx.fillStyle = blockFill(b);
    rr(ctx, b.cx - 214, b.cy - 214, 428, 428, 16); ctx.fill();
    if (b.isPoi) { ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 6; ctx.stroke(); }
  }

  // POIs
  for (const p of Object.values(POI)) {
    if (Math.abs(p.x - px) > range + 40 || Math.abs(p.y - py) > range + 40) continue;
    ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 6; ctx.stroke();
  }
  // collectibles
  if (d.collectibles) for (const c of d.collectibles) {
    if (Math.abs(c.x - px) > range + 20 || Math.abs(c.y - py) > range + 20) continue;
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(c.x, c.y, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2b1a08'; ctx.lineWidth = 5; ctx.stroke();
  }
  // enemies
  for (const e of d.enemies || []) {
    ctx.fillStyle = '#ff4b62'; ctx.beginPath(); ctx.arc(e.x, e.y, 24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
  }
  // cops
  const blink = Math.floor(performance.now() / 260) % 2;
  for (const c of d.cops || []) {
    ctx.fillStyle = blink ? '#ff4b62' : '#4d9bff'; ctx.beginPath(); ctx.arc(c.x, c.y, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.stroke();
  }
  // start marker
  if (d.start) {
    const sx = d.start.x - px, sy = d.start.y - py;
    ctx.fillStyle = '#ffd166'; ctx.save(); ctx.translate(d.start.x, d.start.y); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-22, -22, 44, 44); ctx.strokeStyle = '#20150a'; ctx.lineWidth = 6; ctx.strokeRect(-22, -22, 44, 44); ctx.restore();
  }
  // waypoint
  if (d.waypoint) {
    ctx.strokeStyle = '#38e8ff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(d.waypoint.x, d.waypoint.y, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#38e8ff'; ctx.beginPath(); ctx.arc(d.waypoint.x, d.waypoint.y, 12, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // objective clamped to rim
  if (d.objective) {
    const dx = (d.objective.x - px) * S, dy = (d.objective.y - py) * S;
    const len = Math.hypot(dx, dy);
    const maxR = R0 - 24;
    let ox = dx, oy = dy, clamped = false;
    if (len > maxR) { ox = dx / len * maxR; oy = dy / len * maxR; clamped = true; }
    const ax = R0 + ox, ay = R0 + oy;
    const col = d.objective.color || '#ffd166';
    ctx.save();
    ctx.shadowColor = col; ctx.shadowBlur = 12;
    ctx.fillStyle = col;
    if (d.objective.kind === 'enemy') { ctx.beginPath(); ctx.arc(ax, ay, 11, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.save(); ctx.translate(ax, ay); ctx.rotate(Math.PI / 4); ctx.fillRect(-11, -11, 22, 22); ctx.strokeStyle = '#1a1020'; ctx.lineWidth = 4; ctx.strokeRect(-11, -11, 22, 22); ctx.restore(); }
    if (clamped) {
      const a = Math.atan2(dy, dx);
      ctx.translate(ax + Math.cos(a) * 17, ay + Math.sin(a) * 17); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-5, -8); ctx.lineTo(-5, 8); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // player arrow
  ctx.save();
  ctx.translate(R0, R0); ctx.rotate((d.angle || 0) + Math.PI / 2);
  ctx.shadowColor = '#38e8ff'; ctx.shadowBlur = 10;
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = d.wanted > 0 ? '#ff4b62' : '#38e8ff'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(16, 18); ctx.lineTo(0, 9); ctx.lineTo(-16, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();

  // inner rim shading
  const vg = ctx.createRadialGradient(R0, R0, R0 * 0.62, R0, R0, R0);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
  ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(R0, R0, R0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* ==========================================================================
   BIG MAP MODAL
   ========================================================================== */
export function drawBigMap(canvas, world, d) {
  const W = 1100, H = Math.round(W * CFG.WORLD_H / CFG.WORLD_W);
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;
  const ctx = canvas.getContext('2d');
  drawWorldOverview(ctx, world, W, H, {
    player: d.player,
    objective: d.objective,
    hostiles: d.enemies || [],
    cops: d.cops || [],
    pois: Object.values(POI),
    collectibles: d.collectibles || [],
    foundIds: d.foundIds || [],
    night: 1,
  });
  const s = Math.min(W / CFG.WORLD_W, H / CFG.WORLD_H);
  const ox = (W - CFG.WORLD_W * s) / 2, oy = (H - CFG.WORLD_H * s) / 2;
  const tx = (x) => ox + x * s, ty = (y) => oy + y * s;
  ctx.save();
  // POI rings
  for (const p of Object.values(POI)) {
    ctx.beginPath(); ctx.arc(tx(p.x), ty(p.y), 34, 0, Math.PI * 2);
    ctx.strokeStyle = p.color; ctx.lineWidth = 9; ctx.globalAlpha = 0.85; ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // start marker
  if (d.start) {
    const x = tx(d.start.x), y = ty(d.start.y);
    ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#231408'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(x - 20, y + 30); ctx.lineTo(x - 20, y - 36); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 16, y - 34); ctx.lineTo(x + 38, y - 18); ctx.lineTo(x - 16, y - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // waypoint
  if (d.waypoint) {
    const x = tx(d.waypoint.x), y = ty(d.waypoint.y);
    ctx.strokeStyle = '#38e8ff'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(x, y, 38, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#38e8ff'; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function bigMapPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const W = canvas.width, H = canvas.height;
  const k = Math.min(rect.width / W, rect.height / H);
  const dw = W * k, dh = H * k;
  const px = (clientX - rect.left - (rect.width - dw) / 2) / k;
  const py = (clientY - rect.top - (rect.height - dh) / 2) / k;
  const s = Math.min(W / CFG.WORLD_W, H / CFG.WORLD_H);
  const ox = (W - CFG.WORLD_W * s) / 2, oy = (H - CFG.WORLD_H * s) / 2;
  return { x: (px - ox) / s, y: (py - oy) / s, inside: px >= 0 && px <= W && py >= 0 && py <= H };
}
