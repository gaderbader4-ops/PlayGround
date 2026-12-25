import * as THREE from 'three'
import { addMesh, box, cylBetween, collectShootables } from './common.js'
import { mulberry32 } from '../textures.js'

const bagGeoCache = {}
function bagGeo(sx = 0.35, sy = 0.17, sz = 0.23) {
  const key = `${sx.toFixed(2)}|${sy.toFixed(2)}|${sz.toFixed(2)}`
  if (!bagGeoCache[key]) {
    const g = new THREE.SphereGeometry(1, 9, 6)
    g.scale(sx, sy, sz)
    bagGeoCache[key] = g
  }
  return bagGeoCache[key]
}

/* ------------------------------------------------------------------ */
/*  Sandbags                                                           */
/* ------------------------------------------------------------------ */

export function buildSandbagWall(ctx, x, z, rot = 0, cols = 4, rows = 2, opts = {}) {
  const { mats } = ctx.mat
  const rand = mulberry32((opts.seed || 3) * 977 + 11)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const step = 0.6
  for (let r = 0; r < rows; r++) {
    const n = r === rows - 1 && cols > 2 && opts.ragged ? cols - 1 : cols
    for (let c = 0; c < n; c++) {
      const lx = (c - (n - 1) / 2) * step + (r % 2 ? step * 0.26 : 0)
      const mat = rand() > 0.38 ? mats.sandbag : mats.sandbagDark
      const bag = new THREE.Mesh(bagGeo(0.35 + rand() * 0.03, 0.17, 0.23 + rand() * 0.02), mat)
      bag.position.set(lx, 0.16 + r * 0.27, (rand() - 0.5) * 0.07)
      bag.rotation.y = (rand() - 0.5) * 0.24
      bag.rotation.z = (rand() - 0.5) * 0.08
      bag.castShadow = true
      bag.receiveShadow = true
      g.add(bag)
    }
  }
  collectShootables(g, ctx.shootables)
  const w = cols * step + 0.25
  const h = rows * 0.27 + 0.1
  ctx.addCollider(x, z, w, 0.62, h, 'sandbag', rot)
  return g
}

export function buildSandbagArc(ctx, cx, cz, radius, a0, a1, segs = 3, rows = 2, seed = 1) {
  for (let i = 0; i < segs; i++) {
    const a = a0 + ((i + 0.5) / segs) * (a1 - a0)
    const x = cx + Math.cos(a) * radius
    const z = cz + Math.sin(a) * radius
    const segLen = Math.abs(a1 - a0) * radius / segs
    const cols = Math.max(2, Math.round(segLen / 0.6))
    buildSandbagWall(ctx, x, z, -(a + Math.PI / 2), cols, rows, { seed: seed + i, ragged: true })
  }
}

/* ------------------------------------------------------------------ */
/*  Barrels (red = explosive)                                          */
/* ------------------------------------------------------------------ */

export function buildBarrel(ctx, x, z, opts = {}) {
  const { mats } = ctx.mat
  const { explosive = false, tone = 'red', fire = false, rot = 0 } = opts
  const bodyMat = explosive
    ? mats.bullRed
    : tone === 'blue' ? mats.metalBlue : tone === 'olive' ? mats.olive : mats.metalRust
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  const body = addMesh(g, new THREE.CylinderGeometry(0.31, 0.31, 0.9, 16), bodyMat, { pos: [0, 0.47, 0] })
  addMesh(g, new THREE.CylinderGeometry(0.335, 0.335, 0.045, 16), mats.metalDark, { pos: [0, 0.25, 0], cast: false })
  addMesh(g, new THREE.CylinderGeometry(0.335, 0.335, 0.045, 16), mats.metalDark, { pos: [0, 0.69, 0], cast: false })
  addMesh(g, new THREE.CylinderGeometry(0.30, 0.30, 0.035, 16), mats.metalDark, { pos: [0, 0.93, 0], cast: false })
  addMesh(g, new THREE.TorusGeometry(0.3, 0.022, 5, 16), mats.metalDark, { pos: [0, 0.95, 0], rot: [Math.PI / 2, 0, 0], cast: false })
  addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.035, 8), mats.metalSteel, { pos: [0.15, 0.96, 0.05], cast: false })

  if (explosive) {
    // hazard band + warning plate
    addMesh(g, new THREE.CylinderGeometry(0.317, 0.317, 0.2, 16, 1, true), ctx.mat.hazardMat, { pos: [0, 0.47, 0], cast: false })
    addMesh(g, box(0.2, 0.2, 0.02), mats.metalWhite, { pos: [0, 0.47, 0.322], rot: [0, 0, Math.PI / 4], cast: false })
    const rec = {
      id: ctx.explosives.length + 1,
      group: g, x, z, y: 0.5, radius: 0.55, alive: true, hp: 40,
      dmgRadius: 6.8, damage: 300, source: 'barrel',
    }
    body.userData.explosiveRef = rec
    ctx.explosives.push(rec)
    ctx.addCollider(x, z, 0.72, 0.72, 0.95, 'barrel', 0)
    // Barrel meshes are deliberately not added to shootables: they are hit-tested via spheres.
  } else {
    collectShootables(g, ctx.shootables)
    ctx.addCollider(x, z, 0.72, 0.72, 0.95, 'barrel', 0)
  }

  if (fire) {
    ctx.fires.push({ x, y: 0.98, z, size: 1.0, barrel: true, phase: Math.random() * 10 })
  }
  return { group: g, body }
}

