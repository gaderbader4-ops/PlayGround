import * as THREE from 'three'

const BASE_FOV = 74
const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t) }

export const WEAPONS = {
  rifle: {
    id: 'rifle',
    nameAr: 'M4A1 — صقر',
    nameEn: 'M4A1 SOC · 5.56',
    short: 'M4A1',
    modeAr: 'تلقائي',
    auto: true,
    fireRate: 0.092,
    magSize: 30,
    reserveStart: 150,
    maxReserve: 270,
    reloadTime: 1.85,
    damage: 27,
    headMult: 2.25,
    spreadHip: 1.5,
    spreadAds: 0.26,
    spreadMove: 1.15,
    bloomPerShot: 0.25,
    bloomMax: 1.85,
    recoilPitch: 0.0105,
    recoilYaw: 0.0052,
    adsFov: 50,
    adsTime: 0.17,
    range: 190,
    audioKind: 'rifle',
    vmHip: [0.185, -0.2, -0.36],
    vmAds: [0, 0, -0.305],
    vmRotHip: [0.015, 0.075, 0.02],
    vmScale: 0.95,
    flashSize: 0.32,
    reticleScale: 0.15,
    muzzleWorld: [0.62, 0.13, 0.115],
  },
  pistol: {
    id: 'pistol',
    nameAr: 'P9 — عقرب',
    nameEn: 'P9 TACTICAL · 9MM',
    short: 'P9',
    modeAr: 'نصف تلقائي',
    auto: false,
    fireRate: 0.155,
    magSize: 15,
    reserveStart: 60,
    maxReserve: 120,
    reloadTime: 1.35,
    damage: 37,
    headMult: 2.3,
    spreadHip: 1.1,
    spreadAds: 0.22,
    spreadMove: 0.9,
    bloomPerShot: 0.55,
    bloomMax: 2.4,
    recoilPitch: 0.019,
    recoilYaw: 0.0062,
    adsFov: 63,
    adsTime: 0.13,
    range: 110,
    audioKind: 'pistol',
    vmHip: [0.165, -0.17, -0.42],
    vmAds: [0, -0.004, -0.345],
    vmRotHip: [0.01, 0.05, 0.01],
    vmScale: 1.0,
    flashSize: 0.2,
    reticleScale: 0.08,
    muzzleWorld: [0.42, 0.12, 0.11],
  },
}

/* ------------------------------------------------------------------ */
/*  Viewmodel helpers                                                  */
/* ------------------------------------------------------------------ */

function addBox(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  mesh.position.set(x, y, z)
  mesh.rotation.set(rx, ry, rz)
  parent.add(mesh)
  return mesh
}

function addCyl(parent, rTop, rBot, len, mat, x, y, z, rx = 0, ry = 0, rz = 0, seg = 12) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, seg), mat)
  mesh.position.set(x, y, z)
  mesh.rotation.set(rx, ry, rz)
  parent.add(mesh)
  return mesh
}

const _va = new THREE.Vector3()
const _vb = new THREE.Vector3()
const _vd = new THREE.Vector3()
const _up = new THREE.Vector3(0, 1, 0)

function addLimb(parent, a, b, r, mat, seg = 10) {
  _va.set(a[0], a[1], a[2])
  _vb.set(b[0], b[1], b[2])
  _vd.subVectors(_vb, _va)
  const len = _vd.length()
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r, len, seg), mat)
  mesh.position.copy(_va).addScaledVector(_vd, 0.5)
  mesh.quaternion.setFromUnitVectors(_up, _vd.normalize())
  parent.add(mesh)
  return mesh
}

class ViewModel {
  constructor(mat, px, env) {
    this.pxRef = px
    this.scene = new THREE.Scene()
    this.scene.environment = env
    this.scene.environmentIntensity = 0.55
    this.camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.01, 8)

    const hemi = new THREE.HemisphereLight(0xffe2c4, 0x46362b, 1.25)
    this.scene.add(hemi)
    const key = new THREE.DirectionalLight(0xffb377, 2.35)
    key.position.set(-1.4, 1.8, 0.9)
    this.scene.add(key)
    const rim = new THREE.DirectionalLight(0x8db2ff, 0.7)
    rim.position.set(1.6, 0.5, -1.2)
    this.scene.add(rim)
    this.scene.add(new THREE.AmbientLight(0x40342c, 0.55))

