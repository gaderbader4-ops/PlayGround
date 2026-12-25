import * as THREE from 'three'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t) }
const rand = (a, b) => a + Math.random() * (b - a)

export const ENEMY_TYPES = {
  rifle: {
    name: 'مشاة الميليشيا', weapon: 'AK', hp: 80, speed: 2.55, scale: 1.0, radius: 0.38, score: 100,
    damage: 7, burst: 3, burstGap: 0.14, burstRest: 1.45, range: 32, idealMin: 7, idealMax: 15,
    hitBase: 0.4, hitFalloff: 0.011, headMult: 1.0,
  },
  runner: {
    name: 'مهاجم سريع', weapon: 'SMG', hp: 54, speed: 3.75, scale: 0.94, radius: 0.34, score: 130,
    damage: 5, burst: 4, burstGap: 0.085, burstRest: 1.1, range: 22, idealMin: 4, idealMax: 8,
    hitBase: 0.32, hitFalloff: 0.018, headMult: 1.0,
  },
  heavy: {
    name: 'حارس ثقيل', weapon: 'PKM', hp: 300, speed: 1.55, scale: 1.14, radius: 0.46, score: 260,
    damage: 11, burst: 6, burstGap: 0.105, burstRest: 1.8, range: 36, idealMin: 6, idealMax: 13,
    hitBase: 0.34, hitFalloff: 0.008, headMult: 0.62,
  },
  boss: {
    name: 'قائد الجحيم الأسود', weapon: 'RPD', hp: 760, speed: 1.65, scale: 1.28, radius: 0.5, score: 900,
    damage: 13, burst: 8, burstGap: 0.095, burstRest: 1.5, range: 44, idealMin: 6, idealMax: 14,
    hitBase: 0.38, hitFalloff: 0.0065, headMult: 0.7,
  },
}

const PALETTES = {
  rifle: { cloth: 0x4b5038, cloth2: 0x2c2f26, vest: 0x35352c, head: 0x1c1d1a, accent: 0xa52d20, metal: 0x1d1f21, skin: 0x9c7556, boot: 0x17140f, glass: 0x0c1012 },
  runner: { cloth: 0x6c5a42, cloth2: 0x3c3327, vest: 0x2f2a21, head: 0x28221c, accent: 0xb53223, metal: 0x1d1f21, skin: 0xa57e5c, boot: 0x1a1611, glass: 0x0c1012 },
  heavy: { cloth: 0x30342d, cloth2: 0x1c1e1a, vest: 0x232520, head: 0x1a1c19, accent: 0xab2b1d, metal: 0x26282c, skin: 0x8c6a50, boot: 0x12100d, glass: 0x090c0e },
  boss: { cloth: 0x241e1c, cloth2: 0x141110, vest: 0x1d1614, head: 0x211b18, accent: 0xc63a1f, metal: 0x322a24, skin: 0xcfc6b5, boot: 0x100e0c, glass: 0x0b0908 },
}

/* ---------------- shared geometry caches ---------------- */
const _geoCache = new Map()
function boxGeo(w, h, d) {
  const key = `b|${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`
  let g = _geoCache.get(key)
  if (!g) { g = new THREE.BoxGeometry(w, h, d); _geoCache.set(key, g) }
  return g
}
function segGeo(w, d, len) {
  const key = `s|${w.toFixed(3)}|${d.toFixed(3)}|${len.toFixed(2)}`
  let g = _geoCache.get(key)
  if (!g) { g = new THREE.BoxGeometry(w, len, d); _geoCache.set(key, g) }
  return g
}
function cylGeo(rTop, rBot, len, seg = 8) {
  const key = `c|${rTop.toFixed(3)}|${rBot.toFixed(3)}|${len.toFixed(3)}|${seg}`
  let g = _geoCache.get(key)
  if (!g) { g = new THREE.CylinderGeometry(rTop, rBot, len, seg); _geoCache.set(key, g) }
  return g
}
function sphereGeo(r, ws = 10, hs = 8, phiStart = 0, phiLen = Math.PI * 2, thStart = 0, thLen = Math.PI) {
  const key = `p|${r.toFixed(3)}|${ws}|${hs}|${phiStart.toFixed(2)}|${phiLen.toFixed(2)}|${thStart.toFixed(2)}|${thLen.toFixed(2)}`
  let g = _geoCache.get(key)
  if (!g) { g = new THREE.SphereGeometry(r, ws, hs, phiStart, phiLen, thStart, thLen); _geoCache.set(key, g) }
  return g
}

function addM(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  m.scale.set(sx, sy, sz)
  m.castShadow = true
  m.receiveShadow = true
  parent.add(m)
  return m
}
function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  return addM(parent, boxGeo(w, h, d), mat, x, y, z, rx, ry, rz)
}
const _sv1 = new THREE.Vector3()
const _sv2 = new THREE.Vector3()
const _sd = new THREE.Vector3()
const _sUp = new THREE.Vector3(0, 1, 0)
function seg(parent, a, b, w, d, mat) {
  _sv1.set(a[0], a[1], a[2])
  _sv2.set(b[0], b[1], b[2])
  _sd.subVectors(_sv2, _sv1)
  const len = _sd.length()
  const mesh = new THREE.Mesh(segGeo(w, d, len), mat)
  mesh.position.copy(_sv1).addScaledVector(_sd, 0.5)
  mesh.quaternion.setFromUnitVectors(_sUp, _sd.normalize())
  mesh.castShadow = true
  parent.add(mesh)
  return mesh
}

