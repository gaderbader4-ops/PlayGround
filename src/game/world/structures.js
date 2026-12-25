import * as THREE from 'three'
import { addMesh, box, cylBetween, barBetween, collectShootables } from './common.js'
import { mulberry32 } from '../textures.js'

function localToWorld(x, z, rot, lx, lz) {
  const c = Math.cos(rot)
  const s = Math.sin(rot)
  return { x: x + lx * c + lz * s, z: z - lx * s + lz * c }
}

/* ------------------------------------------------------------------ */
/*  Town gate / checkpoint wall                                        */
/* ------------------------------------------------------------------ */

export function buildGateWall(ctx, x, z, opts = {}) {
  const { mats } = ctx.mat
  const {
    w = 24, h = 4.8, d = 1.15, gap = 4.8, rot = 0, sign = 'checkpoint', seed = 1,
    towers = true, crenels = true, glow = 0.5, doorOpen = true,
  } = opts
  const rand = mulberry32(seed * 4099 + 17)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  const segW = (w - gap) / 2
  const rx = Math.max(1, Math.round(segW / 3.2))
  const ry = Math.max(1, Math.round(h / 3))
  const wallMat = ctx.mat.pbr('brick', { color: 0xb08c66, rx, ry, normalScale: 1.7, roughness: 1, env: 0.3 })
  const trim = ctx.mat.pbr('concrete', { color: 0x9a856c, rx: 2, ry: 0.6, roughness: 1, env: 0.25 })

  for (const s of [-1, 1]) {
    const lx = s * (gap / 2 + segW / 2)
    addMesh(g, box(segW, h, d), wallMat, { pos: [lx, h / 2, 0] })
    addMesh(g, box(segW + 0.1, 0.5, d + 0.16), trim, { pos: [lx, 0.25, 0] })
    addMesh(g, box(segW + 0.08, 0.16, d + 0.12), trim, { pos: [lx, h - 0.42, 0], cast: false })
    if (crenels) {
      const n = Math.max(2, Math.floor(segW / 0.95))
      for (let i = 0; i < n; i += 2) {
        const cx = lx - segW / 2 + 0.5 + i * (segW / n)
        if (rand() < 0.12) continue
        addMesh(g, box(segW / n - 0.12, 0.5 + rand() * 0.14, d - 0.08), wallMat, { pos: [cx, h + 0.26, 0] })
      }
    }
  }

  // Gate lintel + stepped shoulders
  addMesh(g, box(gap + 1.0, 1.25, d + 0.2), wallMat, { pos: [0, 3.66, 0] })
  addMesh(g, box(gap + 1.3, 0.2, d + 0.34), trim, { pos: [0, 4.38, 0], cast: false })
  for (const s of [-1, 1]) {
    addMesh(g, box(0.55, 0.5, d + 0.1), trim, { pos: [s * (gap / 2 + 0.02), 2.92, 0], cast: false })
    addMesh(g, box(0.34, 0.42, d + 0.08), trim, { pos: [s * (gap / 2 + 0.34), 3.04, 0], cast: false })
  }
  // crenels on lintel
  for (let i = -2; i <= 2; i++) {
    if (i === 0) continue
    addMesh(g, box(0.62, 0.52, d - 0.04), wallMat, { pos: [i * 1.0, 5.03, 0] })
  }

  // Big sign over the gate (faces local +Z)
  if (sign) {
    addMesh(g, box(4.7, 1.2, 0.1), mats.woodDark, { pos: [0, 3.62, d / 2 + 0.16] })
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 1.05), ctx.mat.signMat(sign, glow))
    plate.position.set(0, 3.62, d / 2 + 0.22)
    plate.castShadow = false
    g.add(plate)
    for (const s of [-1, 1]) {
      const a = new THREE.Vector3(s * 2.25, 4.26, d / 2 + 0.3)
      const b = new THREE.Vector3(s * 2.25, 4.55, d / 2 + 0.62)
      cylBetween(g, a, b, 0.03, 0.03, mats.metalBlack, { radial: 5, cast: false })
      addMesh(g, new THREE.SphereGeometry(0.09, 8, 6), mats.emissiveWarm, { pos: [b.x, b.y - 0.05, b.z + 0.02], cast: false }).userData.noShoot = true
      const glowMat = new THREE.SpriteMaterial({ map: ctx.mat.px.glow, color: 0xffb45e, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })
      const sp = new THREE.Sprite(glowMat)
      sp.position.set(b.x, b.y - 0.05, b.z + 0.04)
      sp.scale.set(1.0, 1.0, 1)
      g.add(sp)
    }
  }

  // Opened heavy wooden gate leaves
  if (doorOpen) {
    const leafW = gap / 2 - 0.12
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(s * (gap / 2 - 0.02), 0, -d / 2 + 0.1)
      pivot.rotation.y = s * -1.12
      g.add(pivot)
      const leaf = new THREE.Group()
      leaf.position.x = -s * leafW / 2
      pivot.add(leaf)
      addMesh(leaf, box(leafW, 2.95, 0.12), mats.woodDark, { pos: [0, 1.52, 0] })
      for (const yy of [0.55, 1.48, 2.45]) {
        addMesh(leaf, box(leafW - 0.08, 0.13, 0.05), mats.metalRustDark, { pos: [0, yy, 0.075], cast: false })
        addMesh(leaf, box(leafW - 0.08, 0.13, 0.05), mats.metalRustDark, { pos: [0, yy, -0.075], cast: false })
      }
      addMesh(leaf, new THREE.TorusGeometry(0.11, 0.025, 6, 10), mats.metalSteel, { pos: [-s * (leafW / 2 - 0.25), 1.35, 0.1], rot: [0, 0, 0], cast: false })
    }
  }

  // Corner towers with warm lamps
  const towerH = h + 1.5
  if (towers) {
    for (const s of [-1, 1]) {
      const lx = s * (w / 2 + 0.2)
      addMesh(g, box(1.75, towerH, d + 0.9), wallMat, { pos: [lx, towerH / 2, 0] })
      addMesh(g, box(2.05, 0.22, d + 1.2), trim, { pos: [lx, towerH + 0.1, 0] })
      addMesh(g, box(0.55, 0.5, 0.55), wallMat, { pos: [lx - 0.62, towerH + 0.42, d / 2 + 0.22] })
      addMesh(g, box(0.55, 0.5, 0.55), wallMat, { pos: [lx + 0.62, towerH + 0.42, d / 2 + 0.22] })
      addMesh(g, box(0.55, 0.5, 0.55), wallMat, { pos: [lx - 0.62, towerH + 0.42, -d / 2 - 0.22] })
      addMesh(g, box(0.55, 0.5, 0.55), wallMat, { pos: [lx + 0.62, towerH + 0.42, -d / 2 - 0.22] })
      // slit window + lamp
      addMesh(g, box(0.16, 0.7, 0.04), mats.glass, { pos: [lx, towerH - 1.15, d / 2 + 0.46], cast: false }).userData.noShoot = true
      addMesh(g, new THREE.SphereGeometry(0.1, 8, 6), mats.emissiveWarm, { pos: [lx, towerH - 0.35, d / 2 + 0.55], cast: false }).userData.noShoot = true
      const glowMat = new THREE.SpriteMaterial({ map: ctx.mat.px.glow, color: 0xffb45e, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
      const sp = new THREE.Sprite(glowMat)
      sp.position.set(lx, towerH - 0.3, d / 2 + 0.6)
      sp.scale.set(1.3, 1.3, 1)
      g.add(sp)
    }
  }

  collectShootables(g, ctx.shootables)

  // Colliders (only solid wall parts, never the gate opening)
  for (const s of [-1, 1]) {
    const cw = localToWorld(x, z, rot, s * (gap / 2 + segW / 2), 0)
    ctx.addCollider(cw.x, cw.z, segW, d + 0.2, h, 'wall', rot)
    if (towers) {
      const ct = localToWorld(x, z, rot, s * (w / 2 + 0.2), 0)
      ctx.addCollider(ct.x, ct.z, 1.85, d + 1.0, towerH, 'tower', rot)
    }
  }
  return g
}

/* ------------------------------------------------------------------ */
/*  Waving flag                                                        */
/* ------------------------------------------------------------------ */

export function buildFlag(ctx, x, z, opts = {}) {
  const { mats } = ctx.mat
  const { height = 5.6, color = 0x2f5a41, rot = 0, emblem = false } = opts
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  addMesh(g, new THREE.CylinderGeometry(0.24, 0.3, 0.35, 10), mats.concreteDark, { pos: [0, 0.175, 0] })
  addMesh(g, new THREE.CylinderGeometry(0.045, 0.065, height, 8), mats.metalSteel, { pos: [0, height / 2 + 0.2, 0] })
  addMesh(g, new THREE.SphereGeometry(0.09, 8, 6), mats.emissiveWarm, { pos: [0, height + 0.26, 0], cast: false })
  const geo = new THREE.PlaneGeometry(1.95, 1.2, 12, 6)
  geo.translate(0.975, 0, 0)
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.2 })
  const flag = new THREE.Mesh(geo, mat)
  flag.position.set(0.06, height - 0.52, 0)
  flag.castShadow = true
  g.add(flag)
  if (emblem) {
    const ring = addMesh(flag, new THREE.RingGeometry(0.16, 0.24, 16), mats.clothCream, { pos: [1.0, 0, 0.012], cast: false })
    ring.userData.noShoot = true
  }
  const base = geo.attributes.position.array.slice()
  ctx.animated.push((t) => {
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3]
      const by = base[i * 3 + 1]
      const u = bx / 1.95
      pos.setZ(i, Math.sin(u * 5.4 - t * 5.0) * 0.17 * u + Math.sin(by * 2.6 + t * 3.1) * 0.045 * u)
      pos.setY(i, by + Math.sin(u * 3.3 - t * 4.1) * 0.05 * u)
    }
    pos.needsUpdate = true
    geo.computeVertexNormals()
  })
  ctx.addCollider(x, z, 0.45, 0.45, 3, 'pole', 0)
  return g
}

