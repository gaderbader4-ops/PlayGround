// First-person voxel physics, raycasting and block interaction helpers.
import { B, isSolid, isReplaceable, isLiquid } from './blocks.js';
import { CH, WH } from './worldgen.js';
import { clamp } from './math.js';

export const PLAYER = { radius: 0.3, height: 1.8, eye: 1.62, reach: 5.2 };

export function heroYaw(world) {
  const tx = -8, tz = -2;
  return Math.atan2(-(tx - world.spawn.x), -(tz - world.spawn.z));
}

export class Player {
  constructor(world) {
    this.reset(world);
  }

  reset(world) {
    this.pos = [world.spawn.x, world.spawn.y + 0.02, world.spawn.z];
    this.vel = [0, 0, 0];
    this.yaw = heroYaw(world);
    this.pitch = -0.075;
    this.onGround = false;
    this.inWater = false;
    this.headInWater = false;
    this.sprinting = false;
    this.flying = false;
    this.jumpCooldown = 0;
    this.stepDist = 0;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this.speedXZ = 0;
    this.inWaterTime = 0;
  }

  get eye() {
    return [this.pos[0], this.pos[1] + PLAYER.eye - (this.inWater && !this.headInWater ? 0.02 : 0), this.pos[2]];
  }

  forward() {
    const cp = Math.cos(this.pitch);
    return [-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp];
  }

  collidesAt(world, x, y, z) {
    const r = PLAYER.radius, e = 0.001;
    const minX = Math.floor(x - r + e), maxX = Math.floor(x + r - e);
    const minY = Math.floor(y + e), maxY = Math.floor(y + PLAYER.height - e);
    const minZ = Math.floor(z - r + e), maxZ = Math.floor(z + r - e);
    for (let by = minY; by <= maxY; by++) for (let bz = minZ; bz <= maxZ; bz++) for (let bx = minX; bx <= maxX; bx++) {
      if (isSolid(world.getBlock(bx, by, bz))) return true;
    }
    return false;
  }

  resolveAxis(world, axis, delta) {
    if (delta === 0) return;
    const p = this.pos;
    p[axis] += delta;
    const r = PLAYER.radius, eps = 0.0008;
    const minX = Math.floor(p[0] - r + eps), maxX = Math.floor(p[0] + r - eps);
    const minY = Math.floor(p[1] + eps), maxY = Math.floor(p[1] + PLAYER.height - eps);
    const minZ = Math.floor(p[2] - r + eps), maxZ = Math.floor(p[2] + r - eps);
    for (let by = minY; by <= maxY; by++) for (let bz = minZ; bz <= maxZ; bz++) for (let bx = minX; bx <= maxX; bx++) {
      if (!isSolid(world.getBlock(bx, by, bz))) continue;
      if (axis === 0) {
        p[0] = delta > 0 ? bx - r - eps : bx + 1 + r + eps; this.vel[0] = 0; return;
      } else if (axis === 1) {
        if (delta > 0) { p[1] = by - PLAYER.height - eps; this.vel[1] = 0; }
        else { p[1] = by + 1 + eps; this.vel[1] = 0; this.onGround = true; }
        return;
      } else {
        p[2] = delta > 0 ? bz - r - eps : bz + 1 + r + eps; this.vel[2] = 0; return;
      }
    }
  }

  update(dt, world, input, cb = {}) {
    const p = this.pos, v = this.vel;
    const steps = Math.max(1, Math.min(5, Math.ceil(dt / 0.016)));
    const h = dt / steps;
    const jump = !!input.jump;
    for (let s = 0; s < steps; s++) {
      const feetBlock = world.getBlock(p[0], p[1] + 0.15, p[2]);
      const waistBlock = world.getBlock(p[0], p[1] + 0.9, p[2]);
      this.inWater = feetBlock === B.WATER || waistBlock === B.WATER;
      this.headInWater = world.getBlock(p[0], p[1] + PLAYER.eye, p[2]) === B.WATER;

      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
      const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw);
      let mx = (input.moveX || 0), mz = (input.moveZ || 0);
      const ml = Math.hypot(mx, mz);
      if (ml > 1) { mx /= ml; mz /= ml; }
      const moving = ml > 0.08;
      this.sprinting = moving && !!input.sprint && !this.inWater;
      let speed = this.flying ? 8.2 : this.inWater ? 3.1 : this.sprinting ? 6.0 : 4.35;
      if (this.flying && input.sprint) speed = 11;
      const wishX = (fx * mz + rx * mx) * speed;
      const wishZ = (fz * mz + rz * mx) * speed;
      const accel = this.flying ? 7 : this.onGround ? 13 : this.inWater ? 5 : 3.4;
      const k = Math.min(1, accel * h);
      v[0] += (wishX - v[0]) * k;
      v[2] += (wishZ - v[2]) * k;

      this.jumpCooldown = Math.max(0, this.jumpCooldown - h);
      if (this.flying) {
        const vy = ((jump ? 1 : 0) - (input.down ? 1 : 0)) * 7.2;
        v[1] += (vy - v[1]) * Math.min(1, 9 * h);
      } else if (this.inWater) {
        v[1] -= 6.5 * h;
        if (jump) v[1] += 30 * h;
        v[1] = clamp(v[1] * (1 - 2.1 * h), -2.8, 3.5);
      } else {
        v[1] -= 27 * h;
        if (v[1] < -38) v[1] = -38;
        if (jump && this.onGround && this.jumpCooldown <= 0) {
          v[1] = 8.7; this.onGround = false; this.jumpCooldown = 0.16;
          if (cb.onJump) cb.onJump();
        }
      }

      this.onGround = false;
      const wasInWater = this.inWater;
      this.resolveAxis(world, 1, v[1] * h);
      this.resolveAxis(world, 0, v[0] * h);
      this.resolveAxis(world, 2, v[2] * h);

      const sp = Math.hypot(v[0], v[2]);
      this.speedXZ = sp;
      if (this.onGround && !this.inWater && sp > 0.7) {
        this.stepDist += sp * h;
        if (this.stepDist > 2.15) {
          this.stepDist = 0;
          const below = world.getBlock(p[0], p[1] - 0.3, p[2]);
          if (cb.onStep) cb.onStep(below);
        }
      } else {
        this.stepDist = Math.min(this.stepDist, 1.2);
      }
      if (this.inWater && !wasInWater && Math.abs(v[1]) > 2.5 && cb.onSplash) cb.onSplash();
      if (p[1] < -24) { this.reset(world); break; }
    }

