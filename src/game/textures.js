import * as THREE from 'three'

/** Deterministic PRNG so generated art is identical on every load. */
export function mulberry32(seed) {
  let a = seed >>> 0
  return function rand() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function canvasTexture(canvas, { srgb = true, anisotropy = 4 } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = anisotropy
  t.needsUpdate = true
  return t
}

function softBlob(ctx, x, y, r, rgba) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, rgba)
  g.addColorStop(0.55, rgba.replace(/[\d.]+\)$/, (m) => `${parseFloat(m) * 0.55})`))
  g.addColorStop(1, rgba.replace(/[\d.]+\)$/, '0)'))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

/** Soft billowing smoke puff with irregular edges. */
export function createSmokeTexture() {
  const c = makeCanvas(160, 160)
  const ctx = c.getContext('2d')
  const rand = mulberry32(3317)
  for (let i = 0; i < 16; i++) {
    const a = rand() * Math.PI * 2
    const d = rand() * 34
    softBlob(ctx, 80 + Math.cos(a) * d, 80 + Math.sin(a) * d, 26 + rand() * 28, `rgba(255,255,255,${0.16 + rand() * 0.2})`)
  }
  softBlob(ctx, 80, 80, 62, 'rgba(255,255,255,0.26)')
  return canvasTexture(c)
}

/** Radial glow used for additive light sprites. */
export function createGlowTexture() {
  const c = makeCanvas(128, 128)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.18, 'rgba(255,255,255,0.85)')
  g.addColorStop(0.45, 'rgba(255,255,255,0.3)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  return canvasTexture(c)
}

/** Small hard spark. */
export function createSparkTexture() {
  const c = makeCanvas(64, 64)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.3, 'rgba(255,255,255,0.9)')
  g.addColorStop(0.6, 'rgba(255,255,255,0.3)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return canvasTexture(c)
}

/** Star-burst muzzle flash. */
export function createMuzzleFlashTexture(seed = 7) {
  const S = 256
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const rand = mulberry32(seed)
  ctx.translate(S / 2, S / 2)
  // Long irregular spikes
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI * 2 + (rand() - 0.5) * 0.35
    const len = 58 + rand() * 66
    const wid = 7 + rand() * 11
    const g = ctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len)
    g.addColorStop(0, 'rgba(255,250,225,1)')
    g.addColorStop(0.28, 'rgba(255,208,112,0.95)')
    g.addColorStop(0.65, 'rgba(255,126,28,0.55)')
    g.addColorStop(1, 'rgba(255,80,10,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(Math.cos(ang) * len, Math.sin(ang) * len)
    ctx.lineTo(Math.cos(ang + Math.PI / 2) * wid, Math.sin(ang + Math.PI / 2) * wid)
    ctx.lineTo(-Math.cos(ang) * 10, -Math.sin(ang) * 10)
    ctx.lineTo(Math.cos(ang - Math.PI / 2) * wid, Math.sin(ang - Math.PI / 2) * wid)
    ctx.closePath()
    ctx.fill()
  }
  // Core
  const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 70)
  core.addColorStop(0, 'rgba(255,255,248,1)')
  core.addColorStop(0.22, 'rgba(255,236,170,0.98)')
  core.addColorStop(0.5, 'rgba(255,150,50,0.6)')
  core.addColorStop(1, 'rgba(255,90,10,0)')
  ctx.fillStyle = core
  ctx.beginPath()
  ctx.arc(0, 0, 74, 0, Math.PI * 2)
  ctx.fill()
  return canvasTexture(c)
}

/** Holographic sight reticle. */
export function createReticleTexture() {
  const S = 256
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  ctx.translate(S / 2, S / 2)
  ctx.shadowColor = 'rgba(255,40,22,0.95)'
  ctx.shadowBlur = 12
  ctx.strokeStyle = '#ff3a22'
  ctx.fillStyle = '#ff4a2e'
  // Circle broken into four arcs
  ctx.lineWidth = 7
  const R = 74
  for (let i = 0; i < 4; i++) {
    const a0 = i * (Math.PI / 2) + 0.24
    const a1 = (i + 1) * (Math.PI / 2) - 0.24
    ctx.beginPath()
    ctx.arc(0, 0, R, a0, a1)
    ctx.stroke()
  }
  // Outer ticks
  ctx.lineWidth = 5
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2)
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * (R - 16), Math.sin(a) * (R - 16))
    ctx.lineTo(Math.cos(a) * (R + 16), Math.sin(a) * (R + 16))
    ctx.stroke()
  }
  // Center dot
  ctx.beginPath()
  ctx.arc(0, 0, 8.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(255,225,200,0.92)'
  ctx.beginPath()
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2)
  ctx.fill()
  return canvasTexture(c)
}

