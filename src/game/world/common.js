import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z)
export const UP = new THREE.Vector3(0, 1, 0)
export const FWD = new THREE.Vector3(0, 0, 1)

/** Add a mesh with sensible defaults. */
export function addMesh(parent, geo, mat, opts = {}) {
  const mesh = new THREE.Mesh(geo, mat)
  const p = opts.pos || [0, 0, 0]
  mesh.position.set(p[0], p[1], p[2])
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2], opts.order || 'XYZ')
  if (opts.scale) {
    if (typeof opts.scale === 'number') mesh.scale.setScalar(opts.scale)
    else mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2])
  }
  mesh.castShadow = opts.cast !== false
  mesh.receiveShadow = opts.receive !== false
  mesh.name = opts.name || ''
  parent.add(mesh)
  return mesh
}

export function box(w, h, d) { return new THREE.BoxGeometry(w, h, d) }
export function rbox(w, h, d, r = 0.05, seg = 2) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001))
}

/** Box-shaped bar spanning from a to b (local coordinates of parent). */
export function barBetween(parent, a, b, thickness, mat, opts = {}) {
  const dir = new THREE.Vector3().subVectors(b, a)
  const len = dir.length()
  const depth = opts.depth || thickness
  const geo = new THREE.BoxGeometry(thickness, depth, len)
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.copy(a).addScaledVector(dir, 0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.normalize())
  mesh.castShadow = opts.cast !== false
  mesh.receiveShadow = opts.receive !== false
  parent.add(mesh)
  return mesh
}

/** Tapered cylinder spanning from a to b. */
export function cylBetween(parent, a, b, rA, rB, mat, opts = {}) {
  const dir = new THREE.Vector3().subVectors(b, a)
  const len = dir.length()
  const geo = new THREE.CylinderGeometry(rB, rA, len, opts.radial || 8, 1, false)
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.copy(a).addScaledVector(dir, 0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  mesh.castShadow = opts.cast !== false
  mesh.receiveShadow = opts.receive !== false
  parent.add(mesh)
  return mesh
}

/** Add every mesh under an object to the bullet-collision list. */
export function collectShootables(obj, list) {
  obj.traverse((child) => {
    if (child.isMesh && !child.userData.noShoot && child.userData.explosive == null) list.push(child)
  })
}

/** Flat arch shape (rectangle with semicircular top), anchored at bottom centre. */
export function archShape(w, h) {
  const s = new THREE.Shape()
  const r = w / 2
  const spring = Math.max(0.01, h - r)
  s.moveTo(-r, 0)
  s.lineTo(r, 0)
  s.lineTo(r, spring)
  s.absarc(0, spring, r, 0, Math.PI, false)
  s.lineTo(-r, 0)
  return s
}

/** Pointed (two-centred) desert arch anchored at bottom centre. */
export function pointedArchShape(w, h, shoulder = 0.6) {
  const s = new THREE.Shape()
  const hw = w / 2
  const spring = h * shoulder
  s.moveTo(-hw, 0)
  s.lineTo(hw, 0)
  s.lineTo(hw, spring)
  s.quadraticCurveTo(hw * 0.9, h * 0.84, 0, h)
  s.quadraticCurveTo(-hw * 0.9, h * 0.84, -hw, spring)
  s.lineTo(-hw, 0)
  return s
}

/** Draw an irregular tip at the top of a building ridge. */
export function rotateAround(p, cx, cz, angle) {
  const dx = p.x - cx
  const dz = p.z - cz
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return { x: cx + dx * c - dz * s, z: cz + dx * s + dz * c }
}
