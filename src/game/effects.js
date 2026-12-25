import * as THREE from 'three'

const _v = new THREE.Vector3()
const _q = new THREE.Quaternion()

export class Effects {
  constructor(scene, mat) {
    this.scene = scene
    this.px = mat.px
    this.time = 0
    this.rand = Math.random

    /* ---------- sprite particle pool ---------- */
    this.MAX_P = 150
    this.parts = []
    this.partCursor = 0
    for (let i = 0; i < this.MAX_P; i++) {
      const m = new THREE.SpriteMaterial({ map: this.px.smoke, transparent: true, depthWrite: false, opacity: 0 })
      const s = new THREE.Sprite(m)
      s.visible = false
      s.frustumCulled = false
      scene.add(s)
      this.parts.push({ s, m, active: false })
    }

    /* ---------- bullet hole decals ---------- */
    this.MAX_HOLES = 46
    this.holes = []
    this.holeCursor = 0
    const holeMat = new THREE.MeshBasicMaterial({
      map: this.px.bulletHole, transparent: true, depthWrite: false, opacity: 0.95,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: true,
    })
    const holeGeo = new THREE.PlaneGeometry(0.16, 0.16)
    for (let i = 0; i < this.MAX_HOLES; i++) {
      const m = new THREE.Mesh(holeGeo, holeMat)
      m.visible = false
      m.renderOrder = 3
      m.frustumCulled = false
      scene.add(m)
      this.holes.push(m)
    }

    /* ---------- scorch decals ---------- */
    this.MAX_SCORCH = 8
    this.scorches = []
    this.scorchCursor = 0
    const scorchGeo = new THREE.PlaneGeometry(1, 1)
    scorchGeo.rotateX(-Math.PI / 2)
    for (let i = 0; i < this.MAX_SCORCH; i++) {
      const m = new THREE.Mesh(scorchGeo, new THREE.MeshBasicMaterial({
        map: this.px.scorch, transparent: true, depthWrite: false, opacity: 0, toneMapped: true,
        polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      }))
      m.visible = false
      m.renderOrder = 2
      m.frustumCulled = false
      scene.add(m)
      this.scorches.push(m)
    }

    /* ---------- tracers ---------- */
    this.MAX_TRACERS = 28
    this.tracers = []
    this.tracerCursor = 0
    for (let i = 0; i < this.MAX_TRACERS; i++) {
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3))
      const mat2 = new THREE.LineBasicMaterial({ color: 0xffd28a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
      const line = new THREE.Line(geo, mat2)
      line.frustumCulled = false
      line.visible = false
      scene.add(line)
      this.tracers.push({ line, geo, mat: mat2, active: false, age: 0, life: 0.07 })
    }

    /* ---------- flash lights ---------- */
    this.lights = []
    for (let i = 0; i < 3; i++) {
      const l = new THREE.PointLight(0xffa24a, 0, 26, 2)
      l.position.set(0, 3, 0)
      scene.add(l)
      this.lights.push({ light: l, active: false, age: 0, life: 0.3, peak: 0 })
    }
    this.lightCursor = 0
  }

  spawn(o) {
    // find next free particle (ring scan)
    let p = null
    for (let i = 0; i < this.MAX_P; i++) {
      const idx = (this.partCursor + i) % this.MAX_P
      if (!this.parts[idx].active) { p = this.parts[idx]; this.partCursor = (idx + 1) % this.MAX_P; break }
    }
    if (!p) { p = this.parts[this.partCursor]; this.partCursor = (this.partCursor + 1) % this.MAX_P }
    p.active = true
    p.age = 0
    p.life = o.life ?? 0.6
    p.sx = o.x; p.sy = o.y; p.sz = o.z
    p.vx = o.vx ?? 0; p.vy = o.vy ?? 0; p.vz = o.vz ?? 0
    p.grav = o.grav ?? 0
    p.drag = o.drag ?? 1.5
    p.s0 = o.s0 ?? 0.2; p.s1 = o.s1 ?? o.s0 ?? 0.4
    p.op = o.op ?? 0.6
    p.fadeIn = o.fadeIn ?? Math.min(0.08, p.life * 0.2)
    p.rot = o.rot ?? (this.rand() - 0.5) * 0.8
    p.rotSpeed = o.rotSpeed ?? (this.rand() - 0.5) * 0.9
    p.blend = o.blend || 'normal'
    p.tint = o.tint ?? 0xffffff
    p.floor = o.floor ?? null
    const m = p.m
    m.map = this.px[o.tex || 'smoke']
    m.blending = p.blend === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending
    m.color.set(p.tint)
    m.opacity = 0
    m.rotation = p.rot
    m.depthTest = o.depthTest !== false
    p.s.visible = true
    p.s.position.set(p.sx, p.sy, p.sz)
    const sc = p.s0 * (o.scaleMul ?? 1)
    p.s.scale.set(sc, sc * (o.aspect ?? 1), 1)
    p.emissiveAdd = o.emissiveAdd || false
    return p
  }