/* ------------------------------------------------------------------ */
/*  Crates / ammo boxes                                                */
/* ------------------------------------------------------------------ */

export function buildCrate(ctx, x, z, opts = {}) {
  const { mats, stencilMats } = ctx.mat
  const { size = 1, rot = 0, stack = 1, dark = false, stencil = null, seed = 1 } = opts
  const rand = mulberry32(seed * 131 + 7)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const baseBody = dark ? mats.crateDark : mats.crate
  const hEach = size * 0.92
  for (let s = 0; s < stack; s++) {
    const y = s * (hEach + 0.03)
    const rotOff = s === 0 ? 0 : (rand() - 0.5) * 0.5
    const c = new THREE.Group()
    c.position.set(s === 0 ? 0 : (rand() - 0.5) * 0.12, y, s === 0 ? 0 : (rand() - 0.5) * 0.12)
    c.rotation.y = rotOff
    g.add(c)
    addMesh(c, box(size, hEach, size), baseBody, { pos: [0, hEach / 2, 0] })
    // edge frames
    addMesh(c, box(size + 0.045, 0.075, size + 0.045), mats.woodDark, { pos: [0, hEach - 0.055, 0], cast: false })
    addMesh(c, box(size + 0.045, 0.075, size + 0.045), mats.woodDark, { pos: [0, 0.055, 0], cast: false })
    for (const sx of [-1, 1]) {
      addMesh(c, box(0.06, hEach, 0.06), mats.woodDark, { pos: [sx * (size / 2 - 0.015), hEach / 2, size / 2 - 0.015], cast: false })
      addMesh(c, box(0.06, hEach, 0.06), mats.woodDark, { pos: [sx * (size / 2 - 0.015), hEach / 2, -size / 2 + 0.015], cast: false })
    }
    if (stencil && s === stack - 1) {
      const sm = stencilMats[stencil] || stencilMats.ammo
      addMesh(c, new THREE.PlaneGeometry(size * 0.72, size * 0.27), sm, { pos: [0, hEach * 0.55, size / 2 + 0.008], cast: false }).userData.noShoot = true
    }
  }
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, size + 0.08, size + 0.08, stack * (hEach + 0.03), 'crate', rot)
  return g
}

export function buildAmmoCrate(ctx, x, z, rot = 0) {
  const { mats, stencilMats } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  addMesh(g, box(1.05, 0.48, 0.56), mats.ammoGreen, { pos: [0, 0.26, 0] })
  addMesh(g, box(1.09, 0.055, 0.6), mats.metalDark, { pos: [0, 0.5, 0], cast: false })
  addMesh(g, box(0.045, 0.34, 0.6), mats.metalDark, { pos: [-0.33, 0.28, 0], cast: false })
  addMesh(g, box(0.045, 0.34, 0.6), mats.metalDark, { pos: [0.33, 0.28, 0], cast: false })
  addMesh(g, box(0.22, 0.05, 0.05), mats.metalSteel, { pos: [0, 0.53, 0.2], cast: false })
  addMesh(g, new THREE.PlaneGeometry(0.74, 0.26), stencilMats.ammo, { pos: [0, 0.28, 0.287], cast: false }).userData.noShoot = true
  addMesh(g, new THREE.PlaneGeometry(0.82, 0.3), stencilMats.ammo, { pos: [0, 0.532, 0], rot: [-Math.PI / 2, 0, 0], cast: false }).userData.noShoot = true
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 1.1, 0.62, 0.55, 'crate', rot)
  return g
}

