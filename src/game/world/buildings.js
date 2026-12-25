import * as THREE from 'three'
import { addMesh, box, barBetween, cylBetween, archShape } from './common.js'
import { mulberry32 } from '../textures.js'

const FACE_NAMES = ['px', 'nx', 'pz', 'nz']

export function facePose(face, w, d, u, v, off = 0) {
  switch (face) {
    case 'pz': return { x: u, y: v, z: d / 2 + off, ry: 0 }
    case 'nz': return { x: -u, y: v, z: -d / 2 - off, ry: Math.PI }
    case 'px': return { x: w / 2 + off, y: v, z: -u, ry: Math.PI / 2 }
    default: return { x: -w / 2 - off, y: v, z: u, ry: -Math.PI / 2 }
  }
}

function mountOnFace(bld, face, u, v, off = 0.04) {
  const pose = facePose(face, bld.w, bld.d, u, v, off)
  const g = new THREE.Group()
  g.position.set(pose.x, pose.y, pose.z)
  g.rotation.y = pose.ry
  bld.group.add(g)
  return g
}

/**
 * Adds a full multi-storey desert town building with PBR masonry, plinth,
 * parapet silhouette and collision. Details (windows, signs, balconies)
 * are attached afterwards with addWindow/addSign/...
 */
export function createBuilding(ctx, cfg) {
  const {
    x, z, w, d, h, style = 'stone', tint = 0xcfa476, rot = 0,
    damage = 0.25, band = 3.65, seed = 1, colliderPad = 0.16, merlons = false,
  } = cfg
  const { mats, pbr } = ctx.mat
  const rand = mulberry32(seed * 7919 + 13)
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  const rxW = Math.max(1, Math.round(w / 3.2))
  const rxD = Math.max(1, Math.round(d / 3.2))
  const ry = Math.max(1, Math.round(h / 3.0))
  const isStone = style === 'stone'
  const wallW = isStone
    ? pbr('brick', { color: tint, rx: rxW, ry, normalScale: 1.7, roughness: 1, env: 0.3 })
    : pbr('concrete', { color: tint, rx: rxW, ry, normalScale: 1.15, roughness: 1, env: 0.3 })
  const wallD = isStone
    ? pbr('brick', { color: tint, rx: rxD, ry, normalScale: 1.7, roughness: 1, env: 0.3 })
    : pbr('concrete', { color: tint, rx: rxD, ry, normalScale: 1.15, roughness: 1, env: 0.3 })
  const trimMat = pbr('concrete', { color: 0xa3917a, rx: 2, ry: 0.6, roughness: 1, env: 0.25 })

  // Main body (box uses 6 material slots; give the X faces depth-scaled texture)
  const body = addMesh(g, box(w, h, d), [wallD, wallD, wallW, wallW, wallW, wallW], { pos: [0, h / 2, 0], name: 'building-body' })
  ctx.shootables.push(body)

  // Plinth
  const plinth = addMesh(g, box(w + 0.26, 0.62, d + 0.26), pbr('concrete', { color: 0x8f7e69, rx: 2, ry: 0.5, normalScale: 1.3, roughness: 1, env: 0.25 }), { pos: [0, 0.31, 0], name: 'plinth' })
  ctx.shootables.push(plinth)

  // Storey band / string course
  if (band && band < h - 1) {
    addMesh(g, box(w + 0.12, 0.14, d + 0.12), trimMat, { pos: [0, band, 0], cast: false })
  }

  // Corner pilasters
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addMesh(g, box(0.3, h, 0.3), pbr('concrete', { color: 0xb29c80, rx: 0.4, ry: Math.round(h / 2.4), normalScale: 1.2, roughness: 1, env: 0.25 }), {
        pos: [sx * (w / 2 - 0.06), h / 2, sz * (d / 2 - 0.06)], cast: false,
      })
    }
  }

  // Broken parapet silhouette
  const parMatW = pbr('brick', { color: tint, rx: 1, ry: 0.45, normalScale: 1.7, roughness: 1, env: 0.3 })
  const parMatD = pbr('brick', { color: tint, rx: 1, ry: 0.45, normalScale: 1.7, roughness: 1, env: 0.3 })
  const addParapetLine = (len, axis) => {
    const n = Math.max(2, Math.round(len / 1.15))
    const seg = len / n
    for (let i = 0; i < n; i++) {
      const r = rand()
      let ph = 0.52 + rand() * 0.16
      if (r < damage * 0.62) {
        if (rand() < 0.45) continue
        ph = 0.14 + rand() * 0.28
      }
      const t = axis === 'w' ? seg - 0.03 : 0.34
      const dd = axis === 'w' ? 0.34 : seg - 0.03
      const p = axis === 'w' ? [-len / 2 + seg * (i + 0.5), 0] : [0, -len / 2 + seg * (i + 0.5)]
      // axis 'w' lines run along X at z = ±d/2; 'd' lines run along Z at x = ±w/2
      const offX = axis === 'w' ? p[0] : 0
      const offZ = axis === 'd' ? p[1] : 0
      if (axis === 'w') {
        for (const sz of [-1, 1]) {
          if (i === 0 || i === n - 1) continue
          addMesh(g, box(t, ph, dd), parMatW, { pos: [offX, h + ph / 2, sz * (d / 2 - 0.17)], cast: true })
        }
      } else {
        for (const sx of [-1, 1]) {
          if (i === 0 || i === n - 1) continue
          addMesh(g, box(dd, ph, t), parMatD, { pos: [sx * (w / 2 - 0.17), h + ph / 2, offZ], cast: true })
        }
      }
    }
    // corners
    for (const s of [-1, 1]) {
      const c = axis === 'w' ? [s * (len / 2 - 0.17), axis === 'w' ? 0 : 0] : null
    }
  }
  addParapetLine(w, 'w')
  addParapetLine(d, 'd')
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const ch = 0.42 + rand() * 0.22
    addMesh(g, box(0.38, ch, 0.38), parMatW, { pos: [sx * (w / 2 - 0.19), h + ch / 2, sz * (d / 2 - 0.19)] })
  }

  // Exposed rebar / splintered beams on heavily damaged roofs
  if (damage > 0.35) {
    for (let i = 0; i < 4; i++) {
      const sx = (rand() < 0.5 ? -1 : 1) * (w / 2 - 0.3 - rand() * 1.2)
      const sz = (rand() < 0.5 ? -1 : 1) * (d / 2 - 0.3 - rand() * 0.4)
      const len = 0.7 + rand() * 0.9
      const a = new THREE.Vector3(sx, h - 0.05, sz)
      const b = new THREE.Vector3(sx + (rand() - 0.5) * 0.9, h + len, sz + (rand() - 0.5) * 0.9)
      const m = cylBetween(g, a, b, 0.035, 0.028, mats.metalRustDark, { radial: 5, cast: true })
      m.userData.noShoot = true
    }
  }

  ctx.addCollider(x, z, w + colliderPad * 2, d + colliderPad * 2, h, 'building', rot)

  return { group: g, w, d, h, x, z, rot, cfg }
}

