import * as THREE from 'three'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const BASE_SPEED = 4.75
const SPRINT_SPEED = 7.15
const CROUCH_SPEED = 2.55
const GRAVITY = 16.5
const JUMP_V = 5.65
const EYE_STAND = 1.68
const EYE_CROUCH = 1.08

/** First-person operator controller: movement, collision, stance, health and camera. */
export class Player {
  constructor(camera, world, audio, hooks = {}) {
    this.camera = camera
    this.world = world
    this.audio = audio
    this.hooks = hooks
    this.camera.rotation.order = 'YXZ'

    this.pos = new THREE.Vector3(0, 0, 15.16)
    this.vel = new THREE.Vector3()
    this.yaw = 0
    this.pitch = 0
    this.punchPitch = 0
    this.punchYaw = 0
    this.radius = 0.42
    this.onGround = true
    this.crouching = false
    this.crouchT = 0
    this.sprinting = false
    this.speed2D = 0
    this.adsFactor = 0
    this.alive = true
    this.health = 100
    this.maxHealth = 100
    this.timeSinceDamage = 99
    this.regening = false
    this.hbTimer = 0.5
    this.deadT = 0
    this.stepDist = 0
    this.bobPhase = 0
    this.bobAmp = 0
    this.bobX = 0
    this.bobY = 0
    this.landDip = 0
    this.shake = 0
    this.time = 0
    this.lookDX = 0
    this.lookDY = 0
    this.swayX = 0
    this.swayY = 0
    this.recoilKickPitch = 0
    this.sensitivity = 1
    this.bobActive = true
  }

  reset() {
    this.pos.set(0, 0, 15.16)
    this.vel.set(0, 0, 0)
    this.yaw = 0
    this.pitch = -0.015
    this.punchPitch = 0
    this.punchYaw = 0
    this.onGround = true
    this.crouching = false
    this.crouchT = 0
    this.sprinting = false
    this.speed2D = 0
    this.adsFactor = 0
    this.alive = true
    this.health = 100
    this.timeSinceDamage = 99
    this.regening = false
    this.deadT = 0
    this.stepDist = 0
    this.bobPhase = 0
    this.bobAmp = 0
    this.bobX = 0
    this.bobY = 0
    this.landDip = 0
    this.shake = 0
    this.lookDX = 0
    this.lookDY = 0
    this.swayX = 0
    this.swayY = 0
    this.camera.fov = 74
    this.camera.updateProjectionMatrix()
    this.syncCamera()
  }

  /** Apply look delta in pixels (mouse or touch). */
  look(dx, dy, sens = 1) {
    if (!this.alive) return
    const s = 0.00215 * sens
    this.yaw -= dx * s
    this.pitch = clamp(this.pitch - dy * s, -1.32, 1.32)
    this.lookDX += dx
    this.lookDY += dy
  }

  /** Direct angular turning (keyboard arrows / scripts). */
  turn(dyaw, dpitch) {
    if (!this.alive) return
    this.yaw += dyaw
    this.pitch = clamp(this.pitch + dpitch, -1.32, 1.32)
  }

  addRecoil(pitchKick, yawKick) {
    this.punchPitch += pitchKick
    this.punchYaw += yawKick
    this.recoilKickPitch = Math.min(0.5, this.recoilKickPitch + pitchKick)
  }

  addShake(amount) {
    this.shake = Math.min(1.2, Math.max(this.shake, amount))
  }

  heal(amount) {
    if (!this.alive) return
    this.health = Math.min(this.maxHealth, this.health + amount)
  }

  damage(amount, fromX = null, fromZ = null) {
    if (!this.alive) return false
    const dmg = amount * (this.crouching ? 0.86 : 1)
    this.health = Math.max(0, this.health - dmg)
    this.timeSinceDamage = 0
    this.addShake(Math.min(0.6, 0.18 + dmg * 0.016))
    this.audio.hurt()
    this.hooks.onDamage?.(dmg, fromX, fromZ)
    if (this.health <= 0) {
      this.alive = false
      this.deadT = 0
      this.hooks.onDeath?.()
    }
    return true
  }