/* ------------------------------------------------------------------ */
/*  Jersey barrier                                                     */
/* ------------------------------------------------------------------ */

export function buildJersey(ctx, x, z, rot = 0, opts = {}) {
  const { mats } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const mat = opts.dark ? mats.concreteDark : mats.barrier
  addMesh(g, box(2.2, 0.26, 0.64), mat, { pos: [0, 0.13, 0] })
  addMesh(g, box(2.2, 0.3, 0.44), mat, { pos: [0, 0.41, 0] })
  addMesh(g, box(2.2, 0.34, 0.22), mat, { pos: [0, 0.73, 0] })
  // hazard stripe bands at both ends
  for (const s of [-1, 1]) {
    addMesh(g, new THREE.PlaneGeometry(0.36, 0.2), ctx.mat.hazardMat, {
      pos: [s * 0.82, 0.52, 0.226], rot: [0, 0, 0], cast: false,
    }).userData.noShoot = true
    addMesh(g, new THREE.PlaneGeometry(0.36, 0.2), ctx.mat.hazardMat, {
      pos: [s * 0.82, 0.52, -0.226], rot: [0, Math.PI, 0], cast: false,
    }).userData.noShoot = true
  }
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 2.24, 0.66, 0.9, 'barrier', rot)
  return g
}

/* ------------------------------------------------------------------ */
/*  Palm trees                                                         */
/* ------------------------------------------------------------------ */

function frondGeometry(length = 2.7, width = 0.8) {
  const geo = new THREE.PlaneGeometry(length, width, 8, 1)
  geo.translate(length / 2, 0, 0)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const u = Math.max(0, x / length)
    pos.setY(i, pos.getY(i) - u * u * length * 0.6)
    pos.setZ(i, Math.sin(u * 3.0) * 0.14 * u)
  }
  geo.computeVertexNormals()
  return geo
}
const frondGeos = { normal: frondGeometry(2.8, 0.86), long: frondGeometry(3.3, 0.95), short: frondGeometry(2.1, 0.72) }

export function buildPalm(ctx, x, z, opts = {}) {
  const { mats } = ctx.mat
  const { height = 6.6, seed = 1, collide = true } = opts
  const rand = mulberry32(seed * 3571 + 5)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  ctx.root.add(g)
  const leanAng = opts.leanAng ?? rand() * Math.PI * 2
  const leanAmt = opts.lean ?? (0.45 + rand() * 0.75)
  const lx = Math.cos(leanAng) * leanAmt
  const lz = Math.sin(leanAng) * leanAmt
  const segs = 8
  let prev = new THREE.Vector3(0, 0, 0)
  for (let i = 1; i <= segs; i++) {
    const t = i / segs
    const p = new THREE.Vector3(lx * t * t, height * t, lz * t * t)
    const rA = 0.27 - 0.11 * ((i - 1) / segs)
    const rB = 0.27 - 0.11 * t
    const seg = cylBetween(g, prev, p, rA, rB, mats.palmBark, { radial: 7 })
    collectShootables({ traverse: (fn) => fn(seg) }, ctx.shootables)
    // little stub boots to break up the trunk silhouette
    if (i > 1 && i < segs) {
      const stub = addMesh(g, new THREE.CylinderGeometry(0.035, 0.05, 0.3, 5), mats.woodDark, {
        pos: [p.x + Math.cos(i * 2.1) * 0.2, p.y, p.z + Math.sin(i * 2.1) * 0.2],
        rot: [Math.cos(i * 1.7) * 0.9, 0, Math.sin(i * 2.3) * 0.9], cast: false,
      })
      stub.userData.noShoot = true
    }
    prev = p
  }
  const top = prev.clone()
  // crown
  const crown = new THREE.Group()
  crown.position.copy(top)
  g.add(crown)
  const n = 11
  for (let i = 0; i < n; i++) {
    const long = i % 3 === 0
    const geo = long ? frondGeos.long : i % 3 === 1 ? frondGeos.normal : frondGeos.short
    const mat = i % 4 === 3 ? mats.frondDark : mats.frond
    const f = new THREE.Mesh(geo, mat)
    f.rotation.order = 'YXZ'
    f.rotation.y = (i / n) * Math.PI * 2 + (rand() - 0.5) * 0.35
    f.rotation.z = 0.28 + rand() * 0.42 - (long ? 0.08 : 0)
    f.rotation.x = (rand() - 0.5) * 0.45
    f.castShadow = true
    f.receiveShadow = false
    f.userData.noShoot = true
    crown.add(f)
  }
  // dry hanging fronds
  for (let i = 0; i < 3; i++) {
    const f = new THREE.Mesh(frondGeos.short, mats.frondDry)
    f.rotation.order = 'YXZ'
    f.rotation.y = rand() * Math.PI * 2
    f.rotation.z = -0.72 - rand() * 0.25
    f.castShadow = true
    f.userData.noShoot = true
    crown.add(f)
  }
  const core = addMesh(crown, new THREE.SphereGeometry(0.26, 8, 6), mats.woodDark, { cast: false })
  core.userData.noShoot = true
  if (collide) ctx.addCollider(x, z, 0.62, 0.62, 3, 'tree', 0)
  return g
}