    this.m = {
      metal: new THREE.MeshStandardMaterial({ color: 0x22252a, metalness: 0.86, roughness: 0.36 }),
      metalDark: new THREE.MeshStandardMaterial({ color: 0x101113, metalness: 0.78, roughness: 0.46 }),
      polymer: new THREE.MeshStandardMaterial({ color: 0x262622, metalness: 0.12, roughness: 0.82 }),
      tan: new THREE.MeshStandardMaterial({ color: 0x9a8863, metalness: 0.08, roughness: 0.84 }),
      accent: new THREE.MeshStandardMaterial({ color: 0xc78f45, metalness: 0.8, roughness: 0.34 }),
      glove: new THREE.MeshStandardMaterial({ color: 0x3a3329, metalness: 0.05, roughness: 0.92 }),
      sleeve: new THREE.MeshStandardMaterial({ color: 0x4e5440, metalness: 0.02, roughness: 0.95 }),
      lens: new THREE.MeshStandardMaterial({ color: 0x120806, metalness: 0.4, roughness: 0.15, transparent: true, opacity: 0.55 }),
    }

    this.root = new THREE.Group()
    this.scene.add(this.root)

    this.rifle = this.buildRifle()
    this.rifle.position.set(0, 0, 0)
    this.rifle.scale.setScalar(WEAPONS.rifle.vmScale)
    this.root.add(this.rifle)

    this.pistol = this.buildPistol()
    this.pistol.scale.setScalar(WEAPONS.pistol.vmScale)
    this.pistol.visible = false
    this.root.add(this.pistol)

    // Muzzle flash sprite (re-parented to active weapon group)
    const flashMat = new THREE.SpriteMaterial({
      map: px.muzzleA, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0,
    })
    this.flashSprite = new THREE.Sprite(flashMat)
    this.flashSprite.visible = false
    this.flashSprite.renderOrder = 5
    this.rifle.add(this.flashSprite)
    const rifleMuzzle = [0, -0.085, -0.72]
    this.flashSprite.position.set(rifleMuzzle[0], rifleMuzzle[1], rifleMuzzle[2])