/** Bullet impact decal with chipped edges and cracks. */
export function createBulletHoleTexture() {
  const S = 128
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const rand = mulberry32(441)
  ctx.translate(S / 2, S / 2)
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 30)
  g.addColorStop(0, 'rgba(5,5,4,0.98)')
  g.addColorStop(0.42, 'rgba(14,12,10,0.92)')
  g.addColorStop(0.62, 'rgba(46,39,31,0.55)')
  g.addColorStop(1, 'rgba(60,50,40,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2
    const r = 23 + rand() * 12
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  ctx.closePath()
  ctx.fill()
  ctx.strokeStyle = 'rgba(12,10,8,0.65)'
  for (let i = 0; i < 6; i++) {
    const a = rand() * Math.PI * 2
    const l = 24 + rand() * 26
    ctx.lineWidth = 1.2 + rand() * 1.4
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * 15, Math.sin(a) * 15)
    ctx.lineTo(Math.cos(a + 0.1) * l * 0.65, Math.sin(a + 0.1) * l * 0.65)
    ctx.lineTo(Math.cos(a - 0.06) * l, Math.sin(a - 0.06) * l)
    ctx.stroke()
  }
  return canvasTexture(c)
}

/** Scorch mark for explosions. */
export function createScorchTexture() {
  const S = 256
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const rand = mulberry32(7723)
  for (let i = 0; i < 26; i++) {
    const a = rand() * Math.PI * 2
    const d = 20 + rand() * 62
    const r = 26 + rand() * 34
    softBlob(ctx, 128 + Math.cos(a) * d, 128 + Math.sin(a) * d, r, `rgba(6,5,4,${0.1 + rand() * 0.14})`)
  }
  softBlob(ctx, 128, 128, 175, 'rgba(8,7,6,0.5)')
  return canvasTexture(c)
}

/** Red enemy laser dot (not used as texture, glow tinted). */
export function createVignetteMask() {
  const c = makeCanvas(64, 64)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 32)
  g.addColorStop(0, 'rgba(0,0,0,0)')
  g.addColorStop(0.6, 'rgba(0,0,0,0.25)')
  g.addColorStop(1, 'rgba(0,0,0,0.9)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return canvasTexture(c)
}

function grunge(ctx, w, h, seed = 1, strength = 0.45) {
  const rand = mulberry32(seed)
  for (let i = 0; i < 46; i++) {
    softBlob(ctx, rand() * w, rand() * h, 8 + rand() * 46, `rgba(72,54,34,${0.04 + rand() * strength * 0.2})`)
  }
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle = `rgba(38,30,22,${0.1 + rand() * strength * 0.25})`
    ctx.lineWidth = 1 + rand() * 2
    const x = rand() * w
    const y = rand() * h
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + (rand() - 0.5) * 120, y + (rand() - 0.5) * 8)
    ctx.stroke()
  }
  const edge = ctx.createLinearGradient(0, 0, 0, h)
  edge.addColorStop(0, 'rgba(20,15,10,0.18)')
  edge.addColorStop(0.5, 'rgba(20,15,10,0)')
  edge.addColorStop(1, 'rgba(20,15,10,0.3)')
  ctx.fillStyle = edge
  ctx.fillRect(0, 0, w, h)
}

function drawArabic(ctx, text, x, y, size, color, weight = 800) {
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `${weight} ${size}px Cairo, "Segoe UI", Tahoma, sans-serif`
  ctx.direction = 'rtl'
  ctx.fillText(text, x, y)
}