export function addWindow(ctx, bld, face, u, v, opts = {}) {
  const { mats } = ctx.mat
  const {
    w = 1.0, h = 1.55, arched = false, lit = false, shutters = null, closed = false,
    triplet = false,
  } = opts
  const g = mountOnFace(bld, face, u, v, 0.055)
  const group = triplet ? 3 : 1
  const gap = 0.08

  if (closed) {
    const shMat = mats.metalRust
    addMesh(g, box(w + 0.18, h + 0.16, 0.1), mats.woodDark, { cast: false })
    addMesh(g, box(w, h, 0.06), shMat, { pos: [0, 0, 0.04], cast: false })
    const ribs = 7
    for (let i = 0; i < ribs; i++) {
      addMesh(g, box(w * 0.98, 0.035, 0.035), mats.metalRustDark, { pos: [0, -h / 2 + (i + 0.5) * (h / ribs), 0.08], cast: false })
    }
    return
  }

  const totalW = triplet ? w * 3 + gap * 2 : w
  const cluster = new THREE.Group()
  g.add(cluster)
  for (let k = 0; k < group; k++) {
    const cx = group === 1 ? 0 : (k - 1) * (w + gap)
    const inner = new THREE.Group()
    inner.position.x = cx
    cluster.add(inner)
    const glassMat = lit && (group === 1 || k === 1) ? mats.glassLit : mats.glass
    if (arched) {
      const outer = new THREE.Mesh(new THREE.ShapeGeometry(archShape(w + 0.2, h + 0.18)), mats.sill)
      outer.position.set(0, -h / 2 - 0.09, 0)
      inner.add(outer)
      const pane = new THREE.Mesh(new THREE.ShapeGeometry(archShape(w, h)), glassMat)
      pane.position.set(0, -h / 2, 0.025)
      inner.add(pane)
      // mullions
      addMesh(inner, box(0.045, h * 0.9, 0.04), mats.windowFrame, { pos: [0, -h * 0.05, 0.06], cast: false })
      addMesh(inner, box(w * 0.94, 0.045, 0.04), mats.windowFrame, { pos: [0, 0.05, 0.06], cast: false })
    } else {
      // frame
      addMesh(inner, box(w + 0.2, 0.1, 0.12), mats.sill, { pos: [0, h / 2 + 0.04, 0.02], cast: false })
      addMesh(inner, box(w + 0.2, 0.1, 0.12), mats.sill, { pos: [0, -h / 2 - 0.04, 0.02], cast: false })
      addMesh(inner, box(0.1, h + 0.16, 0.12), mats.sill, { pos: [-w / 2 - 0.04, 0, 0.02], cast: false })
      addMesh(inner, box(0.1, h + 0.16, 0.12), mats.sill, { pos: [w / 2 + 0.04, 0, 0.02], cast: false })
      const pane = addMesh(inner, new THREE.PlaneGeometry(w, h), glassMat, { pos: [0, 0, 0.035], cast: false })
      pane.receiveShadow = false
      // mullions
      addMesh(inner, box(0.05, h, 0.04), mats.windowFrame, { pos: [0, 0, 0.055], cast: false })
      addMesh(inner, box(w, 0.045, 0.04), mats.windowFrame, { pos: [0, h * 0.14, 0.055], cast: false })
      // little sill
      addMesh(inner, box(w + 0.32, 0.08, 0.24), mats.sill, { pos: [0, -h / 2 - 0.14, 0.08], cast: false })
    }
    if (shutters) {
      const sm = shutters === 'teal' ? mats.shutterTeal : shutters === 'blue' ? mats.shutterBlue : mats.shutterBrown
      const sw = w * 0.34
      for (const s of [-1, 1]) {
        addMesh(inner, box(sw, h * 0.98, 0.055), sm, {
          pos: [s * (w / 2 + sw / 2 + 0.14), 0, 0.075], cast: false,
        })
        addMesh(inner, box(0.045, h * 0.9, 0.03), mats.woodDark, { pos: [s * (w / 2 + sw / 2 + 0.14), 0, 0.11], cast: false })
      }
    }
  }
}