/* ------------------------------------------------------------------ */
/*  Wooden watchtower                                                  */
/* ------------------------------------------------------------------ */

export function buildWatchtower(ctx, x, z, rot = 0, opts = {}) {
  const { mats } = ctx.mat
  const { h = 5.2, lamp = true } = opts
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const wood = mats.woodDark
  const b = 1.02, t = 0.78
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    barBetween(g, new THREE.Vector3(sx * b, 0, sz * b), new THREE.Vector3(sx * t, h, sz * t), 0.14, wood, { depth: 0.14 })
  }
  // cross braces
  for (const sz of [-1, 1]) {
    barBetween(g, new THREE.Vector3(-b, 0.45, sz * b), new THREE.Vector3(t, h - 0.5, sz * t), 0.07, wood, { depth: 0.06 })
    barBetween(g, new THREE.Vector3(b, 0.45, sz * b), new THREE.Vector3(-t, h - 0.5, sz * t), 0.07, wood, { depth: 0.06 })
  }
  for (const sx of [-1, 1]) {
    barBetween(g, new THREE.Vector3(sx * b, 0.45, -b), new THREE.Vector3(sx * t, h - 0.5, t), 0.07, wood, { depth: 0.06 })
    barBetween(g, new THREE.Vector3(sx * b, 0.45, b), new THREE.Vector3(sx * t, h - 0.5, -t), 0.07, wood, { depth: 0.06 })
  }
  // platform + floor
  addMesh(g, box(2.2, 0.14, 2.2), mats.woodPlank, { pos: [0, h, 0] })
  addMesh(g, box(2.0, 0.12, 2.0), wood, { pos: [0, h - 0.22, 0], cast: false })
  // railing
  for (const s of [-1, 1]) {
    addMesh(g, box(2.2, 0.08, 0.08), wood, { pos: [0, h + 0.95, s * 1.04] })
    addMesh(g, box(0.08, 0.08, 2.2), wood, { pos: [s * 1.04, h + 0.95, 0] })
    addMesh(g, box(2.2, 0.06, 0.06), wood, { pos: [0, h + 0.48, s * 1.04], cast: false })
    addMesh(g, box(0.06, 0.06, 2.2), wood, { pos: [s * 1.04, h + 0.48, 0], cast: false })
    for (const k of [-0.52, 0, 0.52]) {
      addMesh(g, box(0.07, 0.95, 0.07), wood, { pos: [k, h + 0.48, s * 1.04], cast: false })
      addMesh(g, box(0.07, 0.95, 0.07), wood, { pos: [s * 1.04, h + 0.48, k], cast: false })
    }
  }
  // roof posts
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addMesh(g, box(0.09, 1.65, 0.09), wood, { pos: [sx * 1.0, h + 1.85, sz * 1.0] })
  }
  // pyramid roof (4-sided cone)
  const roof = addMesh(g, new THREE.ConeGeometry(1.95, 0.95, 4), mats.clothOlive, { pos: [0, h + 3.1, 0], rot: [0, Math.PI / 4, 0] })
  roof.material = new THREE.MeshStandardMaterial({ color: 0x4f5139, roughness: 0.95, metalness: 0.05, envMapIntensity: 0.2 })
  addMesh(g, box(2.55, 0.07, 0.07), wood, { pos: [0, h + 2.7, 1.38], rot: [0.62, 0, 0], cast: false })
  addMesh(g, box(2.55, 0.07, 0.07), wood, { pos: [0, h + 2.7, -1.38], rot: [-0.62, 0, 0], cast: false })
  addMesh(g, box(0.07, 0.07, 2.55), wood, { pos: [1.38, h + 2.7, 0], rot: [0, 0, 0.62], cast: false })
  addMesh(g, box(0.07, 0.07, 2.55), wood, { pos: [-1.38, h + 2.7, 0], rot: [0, 0, -0.62], cast: false })
  // ladder
  for (const s of [-1, 1]) {
    barBetween(g, new THREE.Vector3(s * 0.26, 0.05, -1.12), new THREE.Vector3(s * 0.26, h, -0.98), 0.065, wood, { depth: 0.065 })
  }
  for (let i = 1; i < 15; i++) {
    const yy = (i / 15) * h
    addMesh(g, box(0.55, 0.055, 0.06), wood, { pos: [0, yy, -1.12 + (yy / h) * 0.14], cast: false })
  }
  // sandbags on the platform rail corners
  const bagMat = mats.sandbag
  for (const sx of [-0.55, 0.55]) {
    const bag = addMesh(g, new THREE.SphereGeometry(1, 8, 6), bagMat, { pos: [sx, h + 0.16, 0.9], scale: [0.34, 0.16, 0.22] })
    bag.rotation.y = 0.1
  }
  if (lamp) {
    addMesh(g, new THREE.SphereGeometry(0.11, 8, 6), mats.emissiveWarm, { pos: [0, h + 2.35, 0], cast: false })
    const glowMat = new THREE.SpriteMaterial({ map: ctx.mat.px.glow, color: 0xffb45e, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
    const sp = new THREE.Sprite(glowMat)
    sp.position.set(0, h + 2.3, 0)
    sp.scale.set(1.8, 1.8, 1)
    g.add(sp)
  }
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 2.5, 2.5, h + 2.5, 'tower', rot)
  return g
}

