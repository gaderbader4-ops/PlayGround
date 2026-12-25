import * as THREE from 'three'
import { addMesh, box, barBetween, cylBetween, collectShootables } from './common.js'

/** Burnt-out pickup truck used as hard cover in the plaza. Local forward = +Z. */
export function buildTruck(ctx, x = 3.4, z = -2.3, rot = -0.32) {
  const { mats } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  const tilt = new THREE.Group()
  tilt.rotation.z = 0.035
  g.add(tilt)

  // Chassis & lower body
  addMesh(tilt, box(1.78, 0.26, 4.42), mats.metalChar, { pos: [0, 0.62, 0] })
  addMesh(tilt, box(1.94, 0.48, 4.5), mats.metalRustDark, { pos: [0, 0.93, 0] })
  // Hood (slightly crumpled)
  addMesh(tilt, box(1.8, 0.12, 1.32), mats.metalRustDark, { pos: [0, 1.25, 1.55], rot: [-0.035, 0, 0.012] })
  addMesh(tilt, box(1.66, 0.05, 1.05), mats.metalChar, { pos: [0.06, 1.33, 1.5], rot: [0.07, 0.03, 0.05] })
  addMesh(tilt, box(1.84, 0.2, 1.48), mats.metalChar, { pos: [0, 1.08, 1.6] })
  // Cab sills + roof + interior shell
  addMesh(tilt, box(1.88, 0.5, 1.64), mats.metalRustDark, { pos: [0, 1.34, 0.03] })
  addMesh(tilt, box(1.62, 0.58, 1.34), mats.metalChar, { pos: [0, 1.56, -0.03] })
  addMesh(tilt, box(1.7, 0.1, 1.52), mats.metalChar, { pos: [0.03, 1.95, -0.05], rot: [0, 0, -0.025] })
  // Pillars
  for (const sx of [-1, 1]) {
    addMesh(tilt, box(0.085, 0.7, 0.1), mats.metalChar, { pos: [sx * 0.85, 1.63, 0.72], rot: [-0.3, 0, 0] })
    addMesh(tilt, box(0.085, 0.66, 0.1), mats.metalChar, { pos: [sx * 0.86, 1.63, -0.62] })
    addMesh(tilt, box(0.07, 0.06, 1.35), mats.metalRustDark, { pos: [sx * 0.87, 1.29, 0.04] })
  }
  // Burnt seats + steering wheel
  for (const sx of [-0.42, 0.42]) {
    addMesh(tilt, box(0.5, 0.12, 0.5), mats.metalRustDark, { pos: [sx, 1.36, -0.18], rot: [-0.08, 0, 0] })
    addMesh(tilt, box(0.5, 0.54, 0.1), mats.metalRustDark, { pos: [sx, 1.62, -0.46], rot: [-0.2, 0, 0] })
  }
  addMesh(tilt, new THREE.TorusGeometry(0.16, 0.026, 6, 14), mats.metalChar, { pos: [-0.42, 1.6, 0.4], rot: [0.95, 0, 0] })
  // Roof rack
  for (const sz of [-0.55, 0.3]) addMesh(tilt, box(1.42, 0.04, 0.045), mats.metalRustDark, { pos: [0, 2.04, sz] })
  for (const sx of [-0.66, 0.66]) addMesh(tilt, box(0.045, 0.04, 1.0), mats.metalRustDark, { pos: [sx, 2.04, -0.1] })

  // Bed sides + tailgate
  for (const sx of [-1, 1]) {
    addMesh(tilt, box(0.085, 0.52, 1.72), mats.metalRustDark, { pos: [sx * 0.93, 1.15, -1.36] })
    addMesh(tilt, box(0.11, 0.06, 1.74), mats.metalChar, { pos: [sx * 0.93, 1.43, -1.36] })
  }
  addMesh(tilt, box(1.92, 0.5, 0.085), mats.metalRustDark, { pos: [0, 1.14, -2.22] })
  addMesh(tilt, box(1.8, 0.04, 1.72), mats.metalChar, { pos: [0, 0.94, -1.36] })
  // Cargo left in the bed
  addMesh(tilt, box(0.72, 0.36, 0.52), mats.crate, { pos: [0.38, 1.0, -1.5], rot: [0, 0.22, 0] })
  addMesh(tilt, new THREE.CylinderGeometry(0.23, 0.23, 0.7, 12), mats.olive, { pos: [-0.36, 1.0, -1.3], rot: [0, 0, Math.PI / 2] }).userData.noShoot = true

  // Front grille, lights & bumper
  addMesh(tilt, box(1.05, 0.3, 0.07), mats.metalChar, { pos: [0, 1.06, 2.27] })
  for (let i = -2; i <= 2; i++) addMesh(tilt, box(0.06, 0.26, 0.05), mats.metalRust, { pos: [i * 0.2, 1.06, 2.31], cast: false })
  for (const sx of [-1, 1]) {
    const ring = addMesh(tilt, new THREE.CylinderGeometry(0.145, 0.145, 0.07, 14), sx < 0 ? mats.metalChar : mats.glass, { pos: [sx * 0.74, 1.07, 2.29], rot: [Math.PI / 2, 0, 0], cast: false })
    ring.userData.noShoot = true
    addMesh(tilt, new THREE.TorusGeometry(0.15, 0.025, 6, 14), mats.metalRustDark, { pos: [sx * 0.74, 1.07, 2.33], cast: false }).userData.noShoot = true
  }
  addMesh(tilt, box(1.98, 0.16, 0.16), mats.metalRustDark, { pos: [0, 0.76, 2.32] })
  addMesh(tilt, box(1.9, 0.12, 0.14), mats.metalRust, { pos: [0, 0.82, -2.3] })
  addMesh(tilt, box(0.44, 0.14, 0.03), mats.metalWhite, { pos: [0, 0.82, -2.38], cast: false })
  // Rear lights
  for (const sx of [-1, 1]) addMesh(tilt, box(0.2, 0.16, 0.04), mats.emissiveRed, { pos: [sx * 0.76, 1.21, -2.27], cast: false }).userData.noShoot = true

  // Fenders
  for (const sx of [-1, 1]) {
    for (const sz of [1.46, -1.46]) {
      addMesh(tilt, box(0.2, 0.2, 0.95), mats.metalChar, { pos: [sx * 0.95, 0.95, sz] })
    }
  }
  // Wheels (rear-right missing → burnt out)
  const wheelPositions = [[0.96, 0.44, 1.46], [-0.96, 0.44, 1.46], [0.96, 0.44, -1.46]]
  for (const [wx, wy, wz] of wheelPositions) {
    addMesh(tilt, new THREE.CylinderGeometry(0.42, 0.42, 0.28, 16), mats.rubber, { pos: [wx, wy, wz], rot: [0, 0, Math.PI / 2] })
    addMesh(tilt, new THREE.CylinderGeometry(0.21, 0.21, 0.3, 12), mats.metalRust, { pos: [wx, wy, wz], rot: [0, 0, Math.PI / 2], cast: false })
  }
  addMesh(tilt, new THREE.CylinderGeometry(0.19, 0.19, 0.09, 12), mats.metalRustDark, { pos: [-0.98, 0.46, -1.46], rot: [0, 0, Math.PI / 2], cast: false })

  // Sand drift swallowing the tires
  for (const [dx, dz, r, sy] of [[0.7, 1.3, 1.2, 0.75], [-0.9, 0.4, 1.0, 0.6], [0.4, -1.8, 1.3, 0.65]]) {
    addMesh(g, new THREE.CircleGeometry(r, 18), ctx.mat.sandPatchMat, {
      pos: [dx, 0.03, dz], rot: [-Math.PI / 2, 0, dx * 1.7], scale: [1, sy, 1], cast: false, receive: false,
    }).userData.noShoot = true
  }

  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 3.0, 4.9, 1.9, 'vehicle', rot)
  return g
}