    // Holographic reticle overlay pinned to view camera
    this.reticle = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: px.reticle, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }),
    )
    this.reticle.position.set(0, 0, -0.6)
    this.reticle.renderOrder = 999
    this.reticle.visible = false
    this.camera.add(this.reticle)
    this.scene.add(this.camera)

    this.weaponId = 'rifle'
    this.kick = 0
    this.flashTimer = 0
    this.reloadProgress = -1
    this.switchLower = 0
    this.grenadeAnim = 0
    this.adsEase = 0
    this.time = 0
    this.curPos = new THREE.Vector3(...WEAPONS.rifle.vmHip)
    this.curRot = new THREE.Vector3(...WEAPONS.rifle.vmRotHip)
  }

  buildRifle() {
    const g = new THREE.Group()
    const m = this.m
    // receiver group
    addBox(g, 0.056, 0.07, 0.3, m.metal, 0, -0.076, -0.02)
    addBox(g, 0.05, 0.055, 0.2, m.metalDark, 0, -0.126, 0.015)
    addBox(g, 0.018, 0.02, 0.11, m.metal, 0.034, -0.06, -0.01)
    addBox(g, 0.01, 0.014, 0.05, m.accent, 0.036, -0.1, 0.03)
    // handguard
    addBox(g, 0.054, 0.064, 0.3, m.polymer, 0, -0.083, -0.315)
    for (let i = 0; i < 4; i++) addBox(g, 0.058, 0.01, 0.045, m.metalDark, 0, -0.083, -0.22 - i * 0.062)
    addBox(g, 0.036, 0.012, 0.37, m.metalDark, 0, -0.048, -0.25)
    for (let i = 0; i < 9; i++) addBox(g, 0.04, 0.007, 0.022, m.metal, 0, -0.041, -0.1 - i * 0.038)
    // barrel + muzzle brake
    addCyl(g, 0.011, 0.011, 0.2, m.metalDark, 0, -0.085, -0.555, Math.PI / 2)
    addCyl(g, 0.019, 0.019, 0.075, m.metal, 0, -0.085, -0.675, Math.PI / 2, 0, 0, 10)
    for (let i = 0; i < 3; i++) addBox(g, 0.04, 0.009, 0.012, m.metalDark, 0, -0.074, -0.655 - i * 0.018)
    // stock
    addCyl(g, 0.017, 0.017, 0.17, m.metalDark, 0, -0.095, 0.2, Math.PI / 2)
    addBox(g, 0.046, 0.115, 0.18, m.polymer, 0, -0.128, 0.32)
    addBox(g, 0.052, 0.14, 0.028, m.polymer, 0, -0.138, 0.42)
    addBox(g, 0.042, 0.02, 0.2, m.metalDark, 0, -0.062, 0.26)
    // grip, trigger guard
    addBox(g, 0.044, 0.13, 0.056, m.polymer, 0, -0.2, 0.075, -0.3)
    addBox(g, 0.008, 0.05, 0.05, m.metalDark, 0, -0.165, 0.012)
    addBox(g, 0.012, 0.034, 0.013, m.accent, 0, -0.155, 0.012, 0.25)
    // magazine (separate group for reload animation)
    this.rifleMag = new THREE.Group()
    g.add(this.rifleMag)
    addBox(this.rifleMag, 0.032, 0.12, 0.066, m.tan, 0, -0.225, -0.04, -0.16)
    addBox(this.rifleMag, 0.032, 0.09, 0.062, m.tan, 0, -0.32, -0.058, -0.42)
    addBox(this.rifleMag, 0.034, 0.018, 0.07, m.metalDark, 0, -0.365, -0.075, -0.42)
    // vertical foregrip
    addCyl(g, 0.016, 0.019, 0.11, m.polymer, 0, -0.155, -0.3, 0.15)
    // holographic sight housing (origin sits on the sight line)
    addBox(g, 0.052, 0.022, 0.095, m.metalDark, 0, -0.036, -0.02)
    addBox(g, 0.009, 0.07, 0.062, m.metal, -0.034, 0.006, -0.035)
    addBox(g, 0.009, 0.07, 0.062, m.metal, 0.034, 0.006, -0.035)
    addBox(g, 0.077, 0.01, 0.062, m.metal, 0, 0.045, -0.035)
    addBox(g, 0.055, 0.004, 0.004, m.accent, 0, -0.024, -0.062)
    addBox(g, 0.066, 0.044, 0.002, m.lens, 0, 0.008, -0.012)
    // rear backup sight
    addBox(g, 0.03, 0.012, 0.03, m.metalDark, 0, -0.014, 0.13)
    // gloves + sleeves
    addBox(g, 0.062, 0.08, 0.08, m.glove, 0.008, -0.205, 0.085, -0.28)
    addBox(g, 0.052, 0.024, 0.07, m.glove, -0.016, -0.172, 0.035, -0.2)
    addLimb(g, [0.02, -0.245, 0.125], [0.18, -0.43, 0.54], 0.048, m.sleeve)
    addBox(g, 0.064, 0.064, 0.095, m.glove, -0.026, -0.132, -0.3, 0.08, 0, 0.28)
    addBox(g, 0.052, 0.03, 0.08, m.glove, 0.012, -0.106, -0.3, 0, 0, -0.32)
    addLimb(g, [-0.06, -0.165, -0.265], [-0.27, -0.41, 0.18], 0.05, m.sleeve)
    return g
  }

  buildPistol() {
    const g = new THREE.Group()
    const m = this.m
    // slide + barrel
    addBox(g, 0.036, 0.048, 0.215, m.metal, 0, -0.028, -0.035)
    for (let i = 0; i < 5; i++) addBox(g, 0.038, 0.034, 0.006, m.metalDark, 0, -0.03, 0.032 + i * 0.011)
    addBox(g, 0.007, 0.013, 0.014, m.metalDark, 0.011, 0.002, 0.06)
    addBox(g, 0.007, 0.013, 0.014, m.metalDark, -0.011, 0.002, 0.06)
    addBox(g, 0.008, 0.012, 0.02, m.accent, 0, 0.001, -0.13)
    addCyl(g, 0.011, 0.011, 0.034, m.metalDark, 0, -0.028, -0.152, Math.PI / 2)
    // frame
    addBox(g, 0.034, 0.036, 0.17, m.polymer, 0, -0.067, -0.02)
    addBox(g, 0.03, 0.02, 0.085, m.metalDark, 0, -0.086, -0.092)
    // grip
    addBox(g, 0.037, 0.14, 0.065, m.polymer, 0, -0.15, 0.055, -0.22)
    addBox(g, 0.04, 0.1, 0.04, m.tan, 0, -0.15, 0.064, -0.22)
    addBox(g, 0.043, 0.018, 0.076, m.metalDark, 0, -0.216, 0.09, -0.22)
    addBox(g, 0.008, 0.045, 0.07, m.metalDark, 0, -0.11, 0.008)
    addBox(g, 0.012, 0.034, 0.012, m.accent, 0, -0.1, 0.022, 0.3)
    // hands
    addBox(g, 0.066, 0.11, 0.088, m.glove, 0.015, -0.15, 0.068, -0.22)
    addBox(g, 0.05, 0.05, 0.07, m.glove, -0.024, -0.132, 0.03, -0.1, 0.2, 0.2)
    addLimb(g, [0.03, -0.2, 0.105], [0.21, -0.41, 0.5], 0.048, m.sleeve)
    addLimb(g, [-0.045, -0.16, 0.03], [-0.25, -0.41, 0.4], 0.047, m.sleeve)
    return g
  }

  setWeapon(id) {
    this.weaponId = id
    this.rifle.visible = id === 'rifle'
    this.pistol.visible = id === 'pistol'
    const grp = id === 'rifle' ? this.rifle : this.pistol
    grp.add(this.flashSprite)
    this.flashSprite.position.set(0, id === 'rifle' ? -0.085 : -0.028, id === 'rifle' ? -0.725 : -0.175)
  }

  flash(id) {
    const def = WEAPONS[id]
    this.flashTimer = 0.055
    this.flashSprite.material.map = Math.random() < 0.5 ? this.pxRef.muzzleA : this.pxRef.muzzleB
    this.flashSprite.material.rotation = Math.random() * Math.PI * 2
    const s = def.flashSize * (0.85 + Math.random() * 0.45)
    this.flashSprite.scale.set(s, s, 1)
    this.flashSprite.visible = true
    this.flashSprite.material.opacity = 1
  }

  update(dt, state) {
    const { def, adsT, player, reloading, reloadProgress, switchLower, grenadeAnim, onSwitch } = state
    this.pxRef ||= state.px
    this.time += dt
    if (onSwitch) this.setWeapon(def.id)

    this.kick *= Math.exp(-13 * dt)
    if (this.kick < 0.002) this.kick = 0
    if (this.flashTimer > 0) {
      this.flashTimer -= dt
      if (this.flashTimer <= 0) {
        this.flashSprite.visible = false
      } else {
        this.flashSprite.material.opacity = Math.min(1, this.flashTimer / 0.055 + 0.2)
      }
    }
    this.grenadeAnim += ((grenadeAnim || 0) - this.grenadeAnim) * Math.min(1, dt * 10)
    this.reloadProgress = reloading ? reloadProgress : -1
    this.switchLower = switchLower
    this.adsEase = smooth(adsT)

    const e = this.adsEase
    const hip = def.vmHip
    const ads = def.vmAds
    const bobAmp = player.bobAmp
    const bobX = Math.sin(player.bobPhase) * 0.012 * bobAmp
    const bobY = Math.abs(Math.cos(player.bobPhase)) * -0.012 * bobAmp
    let px = hip[0] + (ads[0] - hip[0]) * e + bobX + player.swayX * 0.35
    let py = hip[1] + (ads[1] - hip[1]) * e + bobY + player.swayY * 0.28
    let pz = hip[2] + (ads[2] - hip[2]) * e
    let rx = def.vmRotHip[0] * (1 - e) + player.swayY * 0.5
    let ry = def.vmRotHip[1] * (1 - e) + player.swayX * 0.8
    let rz = def.vmRotHip[2] * (1 - e) + player.swayX * 0.5 + bobX * 1.4

    // recoil kick
    pz += 0.05 * this.kick * (1 - 0.45 * e)
    py += 0.008 * this.kick
    rx += 0.07 * this.kick * (1 - 0.55 * e)
    rz += 0.025 * this.kick * (Math.random() - 0.5)

    // reload pose
    if (this.reloadProgress >= 0 && this.reloadProgress <= 1) {
      const p = this.reloadProgress
      const dip = Math.sin(Math.PI * Math.min(1, p * 1.02))
      py -= 0.14 * dip
      pz += 0.05 * dip
      rx -= 0.36 * dip
      rz += 0.42 * dip
      ry += 0.12 * dip
      if (this.rifleMag) {
        const mp = Math.min(1, Math.max(0, (p - 0.1) / 0.48))
        const drop = p > 0.1 && p < 0.6 ? Math.sin(mp * Math.PI) : 0
        this.rifleMag.position.y = -drop * 0.24
        this.rifleMag.position.z = -drop * 0.06
        this.rifleMag.visible = !(p > 0.3 && p < 0.46)
      }
    } else if (this.rifleMag) {
      this.rifleMag.position.set(0, 0, 0)
      this.rifleMag.visible = true
    }

    // lower for switching
    py -= 0.34 * switchLower
    rx -= 0.55 * switchLower
    rz += 0.12 * switchLower

    // grenade toss
    if (this.grenadeAnim > 0.01) {
      const gp = Math.sin(Math.PI * Math.min(1, this.grenadeAnim))
      py -= 0.1 * gp
      rz -= 0.3 * gp
      rx -= 0.15 * gp
    }

    this.root.position.set(px, py, pz)
    this.root.rotation.set(rx, ry, rz)

    // reticle overlay
    const retAlpha = smooth((adsT - 0.35) / 0.65) * (reloading ? 0.2 : 1)
    this.reticle.visible = retAlpha > 0.01
    this.reticle.material.opacity = retAlpha * 0.95
    const rs = def.reticleScale
    this.reticle.scale.set(rs, rs, 1)
  }
}