/* ------------------------------------------------------------------ */
/*  Army tent                                                          */
/* ------------------------------------------------------------------ */

export function buildTent(ctx, x, z, rot = 0, opts = {}) {
  const { mats } = ctx.mat
  const { color = 0x5b5b41, w = 4.2, len = 3.4, h = 2.55 } = opts
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, envMapIntensity: 0.2 })
  const slope = Math.atan2(h, w / 2)
  const sideLen = Math.sqrt((w / 2) ** 2 + h * h)
  for (const s of [-1, 1]) {
    addMesh(g, box(sideLen, 0.045, len), mat, { pos: [s * (w / 4), h / 2, 0], rot: [0, 0, s * -slope] })
  }
  // back wall triangle
  const shape = new THREE.Shape()
  shape.moveTo(-w / 2, 0)
  shape.lineTo(w / 2, 0)
  shape.lineTo(0, h)
  shape.closePath()
  const back = addMesh(g, new THREE.ShapeGeometry(shape), mat, { pos: [0, 0.02, -len / 2], cast: false })
  back.material = new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide, envMapIntensity: 0.2 })
  // front flaps pulled open
  for (const s of [-1, 1]) {
    const flap = addMesh(g, new THREE.PlaneGeometry(1.45, 2.1), mat, { pos: [s * 1.0, 1.0, len / 2 + 0.04], rot: [-0.16, s * 0.62, s * 0.1] })
    flap.material = new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide, envMapIntensity: 0.2 })
  }
  // poles + guy ropes
  addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, len + 0.5, 7), mats.woodDark, { pos: [0, h + 0.02, 0], rot: [Math.PI / 2, 0, 0] })
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    cylBetween(g, new THREE.Vector3(sx * (w / 2 + 0.05), 0.25, sz * (len / 2)), new THREE.Vector3(sx * (w / 2 + 0.9), 0.03, sz * (len / 2 + 0.5)), 0.02, 0.02, mats.woodDark, { radial: 4, cast: false })
  }
  // warm interior
  addMesh(g, new THREE.SphereGeometry(0.11, 8, 6), mats.emissiveWarm, { pos: [0, 1.9, -0.3], cast: false }).userData.noShoot = true
  // crate inside
  addMesh(g, box(0.8, 0.6, 0.8), mats.crateDark, { pos: [0.7, 0.32, 0.2], rot: [0, 0.3, 0] })
  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, w * 0.92, len, 2.0, 'tent', rot)
  return g
}

