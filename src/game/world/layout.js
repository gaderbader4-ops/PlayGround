import * as THREE from 'three'
import { createBuilding, addWindow, addDoor, addSign, addAwning, addBalcony, addAC, addRooftopDetails } from './buildings.js'
import { buildTruck, buildContainer, buildHelicopter } from './vehicles.js'
import {
  buildSandbagWall, buildSandbagArc, buildBarrel, buildCrate, buildAmmoCrate, buildJersey,
  buildPalm, buildStreetLamp, buildStall, buildTires,
} from './props.js'
import {
  buildGateWall, buildFlag, buildWatchtower, buildTent, buildDebris, buildStringLights, buildMinaret,
} from './structures.js'

export const SPAWN_POINTS = [
  { id: 'north', x: 0.0, z: -26.8, ways: [[0.0, -20.8], [-0.4, -16.4]], weight: 3 },
  { id: 'northL', x: -2.0, z: -26.2, ways: [[-1.0, -20.8], [-1.1, -16.6]], weight: 3 },
  { id: 'northR', x: 2.0, z: -26.4, ways: [[1.1, -20.8], [1.0, -16.6]], weight: 3 },
  { id: 'west', x: -15.8, z: -5.6, ways: [[-11.4, -5.6], [-9.3, -4.5]], weight: 2 },
  { id: 'east', x: 15.4, z: -6.0, ways: [[11.4, -6.0], [9.4, -4.8]], weight: 2 },
  { id: 'sw', x: -13.4, z: 7.25, ways: [[-10.4, 7.25], [-8.6, 6.3]], weight: 2 },
  { id: 'se', x: 13.8, z: 7.35, ways: [[10.2, 7.35], [8.9, 6.2]], weight: 2 },
]

function rotToward(x, z, tx, tz) {
  return Math.atan2(tx - x, tz - z)
}