function createEnemyModel(typeKey, cfg) {
  const pal = PALETTES[typeKey]
  const mats = {}
  const flashMats = []
  for (const [k, hex] of Object.entries(pal)) {
    const m = new THREE.MeshStandardMaterial({
      color: hex,
      roughness: k === 'metal' ? 0.48 : k === 'skin' ? 0.78 : k === 'glass' ? 0.2 : 0.92,
      metalness: k === 'metal' ? 0.65 : k === 'glass' ? 0.6 : 0.04,
      envMapIntensity: 0.32,
    })
    if (['cloth', 'cloth2', 'vest', 'head', 'skin'].includes(k)) {
      m.emissive = new THREE.Color(0xff5a2e)
      m.emissiveIntensity = 0
      flashMats.push(m)
    }
    mats[k] = m
  }
  const group = new THREE.Group()
  group.rotation.order = 'YXZ'

  // ---------------- legs ----------------
  const buildLeg = (sx) => {
    const leg = new THREE.Group()
    leg.position.set(sx * 0.115, 0.96, 0)
    group.add(leg)
    addBox(leg, 0.172, 0.46, 0.2, mats.cloth, 0, -0.23, 0)
    addBox(leg, 0.142, 0.42, 0.17, mats.cloth2, 0, -0.63, 0.004)
    addBox(leg, 0.16, 0.13, 0.3, mats.boot, 0, -0.895, 0.055)
    if (typeKey === 'heavy' || typeKey === 'boss') {
      addBox(leg, 0.185, 0.17, 0.21, mats.vest, 0, -0.42, 0.035)
      if (typeKey === 'boss') addBox(leg, 0.19, 0.06, 0.215, mats.accent, 0, -0.45, 0.04)
    }
    return leg
  }
  const legL = buildLeg(-1)
  const legR = buildLeg(1)

  // ---------------- body ----------------
  const body = new THREE.Group()
  group.add(body)

  addBox(body, 0.4, 0.2, 0.26, mats.cloth2, 0, 1.03, 0)
  addBox(body, 0.46, 0.12, 0.29, mats.cloth2, 0, 1.12, 0)
  addBox(body, 0.44, 0.54, 0.27, mats.cloth, 0, 1.37, 0)
  addBox(body, 0.5, 0.42, 0.33, mats.vest, 0, 1.37, 0.005)
  for (const x of [-0.15, 0, 0.15]) {
    addBox(body, 0.115, 0.15, 0.075, mats.vest, x, 1.245, 0.19)
    addBox(body, 0.118, 0.026, 0.08, mats.cloth2, x, 1.305, 0.192)
  }
  if (typeKey === 'rifle' || typeKey === 'heavy') {
    addBox(body, 0.2, 0.1, 0.045, mats.accent, 0, 1.47, 0.19)
  }
  if (typeKey === 'runner') {
    // cross-body sash
    addBox(body, 0.075, 0.62, 0.02, mats.accent, 0, 1.38, 0.182, 0, 0, 0.62)
    addBox(body, 0.26, 0.3, 0.12, mats.cloth2, 0, 1.36, -0.19)
  } else {
    // pack
    addBox(body, 0.3, 0.36, 0.16, mats.cloth2, 0, 1.38, -0.21)
    addM(body, cylGeo(0.062, 0.062, 0.33, 8), mats.cloth, 0, 1.59, -0.2, 0, 0, Math.PI / 2)
    addBox(body, 0.24, 0.1, 0.06, mats.cloth2, 0, 1.23, -0.29)
  }
  if (typeKey === 'heavy' || typeKey === 'boss') {
    // heavy collar + shoulder armour
    addBox(body, 0.56, 0.12, 0.3, mats.vest, 0, 1.57, 0)
    for (const sx of [-1, 1]) {
      addBox(body, 0.2, 0.14, 0.3, mats.vest, sx * 0.3, 1.59, 0, 0, 0, sx * -0.18)
      addBox(body, 0.17, 0.055, 0.27, mats.accent, sx * 0.31, 1.66, 0, 0, 0, sx * -0.18)
    }
    addBox(body, 0.32, 0.2, 0.05, mats.metal, 0, 1.44, 0.185)
  }
  if (typeKey === 'boss') {
    // cape + gold chest sigil
    addBox(body, 0.58, 0.98, 0.04, mats.cloth2, 0, 1.04, -0.2, 0.16)
    addBox(body, 0.6, 0.08, 0.045, mats.accent, 0, 0.57, -0.29, 0.16)
    addBox(body, 0.06, 0.18, 0.03, mats.accent, 0, 1.44, 0.215)
    addBox(body, 0.18, 0.06, 0.03, mats.accent, 0, 1.47, 0.215)
    for (const sx of [-1, 1]) {
      addM(body, cylGeo(0.035, 0.06, 0.16, 6), mats.metal, sx * 0.16, 1.82, 0.0, 0, 0, sx * -0.35)
    }
  }

  // ---------------- head ----------------
  const head = new THREE.Group()
  head.position.set(0, 1.66, 0)
  body.add(head)
  addM(head, cylGeo(0.072, 0.088, 0.11, 8), mats.cloth2, 0, 0.02, 0)
  addM(head, sphereGeo(0.132, 10, 8), typeKey === 'boss' ? mats.head : mats.head, 0, 0.14, 0.005, 0, 0, 0, 1, 1.1, 1.02)
  if (typeKey !== 'boss') {
    addBox(head, 0.175, 0.058, 0.03, mats.skin, 0, 0.16, 0.125)
    addBox(head, 0.03, 0.02, 0.02, mats.head, -0.052, 0.164, 0.142)
    addBox(head, 0.03, 0.02, 0.02, mats.head, 0.052, 0.164, 0.142)
    addM(head, cylGeo(0.135, 0.158, 0.12, 9), mats.cloth2, 0, 0.035, 0.0)
  }
  if (typeKey === 'rifle') {
    addM(head, cylGeo(0.14, 0.142, 0.05, 10), mats.accent, 0, 0.205, 0.005, 0.06)
    addBox(head, 0.075, 0.23, 0.022, mats.accent, 0.045, 0.07, -0.14, 0.3, 0, 0.14)
  } else if (typeKey === 'runner') {
    addM(head, cylGeo(0.115, 0.158, 0.06, 10), mats.accent, 0.012, 0.255, -0.005, 0.05, 0, 0.13)
  } else if (typeKey === 'heavy') {
    addM(head, sphereGeo(0.165, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mats.metal, 0, 0.2, 0.0, 0, 0, 0, 1, 0.95, 1.06)
    addM(head, cylGeo(0.168, 0.178, 0.045, 10), mats.vest, 0, 0.205, 0.0, 0, 0, 0, 1, 1, 1.06)
    addBox(head, 0.22, 0.14, 0.035, mats.glass, 0, 0.125, 0.122)
    addBox(head, 0.2, 0.02, 0.04, mats.metal, 0, 0.19, 0.128)
    addBox(head, 0.14, 0.02, 0.02, mats.accent, 0, 0.135, 0.142)
  } else if (typeKey === 'boss') {
    // hood + pale skull mask
    addM(head, cylGeo(0.09, 0.19, 0.27, 8), mats.cloth2, 0, 0.23, -0.02, 0.08)
    addBox(head, 0.195, 0.22, 0.06, mats.skin, 0, 0.135, 0.105)
    addBox(head, 0.06, 0.062, 0.03, mats.cloth2, -0.05, 0.155, 0.135)
    addBox(head, 0.06, 0.062, 0.03, mats.cloth2, 0.05, 0.155, 0.135)
    addBox(head, 0.03, 0.02, 0.02, mats.accent, -0.05, 0.155, 0.148)
    addBox(head, 0.03, 0.02, 0.02, mats.accent, 0.05, 0.155, 0.148)
    addBox(head, 0.11, 0.02, 0.02, mats.cloth2, 0, 0.06, 0.138)
  }

  // ---------------- arms + weapon ----------------
  const rs = [0.29, 1.54, 0.0], re = [0.36, 1.2, 0.1], rh = [0.12, 1.26, 0.3]
  const ls = [-0.29, 1.54, 0.0], le = [-0.34, 1.22, 0.2], lh = [-0.04, 1.3, 0.5]
  seg(body, rs, re, 0.135, 0.155, mats.cloth)
  seg(body, re, rh, 0.115, 0.13, mats.cloth2)
  seg(body, ls, le, 0.135, 0.155, mats.cloth)
  seg(body, le, lh, 0.115, 0.13, mats.cloth2)
  addBox(body, 0.105, 0.115, 0.115, mats.head, rh[0] - 0.02, rh[1] - 0.035, rh[2])
  addBox(body, 0.105, 0.105, 0.11, mats.head, lh[0] - 0.02, lh[1] - 0.02, lh[2] + 0.01)
  // red armband on left upper arm
  const am = [(ls[0] + le[0]) / 2, (ls[1] + le[1]) / 2 + 0.04, (ls[2] + le[2]) / 2]
  addBox(body, 0.152, 0.075, 0.17, mats.accent, am[0], am[1], am[2], 0.25, 0, 0.12)

  const rig = new THREE.Group()
  body.add(rig)
  let muzzle
  if (typeKey === 'heavy' || typeKey === 'boss') {
    // light machine gun
    addBox(rig, 0.085, 0.125, 0.62, mats.metal, 0.08, 1.28, 0.36)
    addM(rig, cylGeo(0.03, 0.03, 0.62, 8), mats.metal, 0.08, 1.3, 0.86, Math.PI / 2)
    addM(rig, cylGeo(0.044, 0.044, 0.09, 8), mats.metal, 0.08, 1.3, 1.14, Math.PI / 2)
    addM(rig, cylGeo(0.13, 0.13, 0.09, 12), mats.metal, 0.19, 1.22, 0.4, 0, 0, Math.PI / 2)
    addBox(rig, 0.05, 0.13, 0.26, mats.cloth2, 0.08, 1.22, -0.02, 0.08)
    addBox(rig, 0.07, 0.16, 0.09, mats.metal, 0.08, 1.14, 0.4)
    addBox(rig, 0.04, 0.02, 0.5, mats.cloth2, 0.08, 1.345, 0.82)
    muzzle = [0.08, 1.3, 1.2]
  } else if (typeKey === 'runner') {
    // compact SMG
    addBox(rig, 0.052, 0.085, 0.32, mats.metal, 0.08, 1.26, 0.3)
    addM(rig, cylGeo(0.016, 0.016, 0.17, 7), mats.metal, 0.08, 1.27, 0.54, Math.PI / 2)
    addBox(rig, 0.036, 0.23, 0.05, mats.metal, 0.08, 1.125, 0.31, 0.16)
    addBox(rig, 0.04, 0.1, 0.17, mats.metal, 0.08, 1.22, 0.07)
    addBox(rig, 0.04, 0.07, 0.05, mats.cloth2, 0.08, 1.18, 0.26, -0.25)
    muzzle = [0.08, 1.27, 0.63]
  } else {
    // rifle
    addBox(rig, 0.055, 0.09, 0.46, mats.metal, 0.08, 1.26, 0.32)
    addM(rig, cylGeo(0.02, 0.02, 0.34, 7), mats.metal, 0.08, 1.275, 0.7, Math.PI / 2)
    addM(rig, cylGeo(0.028, 0.028, 0.07, 7), mats.metal, 0.08, 1.275, 0.87, Math.PI / 2)
    addBox(rig, 0.05, 0.11, 0.2, mats.cloth2, 0.08, 1.2, 0.02, 0.06)
    addBox(rig, 0.04, 0.17, 0.06, mats.metal, 0.08, 1.13, 0.36, 0.26)
    addBox(rig, 0.04, 0.05, 0.2, mats.cloth2, 0.08, 1.31, 0.5)
    muzzle = [0.08, 1.275, 0.92]
  }

  return { group, body, legL, legR, flashMats, mats, ownMats: Object.values(mats), muzzle }
}

/* ---------------- hp bars ---------------- */
const barBgMat = new THREE.MeshBasicMaterial({ color: 0x080806, transparent: true, opacity: 0.7, depthWrite: false })
const barFillMats = {
  rifle: new THREE.MeshBasicMaterial({ color: 0xff6a45, depthWrite: false }),
  runner: new THREE.MeshBasicMaterial({ color: 0xff8a4a, depthWrite: false }),
  heavy: new THREE.MeshBasicMaterial({ color: 0xff8a26, depthWrite: false }),
  boss: new THREE.MeshBasicMaterial({ color: 0xff3d26, depthWrite: false }),
}
let _barGeo = null
function makeBar(typeKey) {
  if (!_barGeo) _barGeo = new THREE.BoxGeometry(1, 1, 1)
  const g = new THREE.Group()
  const bg = new THREE.Mesh(_barGeo, barBgMat)
  bg.scale.set(0.64, 0.075, 0.001)
  g.add(bg)
  const fill = new THREE.Mesh(_barGeo, barFillMats[typeKey])
  fill.scale.set(0.56, 0.045, 0.001)
  fill.position.set(0, 0, 0.002)
  g.add(fill)
  g.userData.fill = fill
  g.renderOrder = 30
  return g
}

/* ---------------- pickups ---------------- */
const pickupMats = {
  ammo: new THREE.MeshStandardMaterial({ color: 0x545f3e, roughness: 0.65, metalness: 0.35, envMapIntensity: 0.5 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd6a44a, roughness: 0.35, metalness: 0.8, envMapIntensity: 0.9 }),
  white: new THREE.MeshStandardMaterial({ color: 0xe6dfd0, roughness: 0.7, metalness: 0.05, envMapIntensity: 0.4 }),
  green: new THREE.MeshStandardMaterial({ color: 0x2f8f52, roughness: 0.6, metalness: 0.1, envMapIntensity: 0.4 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x1b1d18, roughness: 0.6, metalness: 0.5, envMapIntensity: 0.4 }),
}
let _glowMatCache = null

export function buildPickupMesh(type, glowTexture = null) {
  const g = new THREE.Group()
  if (type === 'ammo') {
    const b = addM(g, boxGeo(0.4, 0.24, 0.27), pickupMats.ammo, 0, 0, 0)
    b.receiveShadow = false
    addM(g, boxGeo(0.42, 0.05, 0.29), pickupMats.dark, 0, 0.12, 0)
    addM(g, boxGeo(0.3, 0.04, 0.07), pickupMats.brass, 0, 0.15, 0.02)
    addM(g, boxGeo(0.09, 0.11, 0.28), pickupMats.brass, 0.09, 0.02, 0.002)
    addM(g, boxGeo(0.09, 0.11, 0.28), pickupMats.brass, -0.09, 0.02, 0.002)
  } else if (type === 'med') {
    addM(g, boxGeo(0.36, 0.26, 0.26), pickupMats.white, 0, 0, 0)
    addM(g, boxGeo(0.2, 0.06, 0.03), pickupMats.green, 0, 0, 0.14)
    addM(g, boxGeo(0.06, 0.2, 0.03), pickupMats.green, 0, 0, 0.14)
    addM(g, boxGeo(0.38, 0.045, 0.28), pickupMats.dark, 0, 0.09, 0)
  } else {
    addM(g, sphereGeo(0.115, 10, 8), pickupMats.dark, 0, 0, 0)
    addM(g, cylGeo(0.045, 0.05, 0.07, 8), pickupMats.brass, 0, 0.15, 0)
    addM(g, boxGeo(0.05, 0.07, 0.02), pickupMats.brass, 0.07, 0.15, 0)
  }
  if (!_glowMatCache) _glowMatCache = {}
  const color = type === 'med' ? 0x7dffa8 : type === 'ammo' ? 0xffc76a : 0xff9a55
  if (!_glowMatCache[type]) {
    _glowMatCache[type] = new THREE.SpriteMaterial({ map: glowTexture, color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false })
  } else if (glowTexture && _glowMatCache[type].map !== glowTexture) {
    _glowMatCache[type].map = glowTexture
    _glowMatCache[type].needsUpdate = true
  }
  const glow = new THREE.Sprite(_glowMatCache[type])
  glow.scale.set(1.15, 1.15, 1)
  glow.position.y = 0.02
  g.add(glow)
  return g
}

/* ================================================================== */
/*  Enemy                                                              */
/* ================================================================== */

let NEXT_ID = 1

class Enemy {
  constructor(mgr, typeKey, sp) {
    this.mgr = mgr
    this.typeKey = typeKey
    this.cfg = ENEMY_TYPES[typeKey]
    this.id = NEXT_ID++
    this.hp = this.cfg.hp
    this.maxHp = this.cfg.hp
    this.scale = this.cfg.scale
    this.radius = this.cfg.radius
    this.waypoints = (sp.ways || []).map((w) => ({ x: w[0], z: w[1] }))
    this.wpIndex = 0
    this.state = 'active'
    this.speed = this.cfg.speed * (0.92 + Math.random() * 0.16)
    this.yaw = Math.atan2(-sp.x, -sp.z)
    this.walkPhase = Math.random() * 10
    this.moveAmt = 0
    this.hitFlash = 0
    this.flashActive = false
    this.hitStun = 0
    this.los = false
    this.losTimer = Math.random() * 0.14
    this.dist = 99
    this.burstLeft = 0
    this.burstTimer = 0
    this.fireCooldown = 0.7 + Math.random() * 1.1
    this.strafeDir = Math.random() < 0.5 ? -1 : 1
    this.strafeTimer = 1.2 + Math.random() * 2.0
    this.deadT = 0
    this.fallRoll = (Math.random() - 0.5) * 0.5
    this.removed = false
    this._probe = { x: 0, z: 0 }

    const built = createEnemyModel(typeKey, this.cfg)
    this.group = built.group
    this.body = built.body
    this.legL = built.legL
    this.legR = built.legR
    this.flashMats = built.flashMats
    this.ownMats = built.ownMats
    this.muzzleLocal = built.muzzle
    this.pos = this.group.position
    this.pos.set(sp.x, 0, sp.z)
    this.group.rotation.y = this.yaw
    this.group.scale.setScalar(this.scale)
    mgr.scene.add(this.group)

    this.bar = makeBar(typeKey)
    this.barFill = this.bar.userData.fill
    this.bar.visible = typeKey === 'heavy' || typeKey === 'boss'
    mgr.scene.add(this.bar)
  }

  /** Ray-sphere tests against head / chest / hips / legs. Returns nearest hit or null. */
  rayHit(origin, dir, maxDist) {
    const s = this.scale
    const px = this.pos.x, py = this.pos.y, pz = this.pos.z
    const zones = [
      ['head', py + 1.8 * s, 0.2 * s],
      ['chest', py + 1.33 * s, 0.37 * s],
      ['hips', py + 0.97 * s, 0.3 * s],
      ['legs', py + 0.5 * s, 0.27 * s],
    ]
    let best = null
    for (const [zone, cy, r] of zones) {
      const ox = origin.x - px, oy = origin.y - cy, oz = origin.z - pz
      const t = -(ox * dir.x + oy * dir.y + oz * dir.z)
      if (t < 0 || t > maxDist) continue
      const d2 = ox * ox + oy * oy + oz * oz - t * t
      if (d2 > r * r) continue
      const th = t - Math.sqrt(Math.max(0, r * r - d2))
      if (th < 0) continue
      if (!best || th < best.t) {
        best = {
          enemy: this,
          t: th,
          zone,
          point: new THREE.Vector3(origin.x + dir.x * th, origin.y + dir.y * th, origin.z + dir.z * th),
        }
      }
    }
    return best
  }

  takeDamage(amount, opts = {}) {
    if (this.state !== 'active') return null
    const head = opts.zone === 'head'
    const mult = head ? this.cfg.headMult : 1
    const dmg = amount * mult
    this.hp -= dmg
    this.hitFlash = 0.13
    this.flashActive = true
    for (const m of this.flashMats) m.emissiveIntensity = 1.6
    this.hitStun = Math.max(this.hitStun, head || this.typeKey === 'runner' ? 0.15 : 0.07)
    if (this.hp <= 0) {
      this.die(opts)
      return { killed: true, headshot: head, damage: dmg, type: this.typeKey, enemy: this }
    }
    return { killed: false, headshot: head, damage: dmg, type: this.typeKey, enemy: this }
  }

  die(opts = {}) {
    this.state = 'dying'
    this.deadT = 0
    this.burstLeft = 0
    this.los = false
    this.bar.visible = false
    for (const m of this.flashMats) m.emissiveIntensity = 0
    this.mgr.onKill(this, opts)
  }

  remove() {
    if (this.removed) return
    this.removed = true
    this.mgr.scene.remove(this.group)
    this.mgr.scene.remove(this.bar)
    for (const m of this.ownMats) m.dispose()
  }

  steer(dx, dz) {
    const world = this.mgr.world
    const r = this.radius + 0.05
    const p = this._probe
    const test = (ax, az, dist) => {
      p.x = this.pos.x + ax * dist
      p.z = this.pos.z + az * dist
      world.resolveCircle(p, r)
      return Math.hypot(p.x - (this.pos.x + ax * dist), p.z - (this.pos.z + az * dist))
    }
    const first = test(dx, dz, 1.45)
    if (first < 0.05) return [dx, dz, 1]
    let bestScore = -1e9
    let bestX = dx, bestZ = dz
    const base = Math.atan2(dx, dz)
    for (const off of [0.5, -0.5, 0.95, -0.95, 1.45, -1.45, 2.05, -2.05]) {
      const a = base + off
      const ax = Math.sin(a), az = Math.cos(a)
      const d1 = test(ax, az, 1.45)
      const d0 = test(ax, az, 0.75)
      const score = Math.cos(off) * 1.3 - d1 * 2.2 - d0 * 0.9
      if (score > bestScore) { bestScore = score; bestX = ax; bestZ = az }
    }
    return [bestX, bestZ, bestScore]
  }

  update(dt, player, camera) {
    if (this.state === 'dying') {
      this.deadT += dt
      const fall = smooth(Math.min(1, this.deadT / 0.5))
      this.group.rotation.x = -1.42 * fall
      this.group.rotation.z = this.fallRoll * fall
      if (this.deadT > 2.0) this.pos.y -= dt * 0.6
      if (this.deadT > 3.0) this.remove()
      return
    }
    if (this.removed) return

    // hit flash decay
    if (this.flashActive) {
      this.hitFlash -= dt
      const k = Math.max(0, this.hitFlash / 0.13)
      for (const m of this.flashMats) m.emissiveIntensity = k * 1.6
      if (this.hitFlash <= 0) {
        this.flashActive = false
        for (const m of this.flashMats) m.emissiveIntensity = 0
      }
    }
    this.hitStun = Math.max(0, this.hitStun - dt)

    const cfg = this.cfg
    const world = this.mgr.world
    const dx = player.pos.x - this.pos.x
    const dz = player.pos.z - this.pos.z
    this.dist = Math.hypot(dx, dz)

    this.losTimer -= dt
    if (this.losTimer <= 0) {
      this.losTimer = 0.12 + Math.random() * 0.07
      const eyeY = 1.6 * this.scale
      const targetY = player.pos.y + 1.18 - player.crouchT * 0.38
      this.los = player.alive && !world.lineBlocked(this.pos.x, eyeY, this.pos.z, player.pos.x, targetY, player.pos.z)
    }

    // ---------------- decide movement ----------------
    let moveX = 0, moveZ = 0
    let faceX = dx / (this.dist || 1), faceZ = dz / (this.dist || 1)
    let speedMul = 1
    let inCombat = false
    if (this.wpIndex < this.waypoints.length) {
      const wp = this.waypoints[this.wpIndex]
      const wx = wp.x - this.pos.x, wz = wp.z - this.pos.z
      const wd = Math.hypot(wx, wz)
      if (wd < 0.85) {
        this.wpIndex++
      } else {
        moveX = wx / wd; moveZ = wz / wd
        faceX = moveX; faceZ = moveZ
      }
    }
    if (this.wpIndex >= this.waypoints.length) {
      inCombat = true
      const toPX = dx / (this.dist || 1), toPZ = dz / (this.dist || 1)
      faceX = toPX; faceZ = toPZ
      if (this.typeKey === 'runner') {
        if (this.dist > cfg.idealMin) { moveX = toPX; moveZ = toPZ }
        else if (this.dist < 3.2) { moveX = -toPX; moveZ = -toPZ; speedMul = 0.8 }
        else { moveX = -toPZ * this.strafeDir; moveZ = toPX * this.strafeDir; speedMul = 0.6 }
      } else if (!this.los || this.dist > cfg.idealMax) {
        moveX = toPX; moveZ = toPZ
      } else if (this.dist < cfg.idealMin) {
        moveX = -toPX; moveZ = -toPZ; speedMul = 0.65
      } else {
        moveX = -toPZ * this.strafeDir; moveZ = toPX * this.strafeDir; speedMul = 0.5
      }
      this.strafeTimer -= dt
      if (this.strafeTimer <= 0) {
        this.strafeTimer = 1.4 + Math.random() * 2.2
        this.strafeDir = Math.random() < 0.5 ? -1 : 1
      }
    }
    if (this.hitStun > 0) { moveX = 0; moveZ = 0 }

    // ---------------- separation + steering + move ----------------
    let moving = false
    if (moveX !== 0 || moveZ !== 0) {
      let sx = 0, sz = 0
      for (const o of this.mgr.enemies) {
        if (o === this || o.state !== 'active') continue
        const ox = this.pos.x - o.pos.x, oz = this.pos.z - o.pos.z
        const d2 = ox * ox + oz * oz
        const minD = this.radius + o.radius + 0.45
        if (d2 > 0.0004 && d2 < minD * minD) {
          const d = Math.sqrt(d2)
          const push = ((minD - d) / minD) * 1.5
          sx += (ox / d) * push
          sz += (oz / d) * push
        }
      }
      moveX += sx; moveZ += sz
      let ml = Math.hypot(moveX, moveZ)
      if (ml < 0.001) { moveX = 0; moveZ = 0 }
      else {
        moveX /= ml; moveZ /= ml
        const [sdx, sdz] = this.steer(moveX, moveZ)
        const sp = this.speed * speedMul * (this.burstLeft > 0 ? 0.72 : 1)
        this.pos.x += sdx * sp * dt
        this.pos.z += sdz * sp * dt
        world.resolveCircle(this.pos, this.radius)
        moving = true
      }
    }
    // world bounds (generous, covers spawn alleys + gate)
    this.pos.x = clamp(this.pos.x, -18.4, 18.4)
    this.pos.z = clamp(this.pos.z, -28.6, 18.4)

    // do not stand inside the player
    if (this.dist < this.radius + 0.55 && this.dist > 0.001) {
      const push = (this.radius + 0.55 - this.dist)
      this.pos.x -= (dx / this.dist) * push
      this.pos.z -= (dz / this.dist) * push
    }

    this.moveAmt += ((moving ? 1 : 0) - this.moveAmt) * Math.min(1, dt * 9)

    // ---------------- facing ----------------
    const targetYaw = Math.atan2(faceX, faceZ)
    let dyaw = targetYaw - this.yaw
    dyaw = Math.atan2(Math.sin(dyaw), Math.cos(dyaw))
    this.yaw += dyaw * Math.min(1, dt * 7)
    this.group.rotation.y = this.yaw

    // ---------------- animation ----------------
    this.walkPhase += dt * (5.0 + this.speed * this.moveAmt) * this.moveAmt * 1.25
    const swing = Math.sin(this.walkPhase) * 0.62 * this.moveAmt
    this.legL.rotation.x = swing
    this.legR.rotation.x = -swing
    this.body.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.028 * this.moveAmt
    // slight aiming bob while firing
    if (this.burstLeft > 0) this.body.rotation.x = (Math.random() - 0.5) * 0.012

    // ---------------- shooting ----------------
    this.fireCooldown -= dt
    if (this.burstLeft > 0) {
      this.burstTimer -= dt
      if (this.burstTimer <= 0) {
        this.burstTimer = cfg.burstGap
        this.burstLeft--
        if (this.los && player.alive) this.mgr.enemyShoot(this, player)
        if (this.burstLeft === 0) this.fireCooldown = cfg.burstRest * (0.8 + Math.random() * 0.45)
      }
    } else if (inCombat && this.los && player.alive && this.hitStun <= 0 && this.dist < cfg.range && this.fireCooldown <= 0) {
      this.burstLeft = cfg.burst
      this.burstTimer = 0
      this.fireCooldown = 0.2
    }

    // ---------------- health bar ----------------
    const showBar = this.typeKey === 'heavy' || this.typeKey === 'boss' || this.hp < this.maxHp
    if (showBar) {
      this.bar.visible = true
      this.bar.position.set(this.pos.x, this.pos.y + 2.18 * this.scale, this.pos.z)
      this.bar.quaternion.copy(camera.quaternion)
      const bs = Math.sqrt(this.scale)
      this.bar.scale.setScalar(bs)
      const ratio = clamp(this.hp / this.maxHp, 0, 1)
      this.barFill.scale.x = Math.max(0.0001, 0.56 * ratio)
      this.barFill.position.x = -0.28 * (1 - ratio)
    } else if (this.bar.visible) {
      this.bar.visible = false
    }
  }
}

/* ================================================================== */
/*  Manager                                                            */
/* ================================================================== */

export class EnemyManager {
  constructor(scene, world, audio, effects, hooks = {}) {
    this.scene = scene
    this.world = world
    this.audio = audio
    this.effects = effects
    this.hooks = hooks
    this.enemies = []
    this.pickups = []
    this.time = 0
    this.onEnemyKilled = null
  }

  reset() {
    for (const e of this.enemies) e.remove()
    this.enemies.length = 0
    for (const p of this.pickups) this.scene.remove(p.mesh)
    this.pickups.length = 0
  }

  spawn(typeKey, spawnPoint) {
    const e = new Enemy(this, typeKey, spawnPoint)
    this.enemies.push(e)
    return e
  }

  get aliveCount() {
    let n = 0
    for (const e of this.enemies) if (e.state === 'active' && !e.removed) n++
    return n
  }

  raycast(origin, dir, maxDist) {
    let best = null
    for (const e of this.enemies) {
      if (e.state !== 'active' || e.removed) continue
      const hit = e.rayHit(origin, dir, maxDist)
      if (hit && (!best || hit.t < best.t)) best = hit
    }
    return best
  }

  damageInRadius(x, z, radius, damage, source) {
    const hits = []
    for (const e of this.enemies) {
      if (e.state !== 'active' || e.removed) continue
      const d = Math.hypot(e.pos.x - x, e.pos.z - z)
      if (d > radius + e.radius) continue
      const falloff = clamp(1 - (d / (radius + e.radius)) * 0.75, 0.2, 1)
      const res = e.takeDamage(damage * falloff, { zone: 'body', source, explosion: true })
      if (res) hits.push(res)
    }
    return hits
  }

  onKill(enemy, opts) {
    this.onEnemyKilled?.(enemy, opts)
    // dust poof at the body
    this.effects.dustImpact(enemy.pos.x, 0.25, enemy.pos.z, 0, 1, 0, 0x9c8a71)
    if (opts && opts.noDrop) return
    // roll drops
    const drops = []
    const tk = enemy.typeKey
    if (tk === 'boss') {
      drops.push('ammo', 'med', 'grenade')
    } else if (tk === 'heavy') {
      drops.push('ammo')
      if (Math.random() < 0.65) drops.push('med')
      if (Math.random() < 0.25) drops.push('grenade')
    } else if (tk === 'runner') {
      if (Math.random() < 0.3) drops.push('ammo')
      if (Math.random() < 0.13) drops.push('med')
      if (Math.random() < 0.04) drops.push('grenade')
    } else {
      if (Math.random() < 0.42) drops.push('ammo')
      if (Math.random() < 0.17) drops.push('med')
      if (Math.random() < 0.05) drops.push('grenade')
    }
    drops.forEach((type, i) => {
      const ang = Math.random() * Math.PI * 2
      const r = 0.4 + Math.random() * 0.9 + i * 0.25
      let px = enemy.pos.x + Math.cos(ang) * r
      let pz = enemy.pos.z + Math.sin(ang) * r
      px = clamp(px, -18, 18)
      pz = clamp(pz, -28, 18)
      this.spawnPickup(type, px, pz)
    })
  }

  spawnPickup(type, x, z) {
    const mesh = buildPickupMesh(type, this.effects?.px?.glow || null)
    mesh.position.set(x, 0.32, z)
    mesh.scale.setScalar(1.15)
    mesh.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false } })
    this.scene.add(mesh)
    this.pickups.push({ type, mesh, x, z, life: 28, phase: Math.random() * 6, baseY: 0.36 })
  }

  enemyShoot(enemy, player) {
    const cfg = enemy.cfg
    const s = enemy.scale
    const sn = Math.sin(enemy.yaw), cs = Math.cos(enemy.yaw)
    const ml = enemy.muzzleLocal
    const from = new THREE.Vector3(
      enemy.pos.x + sn * ml[2] * s + cs * ml[0] * s,
      enemy.pos.y + ml[1] * s,
      enemy.pos.z + cs * ml[2] * s - sn * ml[0] * s,
    )
    const target = new THREE.Vector3(player.pos.x, player.pos.y + 1.22 - player.crouchT * 0.42, player.pos.z)
    const shotDir = new THREE.Vector3().subVectors(target, from).normalize()
    const right = new THREE.Vector3().crossVectors(shotDir, _sUp).normalize()
    if (right.lengthSq() < 0.01) right.set(1, 0, 0)
    const up = new THREE.Vector3().crossVectors(right, shotDir).normalize()

    let chance = Math.max(0.06, cfg.hitBase - Math.max(0, enemy.dist - 5) * cfg.hitFalloff)
    if (player.crouching) chance *= 0.8
    if (player.speed2D > 5.5) chance *= 0.68
    else if (player.speed2D > 1.5) chance *= 0.84
    chance = Math.min(0.62, chance)
    const hit = Math.random() < chance

    const end = target.clone()
    if (hit) {
      end.addScaledVector(right, rand(-0.22, 0.22)).addScaledVector(up, rand(-0.2, 0.28))
    } else {
      const side = Math.random() < 0.5 ? -1 : 1
      end.addScaledVector(right, side * rand(0.45, 1.35)).addScaledVector(up, rand(-0.5, 0.75))
    }

    this.effects.tracer(from, end, 0xffbe6e, 0.075, 0.8)
    if (Math.random() < 0.65) this.effects.flash(from.x, from.y, from.z, 0xffa24a, 24, 0.06, 9)

    // audio with stereo pan
    const dx = enemy.pos.x - player.pos.x, dz = enemy.pos.z - player.pos.z
    const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw)
    const pan = clamp(((dx * rx + dz * rz) / (Math.hypot(dx, dz) || 1)) * 0.8, -0.85, 0.85)
    const dist = Math.hypot(dx, dz)
    this.audio.gunshot(cfg.weapon === 'SMG' ? 'pistol' : 'rifle', { dist, pan, enemy: true })

    if (hit) {
      player.damage(cfg.damage, enemy.pos.x, enemy.pos.z)
    } else if (dist < 28 && Math.random() < 0.4) {
      this.audio.bulletWhiz(clamp(pan + rand(-0.3, 0.3), -1, 1))
    }
  }

  update(dt, player, camera) {
    this.time += dt
    for (const e of this.enemies) e.update(dt, player, camera)
    // cull removed enemies
    if (this.enemies.some((e) => e.removed)) {
      let w = 0
      for (let i = 0; i < this.enemies.length; i++) {
        if (!this.enemies[i].removed) this.enemies[w++] = this.enemies[i]
      }
      this.enemies.length = w
    }
    // pickups
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i]
      p.life -= dt
      const m = p.mesh
      m.position.set(p.x, p.baseY + Math.sin(this.time * 2.6 + p.phase) * 0.07, p.z)
      m.rotation.y += dt * 1.6
      const fade = p.life < 4 ? (Math.sin(this.time * 11 + p.phase) > 0 ? 1 : 0.25) : 1
      m.scale.setScalar(1.15 * (p.life < 1 ? Math.max(0.2, p.life) : 1) * fade)
      const dx = player.pos.x - p.x, dz = player.pos.z - p.z
      if (p.life > 0 && player.alive && dx * dx + dz * dz < 1.45 * 1.45) {
        const consumed = this.hooks.collectPickup?.(p.type, p)
        if (consumed) {
          this.audio.pickup()
          this.effects.sparks(p.x, 0.4, p.z, 0, 1, 0, 5, p.type === 'med' ? 0x8dffb0 : 0xffc56a)
          this.scene.remove(m)
          this.pickups.splice(i, 1)
          continue
        }
      }
      if (p.life <= 0) {
        this.scene.remove(m)
        this.pickups.splice(i, 1)
      }
    }
  }
}