/* ------------------------------------------------------------------ */
/*  Rubble / debris scatter                                            */
/* ------------------------------------------------------------------ */

export function buildDebris(ctx, x, z, spread = 2.2, seed = 1, count = 16) {
  const { mats } = ctx.mat
  const rand = mulberry32(seed * 7919 + 3)
  const g = new THREE.Group()
  ctx.root.add(g)
  const brickMats = [mats.concrete, mats.concreteDark, mats.barrier]
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2
    const r = Math.sqrt(rand()) * spread
    const sx = 0.14 + rand() * 0.26
    const sy = 0.08 + rand() * 0.14
    const sz = 0.16 + rand() * 0.3
    const m = new THREE.Mesh(box(sx, sy, sz), brickMats[Math.floor(rand() * brickMats.length)])
    m.position.set(x + Math.cos(a) * r, 0.02 + sy * 0.5, z + Math.sin(a) * r)
    m.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5)
    m.castShadow = false
    m.receiveShadow = true
    m.userData.noShoot = true
    g.add(m)
  }
  for (let i = 0; i < 4; i++) {
    const a = rand() * Math.PI * 2
    const r = Math.sqrt(rand()) * spread * 0.8
    const len = 0.5 + rand() * 0.5
    const a0 = new THREE.Vector3(x + Math.cos(a) * r, 0.04, z + Math.sin(a) * r)
    const a1 = new THREE.Vector3(a0.x + (rand() - 0.5) * len, 0.04 + rand() * 0.08, a0.z + (rand() - 0.5) * len)
    const rebar = cylBetween(g, a0, a1, 0.016, 0.013, mats.metalRustDark, { radial: 4, cast: false })
    rebar.userData.noShoot = true
  }
  return g
}