/** Weathered shipping container with corrugated ribs and faded stencils. */
export function buildContainer(ctx, x = -13.4, z = -26.0, rot = 0.1) {
  const { mats, px } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)
  const W = 2.55, H = 2.6, L = 7.4
  const bodyMat = mats.metalTeal
  const body = addMesh(g, box(W, H, L), bodyMat, { pos: [0, H / 2 + 0.08, 0] })
  body.name = 'container-body'
  // corner posts & rails
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addMesh(g, box(0.16, H + 0.06, 0.16), mats.metalRustDark, { pos: [sx * W / 2, H / 2 + 0.08, sz * L / 2] })
  }
  for (const sy of [0.12, H + 0.04]) {
    for (const sx of [-1, 1]) addMesh(g, box(0.1, 0.14, L + 0.04), mats.metalRustDark, { pos: [sx * W / 2, sy + 0.02, 0] })
    for (const sz of [-1, 1]) addMesh(g, box(W + 0.04, 0.14, 0.1), mats.metalRustDark, { pos: [0, sy + 0.02, sz * L / 2] })
  }
  // Corrugated side ribs (both long sides)
  const ribs = 22
  for (let i = 0; i < ribs; i++) {
    const rz = -L / 2 + 0.35 + (i / (ribs - 1)) * (L - 0.7)
    for (const sx of [-1, 1]) {
      addMesh(g, box(0.075, H - 0.34, 0.17), bodyMat, { pos: [sx * (W / 2 + 0.025), H / 2 + 0.08, rz], cast: false })
    }
  }
  // Roof ribs
  for (let i = 0; i < 10; i++) {
    addMesh(g, box(W - 0.3, 0.035, 0.14), mats.metalTeal, { pos: [0, H + 0.1, -L / 2 + 0.5 + i * 0.7], cast: false })
  }
  // Door end (facing the plaza, +Z)
  for (const sx of [-1, 1]) {
    addMesh(g, box(W / 2 - 0.09, H - 0.28, 0.08), mats.metalTeal, { pos: [sx * W / 4, H / 2 + 0.08, L / 2 + 0.03] })
    for (const bx of [-0.18, 0.18]) {
      addMesh(g, box(0.045, H - 0.36, 0.05), mats.metalSteel, { pos: [sx * W / 4 + bx, H / 2 + 0.08, L / 2 + 0.09], cast: false })
    }
    addMesh(g, box(0.14, 0.06, 0.08), mats.metalSteel, { pos: [sx * 0.28, H / 2 + 0.08, L / 2 + 0.11], cast: false })
  }
  // Lock rods + handles
  addMesh(g, box(0.05, H - 0.3, 0.06), mats.metalSteel, { pos: [0, H / 2 + 0.08, L / 2 + 0.12], cast: false })
  addMesh(g, box(0.36, 0.06, 0.08), mats.metalSteel, { pos: [0.2, H / 2 + 0.02, L / 2 + 0.14], rot: [0, 0, -0.3], cast: false })
  // Stencils on the side facing the plaza
  addMesh(g, new THREE.PlaneGeometry(3.0, 0.95), ctx.mat.stencilMats.cargo, { pos: [W / 2 + 0.07, H * 0.62, 1.2], rot: [0, Math.PI / 2, 0], cast: false }).userData.noShoot = true
  void px
  // Rust patches / tarps
  addMesh(g, box(W + 0.06, 0.9, 1.1), mats.metalRust, { pos: [0.02, 0.62, -1.8], rot: [0, 0, 0.01], cast: false }).userData.noShoot = true
  addMesh(g, box(1.4, 0.035, 2.2), mats.clothOlive, { pos: [0.2, H + 0.14, 2.0], cast: false }).userData.noShoot = true
  // Wooden crate & pallet beside the doors
  addMesh(g, box(1.05, 0.75, 1.05), mats.crate, { pos: [W / 2 + 0.68, 0.42, L / 2 - 0.8], rot: [0, 0.2, 0] })
  addMesh(g, new THREE.PlaneGeometry(0.8, 0.3), ctx.mat.stencilMats.ammo, { pos: [W / 2 + 0.70 + 0.5, 0.45, L / 2 - 0.8 + 0.17], rot: [0, Math.PI / 2 + 0.2, 0], cast: false }).userData.noShoot = true

  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, W + 1.4, L + 0.3, H, 'container', rot)
  return g
}