function signTexture(kind) {
  const W = 640
  const H = 200
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  let seed = 1
  if (kind === 'cafe') {
    seed = 11
    const g = ctx.createLinearGradient(0, 0, 0, H)
    g.addColorStop(0, '#243b2d')
    g.addColorStop(1, '#14251b')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = '#d7b273'
    ctx.lineWidth = 5
    ctx.strokeRect(12, 12, W - 24, H - 24)
    ctx.lineWidth = 2
    ctx.strokeRect(23, 23, W - 46, H - 46)
    drawArabic(ctx, 'مقهى النخيل', W / 2, 86, 92, '#f3dfb8', 900)
    drawArabic(ctx, 'شاي · قهوة · نعناع · مياه مثلجة', W / 2, 156, 30, '#d7b273', 600)
  } else if (kind === 'pharmacy') {
    seed = 21
    ctx.fillStyle = '#e9e2d2'
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = '#1f6a45'
    ctx.fillRect(0, 0, 22, H)
    ctx.fillRect(W - 22, 0, 22, H)
    // green cross
    ctx.fillStyle = '#2a8a58'
    ctx.fillRect(62, 78, 82, 26)
    ctx.fillRect(90, 50, 26, 82)
    drawArabic(ctx, 'صيدلية الشفاء', W / 2 + 36, 92, 82, '#1c4a33', 900)
    drawArabic(ctx, 'دواء · إسعافات · مستلزمات طبية', W / 2 + 20, 156, 29, '#4a5c50', 600)
  } else if (kind === 'grocery') {
    seed = 31
    ctx.fillStyle = '#c79b3a'
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = '#7e2218'
    ctx.fillRect(0, 0, W, 24)
    ctx.fillRect(0, H - 24, W, 24)
    drawArabic(ctx, 'بقالة الأمل', W / 2, 90, 96, '#3d1b0d', 900)
    drawArabic(ctx, 'مواد غذائية · خضار · معلبات', W / 2, 155, 29, '#4e2d17', 700)
  } else if (kind === 'mechanic') {
    seed = 41
    ctx.fillStyle = '#20384d'
    ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = '#d9c7a4'
    ctx.lineWidth = 6
    ctx.strokeRect(10, 10, W - 20, H - 20)
    drawArabic(ctx, 'ورشة أبو علي', W / 2, 80, 86, '#f1e3c8', 900)
    drawArabic(ctx, 'ميكانيك · إطارات · كهرباء سيارات', W / 2, 150, 30, '#e7b55d', 600)
  } else if (kind === 'warning') {
    seed = 51
    ctx.fillStyle = '#e4b53c'
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = '#17140d'
    ctx.fillRect(0, 0, W, 28)
    ctx.fillRect(0, H - 28, W, 28)
    for (let i = 0; i < 18; i++) {
      ctx.beginPath()
      ctx.moveTo(i * 44, 0)
      ctx.lineTo(i * 44 + 22, 0)
      ctx.lineTo(i * 44 - 8, 28)
      ctx.lineTo(i * 44 - 30, 28)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(i * 44, H)
      ctx.lineTo(i * 44 + 22, H)
      ctx.lineTo(i * 44 - 8, H - 28)
      ctx.lineTo(i * 44 - 30, H - 28)
      ctx.closePath()
      ctx.fill()
    }
    drawArabic(ctx, 'منطقة عسكرية', W / 2, 84, 80, '#17140d', 900)
    drawArabic(ctx, 'ممنوع الاقتراب', W / 2, 150, 38, '#17140d', 800)
  } else if (kind === 'checkpoint') {
    seed = 61
    const g = ctx.createLinearGradient(0, 0, 0, H)
    g.addColorStop(0, '#2e4d3a')
    g.addColorStop(1, '#1a2e22')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = '#d5b476'
    ctx.lineWidth = 4
    ctx.strokeRect(9, 9, W - 18, H - 18)
    drawArabic(ctx, 'نقطة العبور «الأمل»', W / 2, 80, 78, '#f1e3c8', 900)
    drawArabic(ctx, 'منطقة عملية — الوحدة 7', W / 2, 150, 31, '#e7b55d', 600)
  } else {
    // propaganda-style torn poster
    seed = 71
    ctx.fillStyle = '#d8cdb7'
    ctx.fillRect(0, 0, W, H)
    ctx.fillStyle = '#8b2118'
    ctx.fillRect(0, 0, W, 46)
    drawArabic(ctx, 'الجحيم الأسود', W / 2, 118, 92, '#3c1711', 900)
    drawArabic(ctx, 'لا مكان للضعفاء', W / 2, 168, 30, '#6d2a20', 700)
  }
  grunge(ctx, W, H, seed, kind === 'pharmacy' || kind === 'checkpoint' ? 0.5 : 0.35)
  return canvasTexture(c, { anisotropy: 8 })
}

export function createSignTextures() {
  const kinds = ['cafe', 'pharmacy', 'grocery', 'mechanic', 'warning', 'checkpoint', 'poster']
  const out = {}
  kinds.forEach((k) => { out[k] = signTexture(k) })
  return out
}