  /* -------------------- world impacts -------------------- */
  dustImpact(x, y, z, nx = 0, ny = 1, nz = 0, tint = 0xa89680) {
    const n = 3 + Math.floor(this.rand() * 2)
    for (let i = 0; i < n; i++) {
      this.spawn({
        x: x + nx * 0.04, y: y + ny * 0.04, z: z + nz * 0.04,
        vx: nx * (0.8 + this.rand() * 1.2) + (this.rand() - 0.5) * 1.2,
        vy: Math.abs(ny) * (0.6 + this.rand() * 0.8) + 0.35 + this.rand() * 0.5,
        vz: nz * (0.8 + this.rand() * 1.2) + (this.rand() - 0.5) * 1.2,
        life: 0.5 + this.rand() * 0.5, s0: 0.12 + this.rand() * 0.08, s1: 0.6 + this.rand() * 0.45,
        tex: 'smoke', tint, op: 0.42, grav: -0.25, drag: 1.9, fadeIn: 0.03,
      })
    }
    // dark centre chip
    this.spawn({ x, y, z, vx: nx * 0.5, vy: 0.4, vz: nz * 0.5, life: 0.3, s0: 0.1, s1: 0.22, tex: 'smoke', tint: 0x40372f, op: 0.5, drag: 2 })
  }

  bloodBurst(x, y, z, dx = 0, dy = 0, dz = 0, heavy = false) {
    const n = heavy ? 6 : 4
    for (let i = 0; i < n; i++) {
      this.spawn({
        x, y, z,
        vx: dx * (1.2 + this.rand() * 2.0) + (this.rand() - 0.5) * 1.6,
        vy: dy * 1.2 + 0.4 + this.rand() * 1.1,
        vz: dz * (1.2 + this.rand() * 2.0) + (this.rand() - 0.5) * 1.6,
        life: 0.35 + this.rand() * 0.35, s0: 0.09, s1: (heavy ? 0.62 : 0.42) + this.rand() * 0.2,
        tex: 'smoke', tint: i % 3 === 0 ? 0x5a1810 : 0x3d120d, op: 0.62, grav: -1.2, drag: 2.4, fadeIn: 0.015,
      })
    }
    this.dustImpact(x, y, z, dx, 0.2, dz, 0x84705e)
  }

  muzzleSmoke(x, y, z, dx = 0, dz = 0) {
    this.spawn({
      x: x + dx * 0.3, y, z: z + dz * 0.3, vx: dx * 1.4 + (this.rand() - 0.5) * 0.3, vy: 0.4 + this.rand() * 0.3, vz: dz * 1.4 + (this.rand() - 0.5) * 0.3,
      life: 0.42 + this.rand() * 0.2, s0: 0.12, s1: 0.55, tex: 'smoke', tint: 0xb8aa98, op: 0.22, drag: 2.2, fadeIn: 0.02,
    })
  }

  sparks(x, y, z, nx = 0, ny = 1, nz = 0, n = 4, tint = 0xffc477) {
    for (let i = 0; i < n; i++) {
      this.spawn({
        x, y, z,
        vx: nx * (1 + this.rand() * 3) + (this.rand() - 0.5) * 5,
        vy: ny * 2 + this.rand() * 3.2,
        vz: nz * (1 + this.rand() * 3) + (this.rand() - 0.5) * 5,
        life: 0.18 + this.rand() * 0.22, s0: 0.09, s1: 0.02, tex: 'spark', tint, op: 0.95,
        blend: 'add', grav: 9, drag: 0.8, fadeIn: 0.005, rotSpeed: 2,
      })
    }
  }

  bulletHole(x, y, z, nx = 0, ny = 1, nz = 0, size = 1) {
    const m = this.holes[this.holeCursor]
    const idx = this.holeCursor
    this.holeCursor = (this.holeCursor + 1) % this.MAX_HOLES
    m.visible = true
    m.position.set(x + nx * 0.014, y + ny * 0.014, z + nz * 0.014)
    _v.set(x + nx, y + ny, z + nz)
    m.lookAt(_v)
    m.rotateZ(this.rand() * Math.PI * 2)
    const s = (0.85 + this.rand() * 0.5) * size
    m.scale.set(s, s, 1)
    m.renderOrder = 3 + (idx % 3) * 0.01
  }