  update(dt, input, adsFactor = 0) {
    this.time += dt
    this.adsFactor = adsFactor

    if (!this.alive) {
      this.deadT += dt
      // limbs give out: camera sinks and rolls
      this.vel.set(0, 0, 0)
      this.syncCamera()
      return
    }

    // ---- camera sway from look motion ----
    const sK = Math.min(1, dt * 11)
    this.swayX += (clamp(this.lookDX, -50, 50) * -0.0011 - this.swayX) * sK
    this.swayY += (clamp(this.lookDY, -50, 50) * -0.0009 - this.swayY) * sK
    this.lookDX = 0
    this.lookDY = 0

    // ---- stance ----
    const wantCrouch = !!input.crouch
    if (wantCrouch !== this.crouching) {
      this.crouching = wantCrouch
      if (this.onGround) {
        this.audio.footstep(false)
        this.hooks.onStanceChange?.(this.crouching)
      }
    }
    this.crouchT += ((this.crouching ? 1 : 0) - this.crouchT) * Math.min(1, dt * 10)

    let mx = input.moveX || 0
    let mz = input.moveZ || 0
    const mag = Math.hypot(mx, mz)
    if (mag > 1) { mx /= mag; mz /= mag }

    const sprint = !!input.sprint && mz > 0.3 && !this.crouching && adsFactor < 0.3 && this.onGround
    this.sprinting = sprint

    let speed = BASE_SPEED
    if (this.crouching) speed = CROUCH_SPEED
    else if (sprint) speed = SPRINT_SPEED
    if (adsFactor > 0.01) speed *= 1 - 0.4 * adsFactor

    const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw)
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw)
    const tvx = (fx * mz + rx * mx) * speed
    const tvz = (fz * mz + rz * mx) * speed
    const accel = this.onGround ? (mag > 0.05 ? 11.5 : 14) : 2.6
    const k = 1 - Math.exp(-accel * dt)
    this.vel.x += (tvx - this.vel.x) * k
    this.vel.z += (tvz - this.vel.z) * k

    // ---- jump & gravity ----
    if (input.jump && this.onGround) {
      this.vel.y = JUMP_V
      this.onGround = false
      this.landDip = 0
    }
    this.vel.y -= GRAVITY * dt

    // ---- horizontal move + collide ----
    this.pos.x += this.vel.x * dt
    this.pos.z += this.vel.z * dt
    this.world.resolveCircle(this.pos, this.radius)
    const b = this.world.bounds
    this.pos.x = clamp(this.pos.x, b.minX, b.maxX)
    this.pos.z = clamp(this.pos.z, b.minZ, b.maxZ)

    // ---- vertical ----
    this.pos.y += this.vel.y * dt
    if (this.pos.y <= 0) {
      if (!this.onGround && this.vel.y < -2.5) {
        this.audio.land()
        this.landDip = Math.min(0.15, -this.vel.y * 0.015)
        this.addShake(Math.min(0.22, -this.vel.y * 0.02))
      }
      this.pos.y = 0
      this.vel.y = 0
      this.onGround = true
    } else {
      this.onGround = false
    }
    this.landDip *= Math.exp(-9 * dt)

    // ---- footsteps & bob ----
    const hs = Math.hypot(this.vel.x, this.vel.z)
    this.speed2D = hs
    if (this.onGround && hs > 0.6) {
      this.stepDist += hs * dt
      const stride = sprint ? 2.35 : this.crouching ? 1.85 : 1.72
      if (this.stepDist > stride) {
        this.stepDist = 0
        this.audio.footstep(sprint)
      }
      this.bobPhase += dt * (sprint ? 11.6 : 8.7) * Math.min(1.25, hs / 4.4)
    } else {
      this.stepDist = Math.min(this.stepDist, 1.2)
    }
    const targetAmp = (this.onGround && hs > 0.45 ? (sprint ? 1.35 : 1) : 0) * (1 - 0.78 * adsFactor) * (this.crouching ? 0.35 : 1)
    this.bobAmp += (targetAmp - this.bobAmp) * Math.min(1, dt * 8)
    this.bobX = Math.cos(this.bobPhase) * 0.021 * this.bobAmp
    this.bobY = Math.sin(this.bobPhase * 2) * 0.017 * this.bobAmp

    // ---- recoil recovery & shake ----
    const rk = Math.min(1, dt * 8)
    this.punchPitch += (0 - this.punchPitch) * (1 - Math.exp(-7.5 * dt))
    this.punchYaw += (0 - this.punchYaw) * (1 - Math.exp(-8.5 * dt))
    this.recoilKickPitch *= Math.exp(-9 * dt)
    this.shake *= Math.exp(-6.5 * dt)
    if (this.shake < 0.001) this.shake = 0
    void rk

    // ---- health regen ----
    this.timeSinceDamage += dt
    this.regening = false
    if (this.timeSinceDamage > 4.6 && this.health < this.maxHealth) {
      this.health = Math.min(this.maxHealth, this.health + 8.5 * dt)
      this.regening = true
    }
    if (this.health < 34) {
      this.hbTimer -= dt
      if (this.hbTimer <= 0) {
        this.hbTimer = 1.05
        this.audio.heartbeat()
      }
    } else {
      this.hbTimer = 0.35
    }

    this.syncCamera()
  }

  syncCamera() {
    const cam = this.camera
    const eye = EYE_STAND + (EYE_CROUCH - EYE_STAND) * this.crouchT
    let px = this.pos.x + this.bobX
    let py = this.pos.y + eye - this.landDip + this.bobY
    let pz = this.pos.z
    let roll = 0
    let rotX = this.pitch + this.punchPitch + this.swayY * 0.35
    let rotY = this.yaw + this.punchYaw + this.swayX * 0.35

    if (!this.alive) {
      const d = this.deadT
      const fall = Math.min(1, d / 0.55)
      py -= fall * 1.05
      roll = fall * 0.75
      rotX -= fall * 0.55
    }

    if (this.shake > 0) {
      const t = this.time
      const s = this.shake
      px += Math.sin(t * 51.3) * 0.02 * s
      py += Math.sin(t * 43.7 + 1.2) * 0.018 * s
      rotX += Math.sin(t * 39.1 + 0.4) * 0.018 * s
      rotY += Math.sin(t * 47.6) * 0.016 * s
      roll += Math.sin(t * 33.3) * 0.03 * s
    }

    // subtle strafe lean
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw)
    const side = this.vel.x * rx + this.vel.z * rz
    roll += -side * 0.0045 * (1 - this.adsFactor * 0.6)

    cam.position.set(px, py, pz)
    cam.rotation.set(rotX, rotY, roll)
  }

  /** World position of the muzzle of the active viewmodel (used for tracers / flash). */
  forwardVector(out = new THREE.Vector3()) {
    return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw))
  }

  rightVector(out = new THREE.Vector3()) {
    return out.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw))
  }
}