/* ------------------------------------------------------------------ */
/*  Weapon logic                                                       */
/* ------------------------------------------------------------------ */

export class WeaponSystem {
  constructor({ camera, player, audio, mat, env, hooks = {} }) {
    this.camera = camera
    this.player = player
    this.audio = audio
    this.hooks = hooks
    this.vm = new ViewModel(mat, mat.px, env)
    this.vm.pxRef = mat.px
    this.ammo = {}
    this.id = 'rifle'
    this.phase = 'ready'
    for (const k of Object.keys(WEAPONS)) {
      this.ammo[k] = { mag: WEAPONS[k].magSize, reserve: WEAPONS[k].reserveStart }
    }
    this.grenades = 2
    this.maxGrenades = 3
    this.reset()
  }

  get def() { return WEAPONS[this.id] }
  get curAmmo() { return this.ammo[this.id] }

  reset() {
    for (const k of Object.keys(WEAPONS)) {
      this.ammo[k].mag = WEAPONS[k].magSize
      this.ammo[k].reserve = WEAPONS[k].reserveStart
    }
    this.grenades = 2
    this.id = 'rifle'
    this.phase = 'ready'
    this.fireCooldown = 0
    this.reloadT = 0
    this.reloadDur = 1
    this.reloadStage = 0
    this.reloadTransferred = false
    this.switchT = 0
    this.switchTarget = null
    this.switchSwapped = false
    this.switchLower = 0
    this.triggerLatched = false
    this.emptyTimer = 0
    this.bloom = 0
    this.lastShotT = -10
    this.adsT = 0
    this.adsFov = BASE_FOV
    this.grenadeCooldown = 0
    this.grenadeAnim = 0
    this.viewKick = 0
    this.spreadDeg = 1.5
    this.time = 0
    this.vm.setWeapon('rifle')
    this.hooks.onWeaponSwitch?.(this.def)
    this.hooks.onAmmoChange?.()
  }