export function addDoor(ctx, bld, face, u, vBottom, opts = {}) {
  const { mats } = ctx.mat
  const { w = 1.15, h = 2.35, arched = false, style = 'wood', lit = false } = opts
  const g = mountOnFace(bld, face, u, vBottom + h / 2, 0.07)
  const frameMat = style === 'metal' ? mats.metalDark : mats.woodDark
  if (arched) {
    const outer = new THREE.Mesh(new THREE.ShapeGeometry(archShape(w + 0.28, h + 0.22)), mats.sill)
    outer.position.set(0, -h / 2 - 0.1, 0)
    outer.castShadow = false
    g.add(outer)
    const panel = new THREE.Mesh(new THREE.ShapeGeometry(archShape(w, h)), style === 'metal' ? mats.metalTeal : mats.woodDark)
    panel.position.set(0, -h / 2, 0.025)
    g.add(panel)
  } else {
    addMesh(g, box(w + 0.26, 0.12, 0.16), mats.sill, { pos: [0, h / 2 + 0.08, 0.02], cast: false })
    addMesh(g, box(0.13, h + 0.18, 0.16), mats.sill, { pos: [-w / 2 - 0.065, 0, 0.02], cast: false })
    addMesh(g, box(0.13, h + 0.18, 0.16), mats.sill, { pos: [w / 2 + 0.065, 0, 0.02], cast: false })
    addMesh(g, box(w, h, 0.07), style === 'metal' ? mats.metalTeal : mats.woodDark, { pos: [0, 0, 0.03], cast: false })
    // door panel inset
    addMesh(g, box(w * 0.72, h * 0.38, 0.03), style === 'metal' ? mats.metalTeal : mats.wood, { pos: [0, h * 0.21, 0.07], cast: false })
    addMesh(g, box(w * 0.72, h * 0.32, 0.03), style === 'metal' ? mats.metalTeal : mats.wood, { pos: [0, -h * 0.22, 0.07], cast: false })
  }
  // handle
  const handle = addMesh(g, new THREE.SphereGeometry(0.045, 8, 6), mats.metalSteel, { pos: [w * 0.3, -h * 0.02, 0.11], cast: false })
  handle.receiveShadow = false
  // concrete step
  addMesh(g, box(w + 0.5, 0.16, 0.45), mats.concrete, { pos: [0, -h / 2 - 0.08, 0.22], cast: false })
  if (lit) {
    addMesh(g, box(0.14, 0.2, 0.1), mats.emissiveWarm, { pos: [w / 2 + 0.35, h / 2 - 0.15, 0.13], cast: false })
  }
}