/* ------------------------------------------------------------------ */
/*  Street lamps                                                       */
/* ------------------------------------------------------------------ */

export function buildStreetLamp(ctx, x, z, rot = 0, opts = {}) {
  const { mats, px } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  addMesh(g, new THREE.CylinderGeometry(0.16, 0.22, 0.38, 10), mats.concreteDark, { pos: [0, 0.19, 0] })
  addMesh(g, new THREE.CylinderGeometry(0.06, 0.1, 4.7, 9), mats.metalDark, { pos: [0, 2.6, 0] })
  cylBetween(g, new THREE.Vector3(0, 4.92, 0), new THREE.Vector3(0, 5.18, 0.95), 0.055, 0.05, mats.metalDark, { radial: 6 })
  addMesh(g, box(0.32, 0.12, 0.58), mats.metalDark, { pos: [0, 5.15, 1.12] })
  const bulb = addMesh(g, box(0.24, 0.05, 0.42), mats.emissiveWarm, { pos: [0, 5.085, 1.12], cast: false })
  bulb.userData.noShoot = true
  addMesh(g, box(0.36, 0.05, 0.12), mats.metalRustDark, { pos: [0, 5.23, 1.12], cast: false })
  // glow sprite
  const glowMat = new THREE.SpriteMaterial({ map: px.glow, color: 0xffb45e, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false })
  const glow = new THREE.Sprite(glowMat)
  glow.position.set(0, 5.02, 1.12)
  glow.scale.set(1.7, 1.7, 1)
  g.add(glow)
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 0.4, 0.4, 4, 'pole', 0)
  if (opts.light) {
    const wx = x + Math.sin(rot) * 1.12
    const wz = z + Math.cos(rot) * 1.12
    const light = new THREE.PointLight(0xffb060, 26, 17, 2)
    light.position.set(wx, 4.85, wz)
    ctx.root.add(light)
    ctx.lamps.push({ light, base: 26, phase: Math.random() * 10 })
  }
  return g
}

/* ------------------------------------------------------------------ */
/*  Market stall                                                       */
/* ------------------------------------------------------------------ */