  scorch(x, z, radius = 2.6) {
    const m = this.scorches[this.scorchCursor]
    const idx = this.scorchCursor
    this.scorchCursor = (this.scorchCursor + 1) % this.MAX_SCORCH
    m.visible = true
    m.position.set(x, 0.04 + idx * 0.0015, z)
    m.rotation.y = this.rand() * Math.PI * 2
    m.scale.set(radius * 2.1, 1, radius * 2.1)
    m.material.opacity = 0.9
  }

  tracer(from, to, color = 0xffd48c, life = 0.065, opacity = 0.85) {
    const t = this.tracers[this.tracerCursor]
    this.tracerCursor = (this.tracerCursor + 1) % this.MAX_TRACERS
    const arr = t.geo.attributes.position.array
    arr[0] = from.x; arr[1] = from.y; arr[2] = from.z
    arr[3] = to.x; arr[4] = to.y; arr[5] = to.z
    t.geo.attributes.position.needsUpdate = true
    t.mat.color.set(color)
    t.mat.opacity = opacity
    t.line.visible = true
    t.active = true
    t.age = 0
    t.life = life
    t.opacity = opacity
  }

  flash(x, y, z, color = 0xffa24a, peak = 260, life = 0.32, distance = 26) {
    const l = this.lights[this.lightCursor]
    this.lightCursor = (this.lightCursor + 1) % this.lights.length
    l.light.color.set(color)
    l.light.distance = distance
    l.light.intensity = peak
    l.light.position.set(x, y, z)
    l.active = true
    l.age = 0
    l.life = life
    l.peak = peak
  }