export function addSign(ctx, bld, face, u, v, key, width = 2.6, height = 0.82, opts = {}) {
  const { mats } = ctx.mat
  const g = mountOnFace(bld, face, u, v, 0.065)
  const frame = opts.frame || mats.woodDark
  addMesh(g, box(width + 0.14, height + 0.14, 0.07), frame, { cast: true })
  const tex = ctx.mat.signs[key]
  const mat = ctx.mat.signMat(key, opts.glow ?? 0.14)
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat)
  plane.position.z = 0.045
  plane.castShadow = false
  g.add(plane)
  if (opts.spots !== false) {
    // two little gooseneck lamps casting painted pools of light on the sign
    for (const s of [-1, 1]) {
      const a = new THREE.Vector3(s * width * 0.34, height / 2 + 0.08, 0.12)
      const b = new THREE.Vector3(s * width * 0.32, height / 2 + 0.32, 0.42)
      const arm = cylBetween(g, a, b, 0.022, 0.022, mats.metalBlack, { radial: 5, cast: false })
      arm.userData.noShoot = true
      addMesh(g, new THREE.SphereGeometry(0.055, 7, 5), mats.emissiveWarm, { pos: [b.x, b.y - 0.03, b.z + 0.02], cast: false })
    }
  }
}

export function addAwning(ctx, bld, face, u, v, width, depth, matKey, opts = {}) {
  const { mats } = ctx.mat
  const tilt = opts.tilt ?? 0.28
  const g = mountOnFace(bld, face, u, v, 0.07)
  const repeatX = Math.max(1, Math.round((width / 2.6) * 2) / 2)
  const mat = ctx.mat.awningMat(matKey, repeatX)
  const cloth = addMesh(g, box(width, 0.035, depth), mat, {
    pos: [0, -Math.sin(tilt) * depth * 0.5, Math.cos(tilt) * depth * 0.5],
    rot: [tilt, 0, 0],
  })
  ctx.shootables.push(cloth)
  // scalloped valance
  addMesh(g, box(width, 0.25, 0.025), mat, {
    pos: [0, -Math.sin(tilt) * depth - 0.11, Math.cos(tilt) * depth + 0.01], cast: false,
  })
  // support rods
  for (const s of [-1, 1]) {
    const a = new THREE.Vector3(s * (width / 2 - 0.06), -0.06, 0.02)
    const b = new THREE.Vector3(s * (width / 2 - 0.06), -Math.sin(tilt) * depth - 0.01, Math.cos(tilt) * depth)
    const rod = cylBetween(g, a, b, 0.018, 0.018, mats.metalDark, { radial: 5, cast: false })
    rod.userData.noShoot = true
  }
}

export function addBalcony(ctx, bld, face, u, v, width = 3.8, depth = 1.0) {
  const { mats } = ctx.mat
  const g = mountOnFace(bld, face, u, v, 0.04)
  const wood = mats.woodDark
  // slab
  const slab = addMesh(g, box(width, 0.12, depth), mats.woodPlank, { pos: [0, 0, depth / 2] })
  ctx.shootables.push(slab)
  // corbels
  for (const s of [-0.38, 0.38]) {
    addMesh(g, box(0.13, 0.3, 0.55), wood, { pos: [s * width, -0.2, 0.24], rot: [0.5, 0, 0] })
  }
  // outer posts + rails
  for (const s of [-1, 1]) {
    addMesh(g, box(0.085, 1.04, 0.085), wood, { pos: [s * (width / 2 - 0.04), 0.54, depth - 0.04] })
    addMesh(g, box(0.07, 0.075, depth), wood, { pos: [s * (width / 2 - 0.04), 1.0, depth / 2] })
    addMesh(g, box(0.065, 0.065, depth), wood, { pos: [s * (width / 2 - 0.04), 0.34, depth / 2] })
    for (let k = 1; k < 4; k++) {
      addMesh(g, box(0.045, 0.66, 0.045), wood, { pos: [s * (width / 2 - 0.04), 0.67, (depth * k) / 4], cast: false })
    }
  }
  // front railing
  addMesh(g, box(width, 0.075, 0.075), wood, { pos: [0, 1.02, depth - 0.04] })
  addMesh(g, box(width, 0.065, 0.065), wood, { pos: [0, 0.34, depth - 0.04] })
  addMesh(g, box(width - 0.18, 0.05, 0.05), wood, { pos: [0, 0.68, depth - 0.04], cast: false })
  const n = Math.max(6, Math.round(width / 0.2))
  for (let i = 1; i < n; i++) {
    const x = -width / 2 + (width * i) / n
    addMesh(g, box(0.042, 0.66, 0.042), wood, { pos: [x, 0.68, depth - 0.04], cast: false })
  }
  // a hanging rug over the rail (soft colour accent)
  const rug = addMesh(g, box(0.92, 0.72, 0.025), mats.clothRed, { pos: [width * 0.2, 0.72, depth + 0.02], cast: false })
  rug.userData.noShoot = true
  addMesh(g, box(0.98, 0.05, 0.03), mats.clothCream, { pos: [width * 0.2, 0.37, depth + 0.022], cast: false })
}