/* ------------------------------------------------------------------ */
/*  Hanging string lights                                              */
/* ------------------------------------------------------------------ */

export function buildStringLights(ctx, ax, az, bx, bz, opts = {}) {
  const { mats, px } = ctx.mat
  const { sag = 1.5, y0 = 4.6, bulbs = 9, seed = 1 } = opts
  const rand = mulberry32(seed * 911 + 5)
  const pts = []
  const N = 16
  for (let i = 0; i <= N; i++) {
    const t = i / N
    pts.push(new THREE.Vector3(
      ax + (bx - ax) * t,
      y0 - Math.sin(Math.PI * t) * sag,
      az + (bz - az) * t,
    ))
  }
  const curve = new THREE.CatmullRomCurve3(pts)
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.016, 4, false), mats.metalDark)
  tube.userData.noShoot = true
  tube.castShadow = false
  ctx.root.add(tube)
  const bulbGeo = new THREE.SphereGeometry(0.07, 7, 5)
  const colors = [0xffc070, 0xffb04a, 0xffd28a, 0xff9a3c]
  for (let i = 0; i < bulbs; i++) {
    const t = 0.08 + (i / (bulbs - 1)) * 0.84 + (rand() - 0.5) * 0.02
    const p = curve.getPoint(t)
    const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: colors[i % colors.length], toneMapped: true }))
    bulb.position.set(p.x, p.y - 0.1, p.z)
    bulb.userData.noShoot = true
    ctx.root.add(bulb)
    const mat = new THREE.SpriteMaterial({ map: px.glow, color: colors[i % colors.length], transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })
    const sp = new THREE.Sprite(mat)
    sp.position.set(p.x, p.y - 0.1, p.z)
    sp.scale.set(0.85, 0.85, 1)
    ctx.root.add(sp)
  }
}

