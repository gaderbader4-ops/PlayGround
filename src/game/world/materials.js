import * as THREE from 'three'
import {
  createSmokeTexture, createGlowTexture, createSparkTexture, createMuzzleFlashTexture,
  createReticleTexture, createBulletHoleTexture, createScorchTexture, createSignTextures,
  createAwningTexture, createHazardTexture, createPaintedTexture, createStencilTexture,
  createWindowGlowTexture, createFrondTexture, createSandPatchTexture, createLensDirtTexture,
} from '../textures.js'

const TEXTURE_FILES = {
  sand_c: 'sand_color.jpg', sand_n: 'sand_normal.jpg', sand_r: 'sand_rough.jpg', sand_ao: 'sand_ao.jpg',
  brick_c: 'brick_color.jpg', brick_n: 'brick_normal.jpg', brick_r: 'brick_rough.jpg',
  concrete_c: 'concrete_color.jpg', concrete_n: 'concrete_normal.jpg', concrete_r: 'concrete_rough.jpg',
  metal_c: 'metal_color.jpg', metal_n: 'metal_normal.jpg', metal_r: 'metal_rough.jpg',
  wood_c: 'wood_color.jpg', wood_n: 'wood_normal.jpg', wood_r: 'wood_rough.jpg',
}

export async function loadMaterials(renderer, onProgress) {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  const loader = new THREE.TextureLoader()
  const tex = {}
  const entries = Object.entries(TEXTURE_FILES)
  let loaded = 0
  await Promise.all(entries.map(async ([key, file]) => {
    const t = await loader.loadAsync(`${import.meta.env.BASE_URL}textures/${file}`)
    t.colorSpace = key.endsWith('_c') ? THREE.SRGBColorSpace : THREE.NoColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.anisotropy = maxAniso
    t.needsUpdate = true
    tex[key] = t
    loaded++
    onProgress?.(loaded / entries.length)
  }))

  const sets = {
    sand: { name: 'sand', color: tex.sand_c, normal: tex.sand_n, rough: tex.sand_r, ao: tex.sand_ao },
    brick: { name: 'brick', color: tex.brick_c, normal: tex.brick_n, rough: tex.brick_r },
    concrete: { name: 'concrete', color: tex.concrete_c, normal: tex.concrete_n, rough: tex.concrete_r },
    metal: { name: 'metal', color: tex.metal_c, normal: tex.metal_n, rough: tex.metal_r },
    wood: { name: 'wood', color: tex.wood_c, normal: tex.wood_n, rough: tex.wood_r },
  }

  const cache = new Map()
  function cloneTex(t, rx, ry, rotation = 0) {
    if (!t) return null
    const c = t.clone()
    c.wrapS = c.wrapT = THREE.RepeatWrapping
    c.repeat.set(rx, ry)
    c.rotation = rotation
    c.anisotropy = maxAniso
    c.needsUpdate = true
    return c
  }

  /** Physically-based material built from a loaded texture set. */
  function pbr(setName, opts = {}) {
    const {
      color = 0xffffff, rx = 1, ry = 1, normalScale = 1, roughness = 1, metalness = 0,
      env = 0.55, side = THREE.FrontSide, rotation = 0, transparent = false, opacity = 1,
    } = opts
    const key = [setName, color, rx, ry, normalScale, roughness, metalness, env, side, rotation, transparent, opacity].join('|')
    if (cache.has(key)) return cache.get(key)
    const set = sets[setName]
    const mat = new THREE.MeshStandardMaterial({
      color,
      map: cloneTex(set.color, rx, ry, rotation),
      normalMap: cloneTex(set.normal, rx, ry, rotation),
      roughnessMap: cloneTex(set.rough, rx, ry, rotation),
      roughness,
      metalness,
      envMapIntensity: env,
      side,
      transparent,
      opacity,
    })
    mat.normalScale.set(normalScale, normalScale)
    cache.set(key, mat)
    return mat
  }

  function glowTex(texBase) {
    return cloneTex(texBase, 1, 1)
  }

  // ---- Procedural art textures ----
  const smoke = createSmokeTexture()
  const glow = createGlowTexture()
  const spark = createSparkTexture()
  const muzzleA = createMuzzleFlashTexture(7)
  const muzzleB = createMuzzleFlashTexture(19)
  const reticle = createReticleTexture()
  const bulletHole = createBulletHoleTexture()
  const scorch = createScorchTexture()
  const signs = createSignTextures()
  const awnings = {
    red: createAwningTexture('#96332a', '#dccaa8', 3),
    green: createAwningTexture('#2e644d', '#d9cbab', 4),
    blue: createAwningTexture('#2d4f6b', '#d8c9a7', 6),
    ochre: createAwningTexture('#b17a2e', '#e2d3b4', 7),
  }
  const hazard = createHazardTexture()
  const stencilAmmo = createStencilTexture('5.56 MM · AMMO')
  const stencilCargo = createStencilTexture('CARGO 07 · TAL AL-RAML')
  const stencilMedical = createStencilTexture('MEDICAL · 07', '#e8dfd0')
  const stencilUnit = createStencilTexture('UNIT 7 · SHADOW', '#e8dfd0')
  const windowGlow = createWindowGlowTexture()
  const frond = createFrondTexture()
  const sandPatch = createSandPatchTexture()
  const lensDirt = createLensDirtTexture()
  const paintedOlive = createPaintedTexture('#545942', '#c8b88f', 12)
  const paintedTeal = createPaintedTexture('#3e6561', '#b26a45', 15)
  const paintedDoor = createPaintedTexture('#31433f', null, 17)

  // ---- Shared materials ----
  const mats = {
    glass: new THREE.MeshStandardMaterial({ color: 0x0a1014, roughness: 0.16, metalness: 0.62, envMapIntensity: 1.25 }),
    glassLit: new THREE.MeshStandardMaterial({
      map: windowGlow, emissiveMap: windowGlow, emissive: 0xffb266, emissiveIntensity: 1.35,
      color: 0x8c6740, roughness: 0.35, metalness: 0.1,
    }),
    windowFrame: pbr('wood', { color: 0x3e2e20, rx: 0.8, ry: 1.2, roughness: 0.95, env: 0.2 }),
    sill: pbr('concrete', { color: 0x9a8872, rx: 1.2, ry: 0.4, roughness: 1, env: 0.2 }),
    woodFrame: pbr('wood', { color: 0x5a432f, rx: 0.8, ry: 1.2, roughness: 0.92, env: 0.22 }),
    shutterTeal: pbr('wood', { color: 0x2f5f58, rx: 0.55, ry: 1.1, roughness: 0.95, env: 0.2, rotation: Math.PI / 2 }),
    shutterBrown: pbr('wood', { color: 0x6a4529, rx: 0.55, ry: 1.1, roughness: 0.95, env: 0.2, rotation: Math.PI / 2 }),
    shutterBlue: pbr('wood', { color: 0x35526a, rx: 0.55, ry: 1.1, roughness: 0.95, env: 0.2, rotation: Math.PI / 2 }),
    wood: pbr('wood', { color: 0x8f6c46, rx: 1.4, ry: 1.4, roughness: 0.9, env: 0.25 }),
    woodDark: pbr('wood', { color: 0x4b3624, rx: 1.2, ry: 1.2, roughness: 0.9, env: 0.25 }),
    woodPlank: pbr('wood', { color: 0x9a7a52, rx: 2.4, ry: 1.2, roughness: 0.95, env: 0.2 }),
    crate: pbr('wood', { color: 0x9c7b4c, rx: 1.5, ry: 1.5, roughness: 0.95, env: 0.2 }),
    crateDark: pbr('wood', { color: 0x624c33, rx: 1.5, ry: 1.5, roughness: 0.95, env: 0.2 }),
    concrete: pbr('concrete', { color: 0xb0a18c, rx: 1.4, ry: 1.4, roughness: 1, env: 0.25 }),
    concreteDark: pbr('concrete', { color: 0x776b5c, rx: 1.2, ry: 1.2, roughness: 1, env: 0.22 }),
    concreteLight: pbr('concrete', { color: 0xcbbca4, rx: 1.4, ry: 1.4, roughness: 1, env: 0.25 }),
    barrier: pbr('concrete', { color: 0xb9aa92, rx: 1.6, ry: 0.7, roughness: 1, env: 0.28 }),
    sandbag: pbr('sand', { color: 0xa78f6a, rx: 2.6, ry: 2.6, normalScale: 1.3, roughness: 1, env: 0.18 }),
    sandbagDark: pbr('sand', { color: 0x8e7755, rx: 2.6, ry: 2.6, normalScale: 1.3, roughness: 1, env: 0.18 }),
    palmBark: pbr('wood', { color: 0x6b553a, rx: 0.6, ry: 2.2, normalScale: 1.4, roughness: 1, env: 0.18 }),
    metalDark: pbr('metal', { color: 0x3b3733, rx: 1.2, ry: 1.2, metalness: 0.72, roughness: 0.8, env: 0.75 }),
    metalBlack: pbr('metal', { color: 0x1c1a19, rx: 1.2, ry: 1.2, metalness: 0.7, roughness: 0.62, env: 0.9 }),
    metalRust: pbr('metal', { color: 0x7c5134, rx: 1.5, ry: 1.5, metalness: 0.5, roughness: 0.92, env: 0.55, normalScale: 1.4 }),
    metalRustDark: pbr('metal', { color: 0x4a3224, rx: 1.5, ry: 1.5, metalness: 0.55, roughness: 0.95, env: 0.5, normalScale: 1.4 }),
    metalChar: pbr('metal', { color: 0x24201d, rx: 1.5, ry: 1.5, metalness: 0.5, roughness: 0.98, env: 0.45, normalScale: 1.4 }),
    metalTeal: pbr('metal', { color: 0x3f6a64, rx: 2, ry: 2, metalness: 0.5, roughness: 0.82, env: 0.6, normalScale: 1.5 }),
    metalSteel: pbr('metal', { color: 0x8c8e8c, rx: 1.2, ry: 1.2, metalness: 0.85, roughness: 0.55, env: 1.0 }),
    metalWhite: pbr('metal', { color: 0xc9c1b2, rx: 1.2, ry: 1.2, metalness: 0.35, roughness: 0.82, env: 0.5 }),
    metalBlue: pbr('metal', { color: 0x3d5568, rx: 1.2, ry: 1.2, metalness: 0.45, roughness: 0.8, env: 0.55 }),
    bullRed: pbr('metal', { color: 0xa12b20, rx: 1, ry: 1, metalness: 0.45, roughness: 0.72, env: 0.55, normalScale: 1.3 }),
    olive: pbr('metal', { color: 0x5c6146, rx: 1.2, ry: 1.2, metalness: 0.35, roughness: 0.85, env: 0.45, normalScale: 1.3 }),
    ammoGreen: pbr('metal', { color: 0x4e5a40, rx: 1.4, ry: 0.8, metalness: 0.3, roughness: 0.8, env: 0.4, normalScale: 1.2 }),
    heliPaint: pbr('metal', { color: 0x4b5440, rx: 1.6, ry: 1.6, metalness: 0.5, roughness: 0.8, env: 0.65, normalScale: 1.2 }),
    heliDark: pbr('metal', { color: 0x242822, rx: 1.4, ry: 1.4, metalness: 0.55, roughness: 0.85, env: 0.55 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x131211, roughness: 0.94, metalness: 0.05, envMapIntensity: 0.25 }),
    clothOlive: new THREE.MeshStandardMaterial({ color: 0x565a41, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothDark: new THREE.MeshStandardMaterial({ color: 0x22241f, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothSand: new THREE.MeshStandardMaterial({ color: 0xb29a73, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothRed: new THREE.MeshStandardMaterial({ color: 0x8f2d23, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothCream: new THREE.MeshStandardMaterial({ color: 0xd9c9a9, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothBlue: new THREE.MeshStandardMaterial({ color: 0x2e4b5e, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    clothGreen: new THREE.MeshStandardMaterial({ color: 0x3c5a45, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.2 }),
    emissiveWarm: new THREE.MeshBasicMaterial({ color: 0xffc677, toneMapped: true }),
    emissiveRed: new THREE.MeshBasicMaterial({ color: 0xff3b26, toneMapped: true }),
    wire: new THREE.MeshStandardMaterial({ color: 0x161513, roughness: 0.85, metalness: 0.3 }),
    frond: new THREE.MeshStandardMaterial({
      map: frond, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.92, metalness: 0,
      color: 0xd6cfa8, envMapIntensity: 0.25,
    }),
    frondDry: new THREE.MeshStandardMaterial({
      map: frond, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.95, metalness: 0,
      color: 0xc09a67, envMapIntensity: 0.2,
    }),
    frondDark: new THREE.MeshStandardMaterial({
      map: frond, alphaTest: 0.38, side: THREE.DoubleSide, roughness: 0.92, metalness: 0,
      color: 0xabb58f, envMapIntensity: 0.25,
    }),
  }
  mats.frond.shadowSide = THREE.DoubleSide
  mats.frondDry.shadowSide = THREE.DoubleSide
  mats.frondDark.shadowSide = THREE.DoubleSide

  // Sign materials (lit from within just a touch so they read at dusk)
  const signCache = new Map()
  function signMat(key, emissive = 0.12) {
    const id = `${key}|${emissive}`
    if (signCache.has(id)) return signCache.get(id)
    const mat = new THREE.MeshStandardMaterial({
      map: signs[key], roughness: 0.82, metalness: 0.05,
      emissive: 0xffffff, emissiveMap: signs[key], emissiveIntensity: emissive, envMapIntensity: 0.35,
    })
    signCache.set(id, mat)
    return mat
  }
  const awningMatCache = new Map()
  function awningMat(key, repeatX = 1) {
    const id = `${key}|${repeatX}`
    if (awningMatCache.has(id)) return awningMatCache.get(id)
    const m = cloneTex(awnings[key], repeatX, 1)
    const mat = new THREE.MeshStandardMaterial({ map: m, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.2 })
    awningMatCache.set(id, mat)
    return mat
  }
  const hazardMat = new THREE.MeshStandardMaterial({ map: hazard, roughness: 0.75, metalness: 0.25, envMapIntensity: 0.4 })
  const sandPatchMat = new THREE.MeshStandardMaterial({
    map: sandPatch, transparent: true, depthWrite: false, roughness: 1, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, envMapIntensity: 0.2,
  })
  const stencilMats = {
    ammo: new THREE.MeshStandardMaterial({ map: stencilAmmo, transparent: true, alphaTest: 0.12, roughness: 0.9, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    cargo: new THREE.MeshStandardMaterial({ map: stencilCargo, transparent: true, alphaTest: 0.12, roughness: 0.8, metalness: 0.2 }),
    medical: new THREE.MeshStandardMaterial({ map: stencilMedical, transparent: true, alphaTest: 0.12, roughness: 0.9, metalness: 0.1 }),
    unit: new THREE.MeshStandardMaterial({ map: stencilUnit, transparent: true, alphaTest: 0.12, roughness: 0.9, metalness: 0.1 }),
  }

  return {
    tex, sets, pbr, mats, signs, awnings, hazardMat, sandPatchMat, stencilMats, windowGlow, signMat, awningMat,
    paint: (which) => new THREE.MeshStandardMaterial({
      map: which === 'olive' ? paintedOlive : which === 'teal' ? paintedTeal : paintedDoor,
      roughness: 0.85, metalness: which === 'door' ? 0.25 : 0.1, envMapIntensity: 0.35,
    }),
    px: {
      smoke, glow, spark, muzzleA, muzzleB, reticle, bulletHole, scorch, hazard, frond, sandPatch, lensDirt, windowGlow,
      awnings, signs, stencils: { ammo: stencilAmmo, cargo: stencilCargo, medical: stencilMedical, unit: stencilUnit },
    },
  }
}