    // Head bob amount eases smoothly.
    const targetAmp = this.onGround && !this.flying ? clamp(this.speedXZ / 4.35, 0, 1.4) : 0;
    this.bobAmp += (targetAmp - this.bobAmp) * Math.min(1, dt * 8);
    if (this.bobAmp > 0.03) this.bobPhase += dt * (6.4 + this.speedXZ * 0.85);
  }
}

export function raycast(world, origin, dir, maxDist = PLAYER.reach) {
  let x = Math.floor(origin[0]), y = Math.floor(origin[1]), z = Math.floor(origin[2]);
  const stepX = dir[0] > 0 ? 1 : dir[0] < 0 ? -1 : 0;
  const stepY = dir[1] > 0 ? 1 : dir[1] < 0 ? -1 : 0;
  const stepZ = dir[2] > 0 ? 1 : dir[2] < 0 ? -1 : 0;
  const ax = Math.abs(dir[0]) < 1e-9 ? 1e-9 : Math.abs(dir[0]);
  const ay = Math.abs(dir[1]) < 1e-9 ? 1e-9 : Math.abs(dir[1]);
  const az = Math.abs(dir[2]) < 1e-9 ? 1e-9 : Math.abs(dir[2]);
  let tMaxX = stepX === 0 ? Infinity : (stepX > 0 ? x + 1 - origin[0] : origin[0] - x) / ax;
  let tMaxY = stepY === 0 ? Infinity : (stepY > 0 ? y + 1 - origin[1] : origin[1] - y) / ay;
  let tMaxZ = stepZ === 0 ? Infinity : (stepZ > 0 ? z + 1 - origin[2] : origin[2] - z) / az;
  const tDX = stepX === 0 ? Infinity : 1 / ax, tDY = stepY === 0 ? Infinity : 1 / ay, tDZ = stepZ === 0 ? Infinity : 1 / az;
  let nx = 0, ny = 0, nz = 0, t = 0;
  for (let i = 0; i < 80; i++) {
    if (tMaxX <= tMaxY && tMaxX <= tMaxZ) {
      x += stepX; t = tMaxX; tMaxX += tDX; nx = -stepX; ny = 0; nz = 0;
    } else if (tMaxY <= tMaxZ) {
      y += stepY; t = tMaxY; tMaxY += tDY; nx = 0; ny = -stepY; nz = 0;
    } else {
      z += stepZ; t = tMaxZ; tMaxZ += tDZ; nx = 0; ny = 0; nz = -stepZ;
    }
    if (t > maxDist) break;
    if (y < 0 || y >= WH) continue;
    const id = world.getBlock(x, y, z);
    if (id === B.AIR || id === B.WATER) continue;
    return { x, y, z, nx, ny, nz, px: x + nx, py: y + ny, pz: z + nz, block: id, dist: t };
  }
  return null;
}

export function canPlaceAt(player, wx, wy, wz) {
  const r = PLAYER.radius + 0.02;
  const p = player.pos;
  const overlapX = wx + 1 > p[0] - r && wx < p[0] + r;
  const overlapY = wy + 1 > p[1] + 0.02 && wy < p[1] + PLAYER.height - 0.02;
  const overlapZ = wz + 1 > p[2] - r && wz < p[2] + r;
  return !(overlapX && overlapY && overlapZ) && wy >= 1 && wy < WH - 1;
}