export function addAC(ctx, bld, face, u, v) {
  const { mats } = ctx.mat
  const g = mountOnFace(bld, face, u, v, 0.24)
  addMesh(g, box(0.92, 0.56, 0.42), mats.metalWhite)
  addMesh(g, new THREE.CylinderGeometry(0.21, 0.21, 0.045, 16), mats.metalDark, { pos: [0.12, 0, 0.22], rot: [Math.PI / 2, 0, 0], cast: false })
  addMesh(g, new THREE.TorusGeometry(0.21, 0.025, 6, 16), mats.metalSteel, { pos: [0.12, 0, 0.245], cast: false })
  addMesh(g, box(0.08, 0.06, 0.5), mats.metalDark, { pos: [-0.3, 0.29, 0.12], cast: false })
  addMesh(g, box(0.08, 0.4, 0.06), mats.metalDark, { pos: [-0.38, -0.45, -0.12], cast: false })
  // bracket
  addMesh(g, box(1.02, 0.05, 0.48), mats.metalRustDark, { pos: [0, -0.31, 0.02], cast: false })
}

export function addRooftopDetails(ctx, bld, cfg = {}) {
  const { mats } = ctx.mat
  const { w, d, h, group: g } = bld
  if (cfg.waterTank) {
    const [tx, tz] = cfg.waterTank
    const tank = new THREE.Group()
    tank.position.set(tx, h, tz)
    g.add(tank)
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      addMesh(tank, box(0.08, 0.55, 0.08), mats.metalRustDark, { pos: [sx * 0.42, 0.275, sz * 0.42] })
    }
    addMesh(tank, box(1.05, 0.06, 1.05), mats.metalRustDark, { pos: [0, 0.55, 0] })
    addMesh(tank, new THREE.CylinderGeometry(0.55, 0.55, 1.25, 14), mats.metalDark, { pos: [0, 1.22, 0] })
    addMesh(tank, new THREE.CylinderGeometry(0.57, 0.57, 0.06, 14), mats.metalRustDark, { pos: [0, 1.3, 0], cast: false })
    addMesh(tank, new THREE.CylinderGeometry(0.2, 0.57, 0.22, 14), mats.metalRust, { pos: [0, 1.96, 0] })
  }
  if (cfg.dish) {
    const [dx, dz, tilt = 0.5, yaw = 0.7] = cfg.dish
    const dish = new THREE.Group()
    dish.position.set(dx, h + 0.55, dz)
    dish.rotation.set(0, yaw, 0)
    g.add(dish)
    addMesh(dish, new THREE.CylinderGeometry(0.045, 0.06, 1.05, 6), mats.metalDark, { pos: [0, 0.45, 0] })
    addMesh(dish, box(0.5, 0.05, 0.08), mats.metalDark, { pos: [0, 0.93, 0] })
    const bowl = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshStandardMaterial({ color: 0xc9c6bb, roughness: 0.6, metalness: 0.45, side: THREE.DoubleSide, envMapIntensity: 0.8 }),
    )
    bowl.position.set(0, 1.06, 0)
    bowl.rotation.x = Math.PI * 0.62
    bowl.rotation.z = tilt
    dish.add(bowl)
    dish.add((() => { const feed = addMesh(dish, new THREE.SphereGeometry(0.06, 6, 5), mats.metalDark, { pos: [0, 1.38, 0.34], cast: false }); return feed })())
  }
  if (cfg.antenna) {
    const [ax, az] = cfg.antenna
    const tall = 2.6
    addMesh(g, box(0.06, tall, 0.06), mats.metalDark, { pos: [ax, h + tall / 2, az] })
    for (let i = 0; i < 3; i++) {
      addMesh(g, box(0.85 - i * 0.16, 0.035, 0.035), mats.metalDark, { pos: [ax, h + 1.55 + i * 0.42, az], cast: false })
    }
  }
}

export { FACE_NAMES }