  explosion(x, y, z, opts = {}) {
    const power = opts.power ?? 1
    const radius = opts.radius ?? 6
    // core flash
    this.spawn({ x, y: y + 0.4, z, life: 0.2, s0: 2.2 * power, s1: 9.5 * power, tex: 'glow', tint: 0xffe0a8, op: 1, blend: 'add', drag: 0, fadeIn: 0.01 })
    this.spawn({ x, y: y + 0.5, z, life: 0.3, s0: 1.2 * power, s1: 5.5 * power, tex: 'muzzleA', tint: 0xffb055, op: 0.95, blend: 'add', drag: 0, rotSpeed: 1.4, fadeIn: 0.01 })
    // fireball
    for (let i = 0; i < 10; i++) {
      const a = this.rand() * Math.PI * 2
      const r = this.rand() * 1.4
      this.spawn({
        x: x + Math.cos(a) * r * 0.5, y: y + 0.3 + this.rand() * 0.7, z: z + Math.sin(a) * r * 0.5,
        vx: Math.cos(a) * (1.6 + this.rand() * 3.2), vy: 1.4 + this.rand() * 3.0, vz: Math.sin(a) * (1.6 + this.rand() * 3.2),
        life: 0.36 + this.rand() * 0.34, s0: 0.9 + this.rand() * 0.6, s1: 3.1 + this.rand() * 1.5,
        tex: i % 3 === 0 ? 'muzzleB' : 'glow', tint: i % 2 ? 0xff8a2e : 0xffc068, op: 0.9, blend: 'add', grav: -1.0, drag: 2.6, fadeIn: 0.02,
      })
    }
    // rolling smoke
    for (let i = 0; i < 12; i++) {
      const a = this.rand() * Math.PI * 2
      const r = this.rand() * radius * 0.32
      this.spawn({
        x: x + Math.cos(a) * r, y: y + 0.4 + this.rand() * 1.2, z: z + Math.sin(a) * r,
        vx: Math.cos(a) * (0.5 + this.rand() * 1.4), vy: 0.7 + this.rand() * 1.7, vz: Math.sin(a) * (0.5 + this.rand() * 1.4),
        life: 1.2 + this.rand() * 1.4, s0: 1.0 + this.rand() * 0.8, s1: 3.6 + this.rand() * 2.0,
        tex: 'smoke', tint: i % 3 === 0 ? 0x2c2622 : 0x4b4138, op: 0.62, grav: -0.15, drag: 0.9, fadeIn: 0.05, rotSpeed: 0.35,
      })
    }
    // debris sparks
    this.sparks(x, y + 0.3, z, 0, 1, 0, 18, 0xffb463)
    // lingering dust ring
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + this.rand() * 0.4
      this.spawn({
        x: x + Math.cos(a) * radius * 0.35, y: 0.2, z: z + Math.sin(a) * radius * 0.35,
        vx: Math.cos(a) * 2.4, vy: 0.25, vz: Math.sin(a) * 2.4,
        life: 1.1 + this.rand() * 0.7, s0: 0.6, s1: 2.4, tex: 'smoke', tint: 0x9c876d, op: 0.36, drag: 1.7, grav: 0, fadeIn: 0.04,
      })
    }
    this.scorch(x, z, radius * 0.42 * power)
    this.flash(x, y + 1.4, z, 0xffa24a, 420 * power, 0.34, 28)
  }

  firePuff(x, y, z, size = 1) {
    const ox = (this.rand() - 0.5) * 0.24, oz = (this.rand() - 0.5) * 0.24
    this.spawn({
      x: x + ox, y: y + 0.05, z: z + oz,
      vx: (this.rand() - 0.5) * 0.35, vy: 0.9 + this.rand() * 0.7, vz: (this.rand() - 0.5) * 0.35,
      life: 0.24 + this.rand() * 0.22, s0: (0.28 + this.rand() * 0.2) * size, s1: (0.06 + this.rand() * 0.1) * size,
      tex: this.rand() < 0.35 ? 'muzzleB' : 'glow', tint: this.rand() < 0.4 ? 0xffb040 : 0xff7a22, op: 0.7,
      blend: 'add', drag: 0.5, fadeIn: 0.02, scaleMul: 1.7, rotSpeed: 1.2,
    })
    if (this.rand() < 0.14) {
      this.spawn({
        x: x + ox, y: y + 0.2, z: z + oz, vx: (this.rand() - 0.5) * 0.6, vy: 1.4 + this.rand() * 1.2, vz: (this.rand() - 0.5) * 0.6,
        life: 0.7 + this.rand() * 0.5, s0: 0.05, s1: 0.02, tex: 'spark', tint: 0xffa040, op: 0.9, blend: 'add', drag: 0.4,
      })
    }
  }

  ambientSmoke(x, y, z, size = 1, tint = 0x4a3d34, op = 0.4, life = 3.0, rise = 1.2) {
    this.spawn({
      x, y, z, vx: 0.3 + (this.rand() - 0.5) * 0.2, vy: rise, vz: (this.rand() - 0.5) * 0.2,
      life: life + this.rand() * 0.8, s0: size * 0.45, s1: size * 1.9, tex: 'smoke', tint, op,
      drag: 0.12, fadeIn: 0.3, rotSpeed: 0.12,
    })
  }

  update(dt) {
    this.time += dt
    for (const p of this.parts) {
      if (!p.active) continue
      p.age += dt
      if (p.age >= p.life) {
        p.active = false
        p.s.visible = false
        continue
      }
      const t = p.age / p.life
      const damp = Math.exp(-p.drag * dt)
      p.vx *= damp
      p.vz *= damp
      p.vy = p.vy * damp - p.grav * dt
      p.sx += p.vx * dt
      p.sy += p.vy * dt
      p.sz += p.vz * dt
      if (p.floor != null && p.sy < p.floor) { p.sy = p.floor; p.vy = 0 }
      const e = 1 - (1 - t) * (1 - t)
      const sc = p.s0 + (p.s1 - p.s0) * e
      p.s.position.set(p.sx, p.sy, p.sz)
      p.s.scale.set(sc, sc, 1)
      let alpha = p.op
      if (t < p.fadeIn && p.fadeIn > 0) alpha *= t / p.fadeIn
      if (t > 0.55) alpha *= Math.max(0, 1 - (t - 0.55) / 0.45)
      p.m.opacity = alpha
      p.rot += p.rotSpeed * dt
      p.m.rotation = p.rot
    }
    for (const t of this.tracers) {
      if (!t.active) continue
      t.age += dt
      if (t.age >= t.life) {
        t.active = false
        t.line.visible = false
        continue
      }
      t.mat.opacity = t.opacity * (1 - t.age / t.life)
    }
    for (const l of this.lights) {
      if (!l.active) continue
      l.age += dt
      if (l.age >= l.life) {
        l.active = false
        l.light.intensity = 0
        continue
      }
      const t = l.age / l.life
      l.light.intensity = l.peak * (1 - t) * (1 - t)
    }
  }

  reset() {
    for (const p of this.parts) { p.active = false; p.s.visible = false }
    for (const m of this.holes) m.visible = false
    for (const m of this.scorches) { m.visible = false; m.material.opacity = 0 }
    for (const t of this.tracers) { t.active = false; t.line.visible = false }
    for (const l of this.lights) { l.active = false; l.light.intensity = 0 }
  }
}