/** Striped fabric awning texture. */
export function createAwningTexture(primary = '#a6382b', secondary = '#e2d2b4', seed = 3) {
  const c = makeCanvas(256, 128)
  const ctx = c.getContext('2d')
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? secondary : primary
    ctx.fillRect((i * 256) / 8, 0, 256 / 8 + 1, 128)
  }
  const rand = mulberry32(seed)
  for (let i = 0; i < 28; i++) {
    softBlob(ctx, rand() * 256, rand() * 128, 8 + rand() * 28, `rgba(52,38,24,${0.04 + rand() * 0.1})`)
  }
  // weave hint
  ctx.globalAlpha = 0.08
  ctx.fillStyle = '#000'
  for (let y = 0; y < 128; y += 3) ctx.fillRect(0, y, 256, 1)
  ctx.globalAlpha = 1
  return canvasTexture(c)
}

/** Yellow / black hazard stripes for barrels and barricades. */
export function createHazardTexture() {
  const c = makeCanvas(256, 64)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#e0ad2f'
  ctx.fillRect(0, 0, 256, 64)
  ctx.fillStyle = '#191611'
  for (let i = -64; i < 300; i += 56) {
    ctx.beginPath()
    ctx.moveTo(i, 64)
    ctx.lineTo(i + 26, 64)
    ctx.lineTo(i + 54, 0)
    ctx.lineTo(i + 28, 0)
    ctx.closePath()
    ctx.fill()
  }
  grunge(ctx, 256, 64, 5, 0.3)
  return canvasTexture(c)
}

/** Painted concrete / metal sheet with grime and chips, used for custom surfaces. */
export function createPaintedTexture(base = '#58614a', accent = null, seed = 9) {
  const c = makeCanvas(256, 256)
  const ctx = c.getContext('2d')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 256)
  const rand = mulberry32(seed)
  for (let i = 0; i < 70; i++) {
    softBlob(ctx, rand() * 256, rand() * 256, 4 + rand() * 34, `rgba(30,24,16,${0.03 + rand() * 0.1})`)
  }
  for (let i = 0; i < 22; i++) {
    const x = rand() * 256
    const y = rand() * 256
    ctx.strokeStyle = `rgba(26,20,14,${0.15 + rand() * 0.2})`
    ctx.lineWidth = 1 + rand() * 2.5
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + (rand() - 0.5) * 30, y + 8 + rand() * 40)
    ctx.stroke()
  }
  if (accent) {
    ctx.fillStyle = accent
    ctx.globalAlpha = 0.85
    ctx.fillRect(0, 0, 256, 12)
    ctx.fillRect(0, 242, 256, 14)
    ctx.globalAlpha = 1
  }
  return canvasTexture(c)
}