export function buildStall(ctx, x, z, rot = 0, opts = {}) {
  const { mats } = ctx.mat
  const { matKey = 'red', seed = 1, goods = 'produce' } = opts
  const rand = mulberry32(seed * 613 + 3)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  // counter + top
  addMesh(g, box(2.6, 0.86, 0.86), mats.wood, { pos: [0, 0.45, 0] })
  addMesh(g, box(2.84, 0.07, 1.04), mats.woodPlank, { pos: [0, 0.92, 0.02] })
  for (const s of [-1, 1]) {
    addMesh(g, box(0.08, 0.86, 0.06), mats.woodDark, { pos: [s * 0.86, 0.45, 0.445], cast: false })
  }
  // posts
  const postX = 1.28
  addMesh(g, box(0.08, 2.55, 0.08), mats.woodDark, { pos: [-postX, 1.28, -0.42] })
  addMesh(g, box(0.08, 2.55, 0.08), mats.woodDark, { pos: [postX, 1.28, -0.42] })
  addMesh(g, box(0.08, 2.3, 0.08), mats.woodDark, { pos: [-postX, 1.15, 0.44] })
  addMesh(g, box(0.08, 2.3, 0.08), mats.woodDark, { pos: [postX, 1.15, 0.44] })
  // awning (sloping forward)
  const awnMat = ctx.mat.awningMat(matKey, 1)
  addMesh(g, box(3.0, 0.035, 1.75), awnMat, { pos: [0, 2.36, 0.3], rot: [0.24, 0, 0] })
  addMesh(g, box(3.0, 0.24, 0.028), awnMat, { pos: [0, 2.11, 1.16], cast: false })
  // back cloth
  addMesh(g, box(2.5, 1.6, 0.03), awnMat, { pos: [0, 1.7, -0.44], cast: false })

  // goods on the counter
  const crateGeo = box(0.56, 0.22, 0.46)
  for (let k = 0; k < 3; k++) {
    const cx = (k - 1) * 0.82
    addMesh(g, crateGeo, mats.crateDark, { pos: [cx, 1.04, 0.12 + (rand() - 0.5) * 0.1], rot: [0, (rand() - 0.5) * 0.2, 0] })
    if (goods === 'produce') {
      const palette = [0xe07a22, 0xd8b33a, 0xa63a26, 0x7b9a3c, 0xc75a2a]
      for (let i = 0; i < 6; i++) {
        const pm = new THREE.MeshStandardMaterial({ color: palette[(k + i) % palette.length], roughness: 0.72, metalness: 0 })
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.075 + rand() * 0.02, 8, 6), pm)
        s.position.set(cx + (rand() - 0.5) * 0.36, 1.18 + rand() * 0.05, 0.12 + (rand() - 0.5) * 0.26)
        s.castShadow = true
        s.userData.noShoot = true
        g.add(s)
      }
    } else {
      for (let i = 0; i < 3; i++) {
        addMesh(g, new THREE.CylinderGeometry(0.07, 0.07, 0.26, 8), mats.metalTeal, {
          pos: [cx + (i - 1) * 0.15, 1.26, 0.12], rot: [0, 0, (rand() - 0.5) * 0.4], cast: false,
        }).userData.noShoot = true
      }
    }
  }
  // hanging lantern
  cylBetween(g, new THREE.Vector3(0.3, 2.42, 1.05), new THREE.Vector3(0.3, 2.06, 1.05), 0.014, 0.014, mats.metalDark, { radial: 4, cast: false })
  addMesh(g, new THREE.SphereGeometry(0.11, 8, 6), mats.emissiveWarm, { pos: [0.3, 2.0, 1.05], cast: false }).userData.noShoot = true

  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 2.95, 1.2, 2.2, 'stall', rot)
  return g
}

/* ------------------------------------------------------------------ */
/*  Tires                                                              */
/* ------------------------------------------------------------------ */

export function buildTires(ctx, x, z, rot = 0, count = 3) {
  const { mats } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  for (let i = 0; i < count; i++) {
    const t = addMesh(g, new THREE.CylinderGeometry(0.43, 0.43, 0.24, 14), mats.rubber, {
      pos: [(i % 2) * 0.05 - 0.02, 0.12 + i * 0.245, (i % 2) * -0.04], rot: [0, i * 0.7, 0],
    })
    addMesh(g, new THREE.CylinderGeometry(0.22, 0.22, 0.25, 10), mats.metalRustDark, { pos: [t.position.x, t.position.y, t.position.z], rot: [0, i * 0.7, 0], cast: false }).userData.noShoot = true
  }
  // one tyre leaning against the stack
  addMesh(g, new THREE.CylinderGeometry(0.43, 0.43, 0.24, 14), mats.rubber, { pos: [0.62, 0.43, 0.18], rot: [Math.PI / 2 - 0.32, 0.5, 0] })
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 1.15, 1.0, 0.8, 'prop', rot)
  return g
}