/** Downed utility helicopter resting at the edge of the square. Local nose = +Z. */
export function buildHelicopter(ctx, x = 12.2, z = -26.9, rot = -0.56) {
  const { mats } = ctx.mat
  const g = new THREE.Group()
  g.position.set(x, 0, z)
  g.rotation.y = rot
  ctx.root.add(g)

  const h = new THREE.Group()
  h.position.y = 0.12
  h.rotation.z = 0.19
  h.rotation.x = -0.07
  g.add(h)

  // Fuselage
  const bodyGeo = new THREE.SphereGeometry(1, 18, 12)
  addMesh(h, bodyGeo, mats.heliPaint, { pos: [0, 1.9, 0.0], scale: [1.02, 0.96, 1.95] })
  addMesh(h, bodyGeo, mats.heliPaint, { pos: [0, 1.82, 1.25], scale: [0.86, 0.78, 1.0] })
  // Belly & engine deck
  addMesh(h, box(1.34, 0.5, 2.8), mats.heliDark, { pos: [0, 1.32, 0.1] })
  addMesh(h, box(1.16, 0.42, 1.42), mats.heliDark, { pos: [0, 2.7, -0.05] })
  // Tinted canopy (low-poly faceted bubble)
  addMesh(h, new THREE.IcosahedronGeometry(0.72, 1), mats.glass, { pos: [0, 2.0, 1.8], scale: [0.98, 0.86, 1.1] })
  // canopy framing
  for (const sx of [-1, 1]) {
    barBetween(h, new THREE.Vector3(sx * 0.74, 1.48, 1.32), new THREE.Vector3(sx * 0.52, 2.58, 1.32), 0.055, mats.heliDark)
  }
  barBetween(h, new THREE.Vector3(-0.52, 2.56, 1.32), new THREE.Vector3(0.52, 2.56, 1.32), 0.07, mats.heliDark)
  // Open side door + dark cabin opening
  addMesh(h, box(0.06, 0.78, 0.95), mats.metalChar, { pos: [1.0, 1.95, 0.42], rot: [0, 0, 0.05], cast: false })
  addMesh(h, box(0.08, 1.25, 0.88), mats.heliPaint, { pos: [1.46, 2.36, 0.45], rot: [0, 0, -1.05] })
  // Windows
  addMesh(h, box(0.05, 0.42, 0.62), mats.glass, { pos: [-1.01, 2.08, 0.55], rot: [0, 0, 0.08], cast: false })
  addMesh(h, box(0.05, 0.42, 0.5), mats.glass, { pos: [-0.99, 2.06, -0.42], cast: false })
  // White stripe / tail number band
  addMesh(h, box(2.07, 0.16, 1.3), mats.metalWhite, { pos: [0, 1.92, -0.75], cast: false }).scale.set(1.0, 1, 1)

  // Tail boom and fin
  cylBetween(h, new THREE.Vector3(0, 2.06, -1.55), new THREE.Vector3(0, 2.62, -5.05), 0.33, 0.14, mats.heliPaint, { radial: 10 })
  addMesh(h, box(0.1, 1.5, 0.92), mats.heliPaint, { pos: [0, 3.14, -5.02], rot: [-0.42, 0, 0] })
  addMesh(h, box(1.62, 0.075, 0.5), mats.heliPaint, { pos: [0, 2.56, -4.46] })
  // Tail rotor (two snapped blades)
  addMesh(h, new THREE.CylinderGeometry(0.1, 0.1, 0.24, 10), mats.heliDark, { pos: [0.16, 3.02, -5.36], rot: [0, 0, Math.PI / 2] })
  addMesh(h, box(0.035, 1.35, 0.16), mats.metalChar, { pos: [0.3, 3.36, -5.4], rot: [0.35, 0, 0.2] })
  addMesh(h, box(0.035, 0.72, 0.15), mats.metalChar, { pos: [0.3, 2.66, -5.3], rot: [-0.5, 0, -0.2] })

  // Engine exhausts
  for (const sx of [-1, 1]) {
    addMesh(h, new THREE.CylinderGeometry(0.13, 0.16, 0.5, 10), mats.metalRustDark, { pos: [sx * 0.62, 2.72, -0.7], rot: [1.12, 0, 0] })
  }
  // Rotor mast & blades
  addMesh(h, new THREE.CylinderGeometry(0.13, 0.18, 0.46, 10), mats.heliDark, { pos: [0, 3.14, 0.05] })
  addMesh(h, new THREE.CylinderGeometry(0.33, 0.33, 0.12, 12), mats.heliDark, { pos: [0, 3.4, 0.05] })
  const bladeMat = mats.heliDark
  const blades = [
    { ang: 0.35, len: 5.3, droop: -0.05 },
    { ang: 0.35 + Math.PI * 0.5, len: 5.1, droop: 0.03 },
    { ang: 0.35 + Math.PI, len: 4.2, droop: 0.05 },
    { ang: 0.35 + Math.PI * 1.5, len: 2.4, droop: 0.28 },
  ]
  for (const b of blades) {
    const blade = new THREE.Group()
    blade.position.set(0, 3.44, 0.05)
    blade.rotation.y = b.ang
    blade.rotation.x = b.droop
    h.add(blade)
    addMesh(blade, box(0.36, 0.045, b.len), bladeMat, { pos: [0, 0, -b.len / 2 - 0.15] })
    addMesh(blade, box(0.42, 0.06, 0.3), bladeMat, { pos: [0, 0, -0.2], cast: false })
  }
  // Landing skids
  for (const sx of [-1, 1]) {
    cylBetween(h, new THREE.Vector3(sx * 0.96, 0.2, -1.55), new THREE.Vector3(sx * 0.96, 0.2, 1.55), 0.075, 0.075, mats.heliDark, { radial: 7 })
    cylBetween(h, new THREE.Vector3(sx * 0.9, 0.22, 0.85), new THREE.Vector3(sx * 0.72, 1.12, 0.95), 0.055, 0.055, mats.heliDark, { radial: 6 })
    cylBetween(h, new THREE.Vector3(sx * 0.9, 0.22, -0.95), new THREE.Vector3(sx * 0.72, 1.12, -0.95), 0.055, 0.055, mats.heliDark, { radial: 6 })
  }
  // Crumpled nose + scorch
  addMesh(h, new THREE.SphereGeometry(0.36, 10, 7), mats.metalChar, { pos: [0.25, 1.33, 2.16], scale: [1.3, 0.7, 0.8], rot: [0.2, 0, 0.3] })

  // Sand drift & rubble around the wreck
  for (const [dx, dz, r, sy] of [[0.6, 0.6, 2.0, 1.1], [-1.3, -0.7, 1.7, 0.9], [0.8, -1.8, 1.6, 0.8]]) {
    addMesh(g, new THREE.CircleGeometry(r, 20), ctx.mat.sandPatchMat, { pos: [dx, 0.035, dz], rot: [-Math.PI / 2, 0, dx * 2], scale: [1, sy, 1], cast: false, receive: false }).userData.noShoot = true
  }

  collectShootables(g, ctx.shootables)
  ctx.addCollider(x, z, 3.7, 8.3, 2.7, 'heli', rot)
  return g
}