  startReload() {
    if (this.phase !== 'ready') return false
    const a = this.curAmmo
    if (a.mag >= this.def.magSize || a.reserve <= 0) return false
    this.phase = 'reloading'
    this.reloadT = 0
    this.reloadDur = this.def.reloadTime
    this.reloadStage = 0
    this.reloadTransferred = false
    this.audio.reload('start')
    return true
  }

  switchWeapon(id) {
    if (!WEAPONS[id] || id === this.id || this.phase === 'switching') return false
    this.phase = 'switching'
    this.switchT = 0
    this.switchTarget = id
    this.switchSwapped = false
    this.reloadT = 0
    this.audio.weaponSwitch()
    return true
  }

  tryGrenade() {
    if (this.grenades <= 0 || this.grenadeCooldown > 0 || this.phase === 'switching') return false
    this.grenades--
    this.grenadeCooldown = 0.85
    this.grenadeAnim = 1
    const origin = this.camera.position.clone()
    const dir = this.camera.getWorldDirection(new THREE.Vector3())
    dir.y += 0.17
    dir.normalize()
    this.audio.grenadeThrow()
    this.hooks.onThrowGrenade?.(origin, dir)
    this.hooks.onAmmoChange?.()
    return true
  }

  addAmmo(rifle, pistol) {
    let got = false
    const r = this.ammo.rifle, p = this.ammo.pistol
    if (rifle > 0 && r.reserve < WEAPONS.rifle.maxReserve) {
      r.reserve = Math.min(WEAPONS.rifle.maxReserve, r.reserve + rifle)
      got = true
    }
    if (pistol > 0 && p.reserve < WEAPONS.pistol.maxReserve) {
      p.reserve = Math.min(WEAPONS.pistol.maxReserve, p.reserve + pistol)
      got = true
    }
    if (got) this.hooks.onAmmoChange?.()
    return got
  }