/** Military stencil lettering / numbers on crates and containers. */
export function createStencilTexture(text = 'AMMO 5.56', color = '#e8c678', bg = 'rgba(0,0,0,0)') {
  const c = makeCanvas(256, 96)
  const ctx = c.getContext('2d')
  if (bg !== 'rgba(0,0,0,0)') {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 256, 96)
  }
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 34px Rajdhani, Arial, sans-serif'
  ctx.fillText(text, 128, 50)
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.strokeRect(8, 8, 240, 80)
  ctx.globalCompositeOperation = 'destination-out'
  const rand = mulberry32(88)
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.25 + rand() * 0.4})`
    ctx.fillRect(rand() * 256, rand() * 96, 2 + rand() * 8, 1 + rand() * 3)
  }
  ctx.globalCompositeOperation = 'source-over'
  return canvasTexture(c)
}

/** Soft window light texture (for warm lit windows in the dusk). */
export function createWindowGlowTexture() {
  const c = makeCanvas(128, 160)
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 0, 160)
  g.addColorStop(0, '#ffd38a')
  g.addColorStop(0.5, '#e59d4a')
  g.addColorStop(1, '#7b4a22')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 160)
  // curtains
  ctx.fillStyle = 'rgba(60,30,15,0.35)'
  ctx.beginPath()
  ctx.moveTo(0, 0); ctx.lineTo(46, 0); ctx.quadraticCurveTo(20, 80, 10, 160); ctx.lineTo(0, 160); ctx.closePath(); ctx.fill()
  ctx.beginPath()
  ctx.moveTo(128, 0); ctx.lineTo(82, 0); ctx.quadraticCurveTo(108, 80, 118, 160); ctx.lineTo(128, 160); ctx.closePath(); ctx.fill()
  // mullions
  ctx.fillStyle = '#2a1a0f'
  ctx.fillRect(61, 0, 6, 160)
  ctx.fillRect(0, 78, 128, 6)
  ctx.strokeStyle = '#2a1a0f'
  ctx.lineWidth = 8
  ctx.strokeRect(4, 4, 120, 152)
  return canvasTexture(c)
}

/** Feather-shaped palm frond (alpha cutout). U runs along the frond, V across it. */
export function createFrondTexture() {
  const W = 512
  const H = 160
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  const rand = mulberry32(9021)
  ctx.clearRect(0, 0, W, H)
  // stem
  const stem = ctx.createLinearGradient(0, 0, W, 0)
  stem.addColorStop(0, '#4f5528')
  stem.addColorStop(0.5, '#6b6c32')
  stem.addColorStop(1, '#6e6a35')
  ctx.strokeStyle = stem
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.moveTo(0, H / 2)
  ctx.quadraticCurveTo(W * 0.5, H / 2 - 5, W, H / 2)
  ctx.stroke()
  // leaflets
  for (let i = 0; i < 46; i++) {
    const t = 0.06 + (i / 46) * 0.92
    const x = t * W
    const len = Math.sin(Math.PI * Math.min(1, t * 1.08)) * (H * 0.47) + 8
    for (const side of [-1, 1]) {
      const sweep = 38 + t * 44
      const w = 4.2 + Math.sin(t * Math.PI) * 2.4
      const gr = 96 + Math.floor(rand() * 36) + (side > 0 ? 0 : 8)
      const g = 104 + Math.floor(rand() * 30)
      const b = 46 + Math.floor(rand() * 22)
      const grad = ctx.createLinearGradient(x, H / 2, x + sweep, H / 2 + side * len)
      grad.addColorStop(0, `rgb(${gr - 14},${g - 8},${b})`)
      grad.addColorStop(0.6, `rgb(${gr},${g},${b})`)
      grad.addColorStop(1, `rgb(${gr + 22},${g + 10},${b + 18})`)
      ctx.strokeStyle = grad
      ctx.lineWidth = w
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(x, H / 2)
      ctx.quadraticCurveTo(x + sweep * 0.45, H / 2 + side * len * 0.55, x + sweep, H / 2 + side * len)
      ctx.stroke()
    }
  }
  const t = canvasTexture(c)
  t.wrapS = THREE.ClampToEdgeWrapping
  t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

/** Irregular sand drift (alpha) used to soften the paved road edges. */
export function createSandPatchTexture() {
  const S = 256
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const rand = mulberry32(5519)
  for (let i = 0; i < 22; i++) {
    const a = rand() * Math.PI * 2
    const d = rand() * 62
    softBlob(ctx, 128 + Math.cos(a) * d, 128 + Math.sin(a) * d * 0.7, 28 + rand() * 38, `rgba(201,166,112,${0.25 + rand() * 0.3})`)
  }
  softBlob(ctx, 128, 128, 100, 'rgba(203,169,116,0.5)')
  // speckles
  ctx.globalCompositeOperation = 'source-atop'
  for (let i = 0; i < 900; i++) {
    const l = 150 + Math.floor(rand() * 70)
    ctx.fillStyle = `rgba(${l},${l - 28},${l - 62},${0.2 + rand() * 0.3})`
    ctx.fillRect(rand() * S, rand() * S, 1 + rand() * 3, 1 + rand() * 3)
  }
  ctx.globalCompositeOperation = 'source-over'
  return canvasTexture(c)
}

/** Soft lens dirt / dust on scope glass. */
export function createLensDirtTexture() {
  const c = makeCanvas(256, 256)
  const ctx = c.getContext('2d')
  const rand = mulberry32(1002)
  for (let i = 0; i < 40; i++) {
    softBlob(ctx, rand() * 256, rand() * 256, 1 + rand() * 6, `rgba(255,255,255,${0.05 + rand() * 0.12})`)
  }
  const g = ctx.createRadialGradient(256, 20, 10, 256, 20, 230)
  g.addColorStop(0, 'rgba(255,255,255,0.25)')
  g.addColorStop(0.5, 'rgba(255,255,255,0.05)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  return canvasTexture(c)
}