/* ------------------------------------------------------------------ */
/*  Minaret + dome landmark (far skyline)                              */
/* ------------------------------------------------------------------ */

export function buildMinaret(ctx, x, z, opts = {}) {
  const { mats } = ctx.mat
  const { height = 15.5, rot = 0 } = opts
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const stone = ctx.mat.pbr('brick', { color: 0xc39a70, rx: 1, ry: 4, normalScale: 1.5, roughness: 1, env: 0.25 })
  const trim = ctx.mat.pbr('concrete', { color: 0xd2b48c, rx: 1, ry: 0.6, roughness: 1, env: 0.25 })
  // square base tower
  addMesh(g, box(2.3, height * 0.62, 2.3), stone, { pos: [0, height * 0.31, 0] })
  addMesh(g, box(2.6, 0.35, 2.6), trim, { pos: [0, height * 0.62, 0], cast: false })
  // balcony
  addMesh(g, new THREE.CylinderGeometry(1.35, 1.0, 0.5, 8), trim, { pos: [0, height * 0.62 + 0.5, 0] })
  addMesh(g, new THREE.CylinderGeometry(1.5, 1.5, 0.12, 8), trim, { pos: [0, height * 0.62 + 0.78, 0], cast: false })
  // upper shaft
  addMesh(g, new THREE.CylinderGeometry(0.72, 0.95, height * 0.3, 8), stone, { pos: [0, height * 0.62 + 0.8 + height * 0.15, 0] })
  addMesh(g, new THREE.CylinderGeometry(1.15, 1.15, 0.22, 8), trim, { pos: [0, height * 0.62 + 0.8 + height * 0.3 + 0.05, 0] })
  // dome
  const domeY = height * 0.62 + 0.8 + height * 0.3 + 0.16
  addMesh(g, new THREE.SphereGeometry(0.86, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8d8468, roughness: 0.7, metalness: 0.15, envMapIntensity: 0.4 }), { pos: [0, domeY, 0], scale: [1, 1.35, 1] })
  addMesh(g, new THREE.CylinderGeometry(0.035, 0.05, 1.5, 6), mats.metalSteel, { pos: [0, domeY + 1.75, 0], cast: false })
  // lit slits
  for (const yy of [0.42, 0.52]) {
    for (const [dx, dz, ry] of [[0, 1.17, 0], [1.17, 0, Math.PI / 2], [-1.17, 0, -Math.PI / 2]]) {
      addMesh(g, new THREE.PlaneGeometry(0.42, 1.0), mats.emissiveWarm, { pos: [dx, height * yy, dz], rot: [0, ry, 0], cast: false })
    }
  }
  addMesh(g, new THREE.PlaneGeometry(0.34, 1.0), mats.emissiveWarm, { pos: [0, height * 0.62 + 2.2, 0.86], rot: [0, 0, 0], cast: false })
  // mark as non-shootable background
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.userData.noShoot = true } })
  return g
}