  addGrenade() {
    if (this.grenades >= this.maxGrenades) return false
    this.grenades++
    this.hooks.onAmmoChange?.()
    return true
  }

  computeSpread() {
    const def = this.def
    const move = Math.min(1.4, this.player.speed2D / 4.75)
    let s = def.spreadHip * (1 - this.adsT) + def.spreadAds * this.adsT
    s += def.spreadMove * move * (1 - 0.55 * this.adsT)
    if (!this.player.onGround) s += 1.9
    if (this.player.crouching) s *= 0.75
    return s + this.bloom
  }

  tryFire() {
    if (this.phase !== 'ready' || this.fireCooldown > 0 || !this.player.alive) return
    const def = this.def
    const a = this.curAmmo
    if (a.mag <= 0) {
      this.audio.dryFire()
      this.fireCooldown = 0.18
      if (a.reserve > 0) this.startReload()
      return
    }
    a.mag--
    this.fireCooldown = def.fireRate
    this.lastShotT = this.time
    this.emptyTimer = 0

    const cam = this.camera
    cam.getWorldDirection(_fwd)
    _right.setFromMatrixColumn(cam.matrixWorld, 0).normalize()
    _upv.setFromMatrixColumn(cam.matrixWorld, 1).normalize()
    const spreadRad = this.spreadDeg * Math.PI / 180
    const ang = Math.random() * Math.PI * 2
    const rr = Math.sqrt(Math.random()) * spreadRad
    _dir.copy(_fwd).addScaledVector(_right, Math.cos(ang) * rr).addScaledVector(_upv, Math.sin(ang) * rr).normalize()
    const origin = _origin.copy(cam.position)

    // world muzzle for tracers / lights
    const mw = def.muzzleWorld
    _muzzle.copy(cam.position).addScaledVector(_fwd, mw[0]).addScaledVector(_right, mw[1]).addScaledVector(_upv, -mw[2])

    this.bloom = Math.min(def.bloomMax, this.bloom + def.bloomPerShot)
    this.viewKick = 1
    this.player.addRecoil(
      def.recoilPitch * (0.72 + 0.28 * this.adsT) * (this.player.crouching ? 0.82 : 1),
      (Math.random() - 0.5) * 2 * def.recoilYaw * (0.7 + 0.3 * this.adsT),
    )
    this.player.addShake(0.05 * def.recoilPitch / 0.01)
    this.audio.gunshot(def.audioKind)
    this.vm.flash(def.id)
    this.hooks.onShot?.(def, origin.clone(), _dir.clone(), _fwd.clone(), _right.clone(), _muzzle.clone())
    this.hooks.onAmmoChange?.()

    if (a.mag === 0 && a.reserve > 0) this.emptyTimer = 0.001
  }