export function buildTown(ctx) {
  /* ============================================================ */
  /*  Main buildings around the plaza                              */
  /* ============================================================ */

  // --- NW: "مقهى النخيل" ------------------------------------------------
  {
    const b = createBuilding(ctx, { x: -12.4, z: -11.8, w: 10.6, d: 8.6, h: 7.7, style: 'stone', tint: 0xdcb184, band: 0, damage: 0.26, seed: 11 })
    // south face (faces down the plaza's west street)
    addDoor(ctx, b, 'pz', 2.9, 0.62, { w: 1.15, h: 2.35, arched: true })
    addSign(ctx, b, 'pz', 2.9, 3.42, 'cafe', 2.9, 0.9, { glow: 0.3 })
    addAwning(ctx, b, 'pz', 2.9, 2.86, 3.4, 1.05, 'red')
    addWindow(ctx, b, 'pz', -3.45, 2.05, { w: 0.95, h: 1.5, shutters: 'teal' })
    addWindow(ctx, b, 'pz', -0.75, 2.05, { w: 0.95, h: 1.5, shutters: 'brown' })
    addBalcony(ctx, b, 'pz', 2.9, 4.06, 3.2, 0.92)
    addWindow(ctx, b, 'pz', 2.9, 5.12, { w: 1.05, h: 1.75, arched: true, lit: true })
    addWindow(ctx, b, 'pz', -3.45, 5.25, { w: 0.95, h: 1.45, shutters: 'brown' })
    addWindow(ctx, b, 'pz', -0.75, 5.25, { w: 0.95, h: 1.45, lit: true })
    addAC(ctx, b, 'pz', -2.1, 4.12)
    // east face (faces the plaza)
    addDoor(ctx, b, 'px', -2.75, 0.62, { w: 1.1, h: 2.3, style: 'wood' })
    addWindow(ctx, b, 'px', -0.4, 2.05, { w: 0.95, h: 1.5, shutters: 'teal' })
    addWindow(ctx, b, 'px', 2.45, 2.05, { w: 0.95, h: 1.5, lit: true })
    addWindow(ctx, b, 'px', -2.75, 5.25, { w: 0.95, h: 1.45, shutters: 'brown' })
    addWindow(ctx, b, 'px', -0.2, 5.25, { w: 0.95, h: 1.45, shutters: 'teal' })
    addWindow(ctx, b, 'px', 2.45, 5.25, { w: 0.95, h: 1.45, shutters: 'brown' })
    addAC(ctx, b, 'px', 1.25, 4.1)
    addRooftopDetails(ctx, b, { waterTank: [2.6, -1.2], antenna: [-3.4, -1.4], dish: [0.2, 2.4, 0.5, 0.9] })
  }

  // --- NE: "ورشة أبو علي" ------------------------------------------------
  {
    const b = createBuilding(ctx, { x: 12.6, z: -12.2, w: 10.2, d: 8.4, h: 6.7, style: 'concrete', tint: 0xd0b592, band: 3.6, damage: 0.32, seed: 12 })
    // west face (plaza)
    addDoor(ctx, b, 'nx', 2.4, 0.62, { w: 1.3, h: 2.4, style: 'metal' })
    addSign(ctx, b, 'nx', 2.4, 3.45, 'mechanic', 3.0, 0.9, { glow: 0.24 })
    addAwning(ctx, b, 'nx', 2.4, 2.9, 3.1, 0.9, 'blue')
    addWindow(ctx, b, 'nx', 0.3, 2.15, { w: 1.1, h: 1.55, closed: true })
    addWindow(ctx, b, 'nx', -2.65, 2.15, { w: 1.1, h: 1.55, closed: true })
    addWindow(ctx, b, 'nx', -2.8, 4.98, { w: 0.9, h: 1.3, shutters: 'brown' })
    addWindow(ctx, b, 'nx', 0.2, 4.98, { w: 0.9, h: 1.3, shutters: 'teal' })
    addWindow(ctx, b, 'nx', 2.5, 4.95, { w: 0.95, h: 1.45, arched: true, lit: true })
    addAC(ctx, b, 'nx', -1.3, 3.95)
    // south face (toward the plaza)
    addDoor(ctx, b, 'pz', 0.1, 0.62, { w: 1.15, h: 2.35, style: 'wood' })
    addWindow(ctx, b, 'pz', -2.9, 2.1, { w: 0.95, h: 1.5, shutters: 'teal' })
    addWindow(ctx, b, 'pz', 2.95, 2.1, { w: 0.95, h: 1.5, lit: true })
    addSign(ctx, b, 'pz', -0.9, 4.0, 'warning', 1.9, 0.6, { glow: 0.1, spots: false })
    addWindow(ctx, b, 'pz', -2.8, 4.98, { w: 0.9, h: 1.35, shutters: 'brown' })
    addWindow(ctx, b, 'pz', 0.1, 4.98, { w: 0.9, h: 1.35, lit: true })
    addWindow(ctx, b, 'pz', 3.0, 4.98, { w: 0.9, h: 1.35, shutters: 'brown' })
    addAC(ctx, b, 'pz', 1.55, 3.95)
    addRooftopDetails(ctx, b, { waterTank: [2.9, 1.9], antenna: [-3.3, 1.7], dish: [-2.2, -1.9, 0.5, 0.6] })
  }

  // --- W: "صيدلية الشفاء" ------------------------------------------------
  {
    const b = createBuilding(ctx, { x: -13.8, z: 1.0, w: 7.0, d: 9.4, h: 6.1, style: 'stone', tint: 0xd8ab7e, band: 0, damage: 0.24, seed: 13 })
    addDoor(ctx, b, 'px', -1.2, 0.62, { w: 1.15, h: 2.35, style: 'wood' })
    addSign(ctx, b, 'px', -1.2, 3.36, 'pharmacy', 3.1, 0.9, { glow: 0.34 })
    addAwning(ctx, b, 'px', -1.2, 2.86, 3.4, 0.95, 'green')
    addWindow(ctx, b, 'px', -3.35, 2.05, { w: 0.9, h: 1.45, shutters: 'teal' })
    addWindow(ctx, b, 'px', 0.65, 2.05, { w: 0.95, h: 1.5, lit: true })
    addWindow(ctx, b, 'px', 2.55, 2.05, { w: 0.9, h: 1.45, shutters: 'blue' })
    addWindow(ctx, b, 'px', -3.3, 4.3, { w: 0.9, h: 1.4, shutters: 'teal' })
    addWindow(ctx, b, 'px', -0.7, 4.28, { w: 0.95, h: 1.5, lit: true, arched: true })
    addWindow(ctx, b, 'px', 1.7, 4.3, { w: 0.9, h: 1.4, shutters: 'brown' })
    addWindow(ctx, b, 'px', 3.7, 4.3, { w: 0.7, h: 1.35, closed: false })
    addAC(ctx, b, 'px', 3.6, 3.35)
    // south side alley wall (poster)
    addWindow(ctx, b, 'pz', -1.6, 4.3, { w: 0.9, h: 1.4, shutters: 'teal' })
    addWindow(ctx, b, 'pz', 0.7, 4.3, { w: 0.9, h: 1.4, shutters: 'teal' })
    addSign(ctx, b, 'pz', 0.0, 2.35, 'poster', 2.3, 0.74, { glow: 0.08, spots: false })
    addRooftopDetails(ctx, b, { waterTank: [-1.6, 1.4], antenna: [1.8, -2.3], dish: [1.6, 2.5, 0.5, -0.7] })
  }

  // --- E: "بقالة الأمل" --------------------------------------------------
  {
    const b = createBuilding(ctx, { x: 14.0, z: 0.8, w: 7.2, d: 9.6, h: 7.3, style: 'stone', tint: 0xd3b087, band: 0, damage: 0.22, seed: 14 })
    addDoor(ctx, b, 'nx', -1.5, 0.62, { w: 1.2, h: 2.4, style: 'wood' })
    addSign(ctx, b, 'nx', -1.5, 3.4, 'grocery', 3.2, 0.9, { glow: 0.3 })
    addAwning(ctx, b, 'nx', -1.5, 2.88, 3.5, 1.0, 'ochre')
    addWindow(ctx, b, 'nx', 0.55, 2.05, { w: 0.95, h: 1.5, lit: true })
    addWindow(ctx, b, 'nx', 2.75, 2.05, { w: 0.9, h: 1.45, shutters: 'blue' })
    addWindow(ctx, b, 'nx', 4.1, 2.1, { w: 0.7, h: 1.35 })
    addBalcony(ctx, b, 'nx', -0.9, 4.22, 3.3, 0.92)
    addWindow(ctx, b, 'nx', -0.9, 4.98, { w: 1.0, h: 1.65, arched: true, lit: true })
    addWindow(ctx, b, 'nx', -3.55, 4.98, { w: 0.9, h: 1.35, shutters: 'brown' })
    addWindow(ctx, b, 'nx', 1.9, 4.98, { w: 0.9, h: 1.35, shutters: 'teal' })
    addWindow(ctx, b, 'nx', 4.05, 5.0, { w: 0.72, h: 1.4, arched: true, lit: true })
    addAC(ctx, b, 'nx', 3.4, 3.85)
    // south face (toward SE alley)
    addWindow(ctx, b, 'pz', -2.0, 2.1, { w: 1.0, h: 1.5, closed: true })
    addWindow(ctx, b, 'pz', 1.0, 2.1, { w: 0.95, h: 1.5, lit: true })
    addWindow(ctx, b, 'pz', -2.0, 4.98, { w: 0.9, h: 1.35, shutters: 'brown' })
    addWindow(ctx, b, 'pz', 1.0, 4.98, { w: 0.9, h: 1.35, shutters: 'teal' })
    addRooftopDetails(ctx, b, { waterTank: [1.9, 1.8], antenna: [-2.6, 2.5], dish: [-2.3, -1.6, 0.5, -0.8] })
  }

  // --- SW building -------------------------------------------------------
  {
    const b = createBuilding(ctx, { x: -13.2, z: 12.8, w: 8.4, d: 8.0, h: 5.7, style: 'stone', tint: 0xc99c72, band: 3.25, damage: 0.34, seed: 15 })
    addDoor(ctx, b, 'px', -2.45, 0.62, { w: 1.1, h: 2.25, style: 'wood' })
    addWindow(ctx, b, 'px', -0.45, 2.0, { w: 0.9, h: 1.4, shutters: 'teal' })
    addWindow(ctx, b, 'px', 1.3, 2.0, { w: 1.0, h: 1.5, lit: true })
    addWindow(ctx, b, 'px', 2.95, 2.0, { w: 0.85, h: 1.4, shutters: 'brown' })
    addSign(ctx, b, 'px', 1.3, 2.84, 'warning', 1.7, 0.52, { glow: 0.08, spots: false })
    addWindow(ctx, b, 'px', -2.45, 4.2, { w: 0.9, h: 1.3, shutters: 'teal' })
    addWindow(ctx, b, 'px', 0.2, 4.2, { w: 0.9, h: 1.3, shutters: 'brown' })
    addWindow(ctx, b, 'px', 2.85, 4.2, { w: 0.9, h: 1.3, lit: true })
    addRooftopDetails(ctx, b, { waterTank: [1.8, 1.0], antenna: [-2.2, -1.4] })
  }

  // --- SE building -------------------------------------------------------
  {
    const b = createBuilding(ctx, { x: 13.6, z: 13.0, w: 8.0, d: 7.8, h: 6.3, style: 'concrete', tint: 0xd5ba98, band: 0, damage: 0.28, seed: 16 })
    addDoor(ctx, b, 'nx', 2.3, 0.62, { w: 1.1, h: 2.3, style: 'wood' })
    addAwning(ctx, b, 'nx', 2.3, 2.84, 2.8, 0.9, 'blue')
    addWindow(ctx, b, 'nx', 0.4, 2.05, { w: 0.95, h: 1.5, lit: true })
    addWindow(ctx, b, 'nx', -2.35, 2.05, { w: 0.9, h: 1.45, shutters: 'teal' })
    addBalcony(ctx, b, 'nx', 0.3, 3.72, 2.9, 0.9)
    addWindow(ctx, b, 'nx', 0.3, 4.45, { w: 0.95, h: 1.5, lit: true, arched: true })
    addWindow(ctx, b, 'nx', -2.35, 4.45, { w: 0.9, h: 1.4, shutters: 'brown' })
    addWindow(ctx, b, 'nx', 2.45, 4.45, { w: 0.9, h: 1.4, shutters: 'blue' })
    addAC(ctx, b, 'nx', -0.95, 3.45)
    // north face (toward SE alley)
    addWindow(ctx, b, 'nz', -1.6, 2.05, { w: 0.95, h: 1.45, shutters: 'brown' })
    addWindow(ctx, b, 'nz', 1.4, 2.05, { w: 1.0, h: 1.5, closed: true })
    addWindow(ctx, b, 'nz', 1.4, 4.45, { w: 0.9, h: 1.35, lit: true })
    addRooftopDetails(ctx, b, { waterTank: [-1.8, 0.9], dish: [2.0, -1.3, 0.5, 2.2], antenna: [-2.6, -1.8] })
  }

  /* ============================================================ */
  /*  Far skyline buildings (non-playable backdrop)                */
  /* ============================================================ */
  {
    const far = [
      { x: -24.5, z: -19.5, w: 11, d: 9, h: 9.5, style: 'concrete', tint: 0xbb9874, seed: 31 },
      { x: -15.2, z: -29.0, w: 9.5, d: 8, h: 8.5, style: 'stone', tint: 0xc59c70, seed: 32 },
      { x: 14.8, z: -29.4, w: 11, d: 8.5, h: 10.5, style: 'concrete', tint: 0xb7936f, seed: 33 },
      { x: 26.0, z: -18.2, w: 9, d: 11, h: 8.8, style: 'stone', tint: 0xc9a177, seed: 34 },
      { x: -25.5, z: -3.6, w: 8.5, d: 11, h: 8.0, style: 'stone', tint: 0xbd946b, seed: 35 },
      { x: -24.5, z: 11.5, w: 8, d: 9.5, h: 6.8, style: 'concrete', tint: 0xc6a27e, seed: 36 },
      { x: 26.2, z: -2.6, w: 8.5, d: 11.5, h: 8.6, style: 'stone', tint: 0xc69e75, seed: 37 },
      { x: 26.6, z: 12.2, w: 8.5, d: 10.5, h: 7.4, style: 'concrete', tint: 0xcca882, seed: 38 },
      { x: -13.8, z: 27.4, w: 11, d: 8, h: 8.2, style: 'stone', tint: 0xc49b71, seed: 39 },
      { x: 14.6, z: 27.8, w: 12, d: 8, h: 9.2, style: 'concrete', tint: 0xcaa47c, seed: 40 },
    ]
    for (const cfg of far) {
      const b = createBuilding(ctx, { ...cfg, band: 0, damage: 0.2, seed: cfg.seed, colliderPad: 0 })
      // a couple of lit windows for skyline life
      const face = cfg.x < -18 ? 'px' : cfg.x > 18 ? 'nx' : 'pz'
      const seedRand = (cfg.seed * 9301 + 49297) % 233280
      const r = (i) => ((seedRand * (i + 1) * 7.31) % 1 + 1) % 1
      addWindow(ctx, b, face, -cfg.d * 0.26, cfg.h * 0.66, { w: 0.85, h: 1.3, lit: r(1) > 0.35, shutters: r(2) > 0.5 ? 'brown' : null })
      addWindow(ctx, b, face, cfg.d * 0.1, cfg.h * 0.66, { w: 0.85, h: 1.3, lit: r(3) > 0.5, shutters: null })
      addWindow(ctx, b, face, cfg.d * 0.3, cfg.h * 0.34, { w: 0.85, h: 1.3, lit: r(4) > 0.6, closed: r(5) > 0.7 })
    }

    // Grand backdrop behind the north gate
    const grand = createBuilding(ctx, { x: 0.5, z: -39.0, w: 20, d: 9, h: 11.5, style: 'stone', tint: 0xc1986b, band: 0, damage: 0.16, seed: 45, colliderPad: 0 })
    for (let i = -4; i <= 4; i++) {
      addWindow(ctx, grand, 'pz', i * 2.0, 5.0, { w: 0.95, h: 1.7, arched: true, lit: i % 2 === 0 })
      addWindow(ctx, grand, 'pz', i * 2.0, 8.6, { w: 0.85, h: 1.4, shutters: i % 3 === 0 ? 'brown' : null, lit: i % 3 === 1 })
    }
    addDoor(ctx, grand, 'pz', 0, 1.6, { w: 2.2, h: 3.2, arched: true, style: 'metal' })
    // dome on the grand building
    const domeMat = new THREE.MeshStandardMaterial({ color: 0x8b8165, roughness: 0.62, metalness: 0.2, envMapIntensity: 0.45 })
    const dome = new THREE.Mesh(new THREE.SphereGeometry(3.4, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), domeMat)
    dome.position.set(-4.2, 11.5, -39.0)
    dome.scale.set(1, 1.1, 1)
    ctx.root.add(dome)
    const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 2.0, 6), ctx.mat.metalSteel)
    finial.position.set(-4.2, 15.5, -39.0)
    ctx.root.add(finial)
    buildMinaret(ctx, 7.2, -36.4, { height: 18, rot: 0.2 })
    buildMinaret(ctx, -25.0, -33.0, { height: 15, rot: 0.6 })
  }

  /* ============================================================ */
  /*  Gate walls                                                   */
  /* ============================================================ */
  // north checkpoint gate (enemies pour through it)
  buildGateWall(ctx, 0, -21.2, { w: 25, h: 5.3, d: 1.15, gap: 5.2, rot: 0, sign: 'checkpoint', seed: 5, glow: 0.6, towers: true, doorOpen: true })
  // south gate behind the player start
  buildGateWall(ctx, 0, 21.0, { w: 25, h: 4.7, d: 1.1, gap: 7.5, rot: Math.PI, sign: 'checkpoint', seed: 3, glow: 0.48, towers: true, doorOpen: false })

  /* ============================================================ */
  /*  Plaza cover & props                                          */
  /* ============================================================ */

  // Vehicles / wrecks
  buildTruck(ctx, 3.0, 0.4, -0.5)
  buildContainer(ctx, -5.5, -11.3, 0.08)
  buildHelicopter(ctx, 7.1, -11.3, -0.52)

  // Start position fortification
  buildSandbagWall(ctx, -2.9, 14.75, 0.07, 4, 2, { seed: 4, ragged: true })
  buildSandbagWall(ctx, 2.8, 14.85, -0.06, 4, 2, { seed: 5, ragged: true })
  buildAmmoCrate(ctx, -5.1, 13.9, 0.35)
  buildAmmoCrate(ctx, 5.3, 13.6, -0.2)
  buildCrate(ctx, -6.2, 14.3, { size: 0.95, rot: 0.25, stack: 2, stencil: 'unit', seed: 21 })
  buildCrate(ctx, 6.6, 14.1, { size: 0.9, rot: -0.3, stack: 1, dark: true, seed: 22 })
  buildTires(ctx, -7.7, 13.2, 0.4, 3)

  // Mid-plaza cover
  buildSandbagWall(ctx, -4.2, -0.7, 0.5, 4, 2, { seed: 6, ragged: true })
  buildSandbagWall(ctx, 4.9, -5.1, -0.32, 3, 2, { seed: 7 })
  buildSandbagWall(ctx, -0.9, 8.7, 0.05, 4, 2, { seed: 8, ragged: true })
  buildSandbagWall(ctx, -5.9, 9.7, 1.15, 3, 2, { seed: 9 })

  buildJersey(ctx, -3.1, 3.3, 0.28)
  buildJersey(ctx, 0.9, -4.7, -0.32)
  buildJersey(ctx, 5.7, 7.7, 0.95, { dark: true })
  buildJersey(ctx, -7.3, 11.0, 1.25)

  buildCrate(ctx, 5.7, 3.5, { size: 1.0, rot: 0.25, stack: 2, stencil: 'ammo', seed: 23 })
  buildCrate(ctx, 6.75, 3.55, { size: 0.8, rot: -0.3, dark: true, seed: 24 })
  buildCrate(ctx, -6.3, -6.9, { size: 1.05, rot: 0.1, stack: 1, stencil: 'cargo', seed: 25 })
  buildCrate(ctx, 1.9, 10.9, { size: 0.9, rot: 0.55, dark: true, seed: 26 })
  buildAmmoCrate(ctx, 2.65, 11.35, 1.4)

  // Market stalls
  buildStall(ctx, -8.55, 2.35, Math.PI / 2, { matKey: 'red', seed: 2, goods: 'produce' })
  buildStall(ctx, 8.6, 3.45, -Math.PI / 2, { matKey: 'green', seed: 3, goods: 'jars' })

  // Explosive barrels (red with hazard band)
  buildBarrel(ctx, -2.55, -8.8, { explosive: true, rot: 0.2 })
  buildBarrel(ctx, 6.65, 1.55, { explosive: true, rot: 0.8 })
  buildBarrel(ctx, -6.55, 4.35, { explosive: true, rot: 0.4 })
  buildBarrel(ctx, 4.25, 10.35, { explosive: true, rot: 0.1 })
  buildBarrel(ctx, -5.9, 7.45, { explosive: true, rot: 0.7 })

  // Ordinary barrels (some burning for atmosphere)
  buildBarrel(ctx, -8.45, 0.05, { tone: 'rust', rot: 0.3 })
  buildBarrel(ctx, -7.78, 0.12, { tone: 'blue', rot: 1.1 })
  buildBarrel(ctx, -8.95, 5.15, { tone: 'olive', rot: 0.2, fire: true })
  buildBarrel(ctx, 6.35, 16.2, { tone: 'rust', rot: 0.5, fire: true })
  buildBarrel(ctx, 8.95, 4.25, { tone: 'blue', rot: 0.7 })

  // Tires & debris
  buildTires(ctx, 8.85, 12.45, 0.2, 3)
  buildTires(ctx, 2.6, 6.0, 1.1, 2)
  buildDebris(ctx, -1.4, -11.8, 2.0, 2, 16)
  buildDebris(ctx, 5.1, 5.2, 2.2, 3, 14)
  buildDebris(ctx, -7.0, 11.4, 1.9, 4, 14)
  buildDebris(ctx, 8.2, -4.3, 2.0, 5, 12)
  buildDebris(ctx, -8.4, -5.5, 1.2, 6, 8)
  buildDebris(ctx, 0.4, 16.3, 2.6, 7, 14)

  /* ============================================================ */
  /*  South checkpoint backdrop                                    */
  /* ============================================================ */
  buildWatchtower(ctx, -9.6, 18.9, 0.12, { h: 5.0 })
  buildWatchtower(ctx, 9.6, 18.9, -0.14, { h: 5.0 })
  buildTent(ctx, -14.6, 19.6, 0.15, { w: 4.2, len: 3.4, h: 2.55 })
  buildTent(ctx, 14.9, 19.5, -0.15, { w: 4.0, len: 3.2, h: 2.45, color: 0x6a6448 })
  buildCrate(ctx, 12.6, 18.8, { size: 0.95, rot: 0.3, stack: 2, stencil: 'ammo', seed: 27 })
  buildCrate(ctx, 13.7, 18.5, { size: 0.85, rot: -0.2, dark: true, seed: 28 })
  buildCrate(ctx, -11.6, 19.0, { size: 0.9, rot: 0.4, stack: 1, stencil: 'unit', seed: 29 })
  buildFlag(ctx, -4.9, 19.2, { height: 5.8, color: 0x2f5a41, rot: -0.55, emblem: true })
  buildFlag(ctx, 4.9, 19.2, { height: 5.8, color: 0x8a3a2a, rot: 0.6 })
  buildFlag(ctx, -4.7, -19.3, { height: 5.6, color: 0x2f5a41, rot: 0.5, emblem: true })
  buildFlag(ctx, 4.7, -19.3, { height: 5.6, color: 0x9a7c4c, rot: -0.55 })

  /* ============================================================ */
  /*  Trees, lamps, string lights                                  */
  /* ============================================================ */
  buildPalm(ctx, -8.8, 9.2, { height: 6.9, seed: 1, lean: 0.9 })
  buildPalm(ctx, 8.7, 9.6, { height: 7.3, seed: 2, lean: 0.7 })
  buildPalm(ctx, -8.7, -2.7, { height: 6.3, seed: 3, lean: 0.8 })
  buildPalm(ctx, 8.9, -1.6, { height: 6.7, seed: 4, lean: 1.0 })
  buildPalm(ctx, -6.4, 17.5, { height: 7.5, seed: 5, lean: 0.9 })
  buildPalm(ctx, 6.4, 17.6, { height: 7.1, seed: 6, lean: 0.8 })
  buildPalm(ctx, -20.5, -13.5, { height: 8.0, seed: 7, lean: 1.2 })
  buildPalm(ctx, 20.2, -12.6, { height: 8.4, seed: 8, lean: 1.1 })
  buildPalm(ctx, -19.8, 5.2, { height: 7.8, seed: 9, lean: 1.0 })
  buildPalm(ctx, 19.9, 5.8, { height: 7.4, seed: 10, lean: 0.9 })
  buildPalm(ctx, -17.5, -22.8, { height: 7.0, seed: 11, lean: 1.0 })
  buildPalm(ctx, 18.0, -23.2, { height: 7.6, seed: 12, lean: 1.0 })

  buildStreetLamp(ctx, -7.55, 9.55, rotToward(-7.55, 9.55, -2.0, 4.5), { light: true })
  buildStreetLamp(ctx, 8.85, 8.75, rotToward(8.85, 8.75, 2.5, 3.5), { light: true })
  buildStreetLamp(ctx, -2.95, -17.6, rotToward(-2.95, -17.6, 0, -12), { light: false })
  buildStreetLamp(ctx, 4.2, 17.2, rotToward(4.2, 17.2, 0, 11), { light: false })

  // String lights across the plaza (warm points of light against the dusk)
  buildStringLights(ctx, -7.1, -8.15, 7.3, -8.3, { y0: 5.3, sag: 1.25, bulbs: 12, seed: 1 })
  buildStringLights(ctx, -10.3, 2.0, 10.4, 1.4, { y0: 4.75, sag: 1.55, bulbs: 15, seed: 2 })
  buildStringLights(ctx, -9.0, 10.5, 9.6, 10.7, { y0: 4.6, sag: 1.35, bulbs: 12, seed: 3 })

  ctx.spawnPoints = SPAWN_POINTS
}