  update(dt, input) {
    this.time += dt
    this.fireCooldown = Math.max(0, this.fireCooldown - dt)
    this.grenadeCooldown = Math.max(0, this.grenadeCooldown - dt)
    this.grenadeAnim = Math.max(0, this.grenadeAnim - dt * 2.6)

    if (this.time - this.lastShotT > 0.06) {
      this.bloom = Math.max(0, this.bloom - dt * 4.2)
    }

    // --- weapon switching ---
    if (input.switchPressed) this.switchWeapon(this.id === 'rifle' ? 'pistol' : 'rifle')
    if (input.weaponSelect) this.switchWeapon(input.weaponSelect)

    let switchedNow = false
    if (this.phase === 'switching') {
      this.switchT += dt
      const lowerDur = 0.23, raiseDur = 0.25
      if (!this.switchSwapped && this.switchT >= lowerDur) {
        this.switchSwapped = true
        this.id = this.switchTarget
        this.switchTarget = null
        this.bloom = 0
        this.triggerLatched = true
        switchedNow = true
        this.hooks.onWeaponSwitch?.(this.def)
        this.hooks.onAmmoChange?.()
      }
      if (this.switchT >= lowerDur + raiseDur) {
        this.phase = 'ready'
        this.switchT = 0
        this.switchLower = 0
      } else {
        this.switchLower = this.switchT < lowerDur
          ? smooth(this.switchT / lowerDur)
          : 1 - smooth((this.switchT - lowerDur) / raiseDur)
      }
    } else {
      this.switchLower = 0
    }

    // --- reloading ---
    if (this.phase === 'reloading') {
      this.reloadT += dt
      const p = Math.min(1, this.reloadT / this.reloadDur)
      const stages = [
        [0.1, 'magOut'], [0.5, 'magIn'], [0.8, 'bolt'], [0.97, 'done'],
      ]
      while (this.reloadStage < stages.length && p >= stages[this.reloadStage][0]) {
        this.audio.reload(stages[this.reloadStage][1])
        this.reloadStage++
      }
      if (!this.reloadTransferred && p >= 0.6) {
        const a = this.curAmmo
        const take = Math.min(this.def.magSize - a.mag, a.reserve)
        a.mag += take
        a.reserve -= take
        this.reloadTransferred = true
        this.hooks.onAmmoChange?.()
      }
      if (p >= 1) {
        this.phase = 'ready'
        this.reloadT = 0
        this.reloadStage = 0
      }
    }

    // --- ADS ---
    const def = this.def
    const canAds = !!input.ads && this.phase === 'ready' && !this.player.sprinting && this.player.alive && this.player.onGround
    const target = canAds ? 1 : 0
    const kAds = 1 - Math.exp(-dt / Math.max(0.02, def.adsTime / 2.6))
    this.adsT += (target - this.adsT) * kAds
    if (this.adsT < 0.002) this.adsT = 0
    if (this.adsT > 0.998) this.adsT = 1
    const ease = smooth(this.adsT)
    const fov = BASE_FOV + (def.adsFov - BASE_FOV) * ease
    this.adsFov = fov
    if (Math.abs(this.camera.fov - fov) > 0.02) {
      this.camera.fov = fov
      this.camera.updateProjectionMatrix()
    }

    this.spreadDeg = this.computeSpread()

    // --- input triggers ---
    if (input.reloadPressed) this.startReload()
    if (input.grenadePressed) this.tryGrenade()

    if (this.phase === 'ready' && this.player.alive) {
      if (input.fire) {
        if (def.auto) {
          this.tryFire()
        } else if (!this.triggerLatched) {
          this.triggerLatched = true
          this.tryFire()
        }
      } else {
        this.triggerLatched = false
      }
    } else if (!input.fire) {
      this.triggerLatched = false
    }

    // auto reload when the magazine runs dry
    const a = this.curAmmo
    if (this.phase === 'ready' && a.mag === 0 && a.reserve > 0) {
      this.emptyTimer += dt
      if (this.emptyTimer > 0.32 || (input.fire && this.emptyTimer > 0)) {
        if (this.startReload()) this.emptyTimer = 0
      }
    } else if (this.phase !== 'ready') {
      this.emptyTimer = 0
    }

    // --- viewmodel ---
    const reloading = this.phase === 'reloading'
    const reloadProgress = reloading ? Math.min(1, this.reloadT / this.reloadDur) : 0
    this.vm.update(dt, {
      def,
      adsT: this.adsT,
      player: this.player,
      reloading,
      reloadProgress,
      switchLower: this.switchLower,
      grenadeAnim: this.grenadeAnim,
      onSwitch: switchedNow,
      px: this.vm.pxRef,
    })
    this.vm.camera.fov = fov
    this.vm.camera.updateProjectionMatrix()
  }

  render(renderer) {
    // The world was just drawn by the main pass: keep its color buffer and only
    // clear depth so the first-person viewmodel layers cleanly on top of it.
    const previousAutoClear = renderer.autoClear
    renderer.autoClear = false
    renderer.clearDepth()
    renderer.render(this.vm.scene, this.vm.camera)
    renderer.autoClear = previousAutoClear
  }
}

const _fwd = new THREE.Vector3()
const _right = new THREE.Vector3()
const _upv = new THREE.Vector3()
const _dir = new THREE.Vector3()
const _origin = new THREE.Vector3()
const _muzzle = new THREE.Vector3()
