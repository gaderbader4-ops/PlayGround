import * as THREE from 'three';
import {
  CAR_CATALOG,
  RIVALS,
  ROAD_Y,
  ROAD_HALF,
  WORLD_RADIUS,
  FESTIVAL_HEIGHT,
  SHOWCASE,
  clamp,
  lerp,
  damp,
  terrainHeight,
  formatTime,
  formatTimeShort,
} from './config.js';
import { buildCar } from './carModel.js';

const UP = new THREE.Vector3(0, 1, 0);
const GEAR_LIMITS = [0, 35, 70, 110, 150, 190, 235, 300];

function gearInfo(kmh) {
  let gear = 1;
  for (let i = 1; i < GEAR_LIMITS.length - 1; i++) {
    if (kmh >= GEAR_LIMITS[i]) gear = i + 1;
  }
  const lo = GEAR_LIMITS[gear - 1];
  const hi = GEAR_LIMITS[gear];
  const rpm = clamp((kmh - lo) / (hi - lo), 0, 1);
  return { gear, rpm };
}

export class Game {
  constructor(opts) {
    this.scene = opts.scene;
    this.camera = opts.camera;
    this.renderer = opts.renderer;
    this.track = opts.track;
    this.world = opts.world;
    this.audio = opts.audio;
    this.smoke = opts.smoke;
    this.sparks = opts.sparks;
    this.callbacks = opts.callbacks || {};
    this.save = opts.save || { carId: 'falcon', colorIndex: 0, credits: 0 };

    this.state = 'menu';
    this.mode = 'circuit';
    this.paused = false;
    this.time = 0;
    this.raceTime = 0;
    this.countdown = 0;
    this.lastCountdownNumber = 0;
    this.totalLaps = 3;
    this.finishTimer = 0;
    this.resultsShown = false;
    this.finishCounter = 0;
    this.collisionCooldown = 0;
    this.boundaryCooldown = 0;
    this.speedlinesDrawn = false;

    this.camPos = new THREE.Vector3();
    this.camLook = new THREE.Vector3();
    this.camFov = 62;
    this.tmpV = new THREE.Vector3();
    this.tmpV2 = new THREE.Vector3();

    this.keys = new Set();
    this.touchPointers = new Map();

    this.hud = {
      mode: document.getElementById('hud-mode'),
      lap: document.getElementById('hud-lap'),
      time: document.getElementById('hud-time'),
      best: document.getElementById('hud-best'),
      posLabel: document.getElementById('hud-position-label'),
      posValue: document.getElementById('hud-position'),
      posTotal: document.getElementById('hud-position-total'),
      nitroFill: document.getElementById('nitro-fill'),
      nitroWrap: document.getElementById('nitro-wrap'),
      driftPop: document.getElementById('drift-pop'),
      driftScore: document.getElementById('drift-score'),
      offroad: document.getElementById('offroad-warning'),
      wrongway: document.getElementById('wrongway-warning'),
      speedo: document.getElementById('speedo'),
      minimap: document.getElementById('minimap'),
      speedlines: document.getElementById('speedlines'),
      positionBadge: document.getElementById('position-badge'),
    };
    this.textCache = {};
    this.speedoCtx = this.hud.speedo.getContext('2d');
    this.minimapCtx = this.hud.minimap.getContext('2d');
    this.speedCtx = this.hud.speedlines.getContext('2d');
    this.speedoSize = 140;
    this.minimapSize = 140;
    this.hudDpr = 1;

    // Minimap bounds.
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const s of this.track.samples) {
      minX = Math.min(minX, s.x); maxX = Math.max(maxX, s.x);
      minZ = Math.min(minZ, s.z); maxZ = Math.max(maxZ, s.z);
    }
    this.mapBounds = { minX, maxX, minZ, maxZ };

    this.buildShowcase();
    this.buildPlayerCar();
    this.buildRivals();
    this.bindInput();
    this.resize();
    this.enterMenuCamera(true);
  }

  // ------------------------------------------------------------------ setup
  currentCarSpec() {
    return CAR_CATALOG.find((c) => c.id === this.save.carId) || CAR_CATALOG[0];
  }

  currentPaint() {
    const spec = this.currentCarSpec();
    return spec.colors[this.save.colorIndex % spec.colors.length] || spec.colors[0];
  }

  buildShowcase() {
    if (this.showcaseCar) {
      this.scene.remove(this.showcaseCar.root);
    }
    const spec = this.currentCarSpec();
    const car = buildCar({ carId: spec.id, color: this.currentPaint() });
    car.root.position.set(SHOWCASE.x, FESTIVAL_HEIGHT + 0.2, SHOWCASE.z);
    car.root.rotation.y = 0;
    car.setHeadlights(true);
    this.scene.add(car.root);
    this.showcaseCar = car;
  }

  buildPlayerCar() {
    if (this.playerCar) {
      this.scene.remove(this.playerCar.root);
    }
    const spec = this.currentCarSpec();
    const car = buildCar({ carId: spec.id, color: this.currentPaint() });
    car.root.visible = false;
    car.setHeadlights(true);
    this.scene.add(car.root);
    this.playerCar = car;
  }

  buildRivals() {
    this.rivals = RIVALS.map((r, i) => {
      const car = buildCar({ carId: r.car, color: r.color });
      car.root.visible = false;
      car.setHeadlights(true);
      this.scene.add(car.root);
      const spec = CAR_CATALOG.find((c) => c.id === r.car);
      return {
        index: i,
        name: r.name,
        color: r.color,
        car,
        spec,
        skill: r.skill,
        laneBias: r.lane,
        latAccel: r.latAccel,
        topSpeed: spec.topSpeed,
        dist: 0,
        laps: 0,
        speed: 0,
        offset: r.lane,
        x: 0, y: 0, z: 0,
        yaw: 0,
        progress: 0,
        finished: false,
        finishTime: 0,
        finishOrder: 0,
        wheelSpin: 0,
      };
    });
  }

  applyGarageSelection(carId, colorIndex) {
    this.save.carId = carId;
    this.save.colorIndex = colorIndex;
    this.buildShowcase();
    this.buildPlayerCar();
  }

  // ------------------------------------------------------------------ input
  bindInput() {
    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      if (e.repeat) return;
      this.keys.add(code);
      if (code === 'KeyR' && (this.state === 'racing' || this.state === 'countdown')) {
        this.resetCar();
      }
      if ((code === 'Escape' || code === 'KeyP') && (this.state === 'racing' || this.state === 'countdown' || this.state === 'finished')) {
        this.callbacks.onPauseRequest?.();
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.clearTouch();
    });

    const buttons = document.querySelectorAll('[data-action]');
    buttons.forEach((btn) => {
      const action = btn.dataset.action;
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        try { btn.setPointerCapture(e.pointerId); } catch {}
        if (!this.touchPointers.has(action)) this.touchPointers.set(action, new Set());
        this.touchPointers.get(action).add(e.pointerId);
        btn.classList.add('pressed');
        this.callbacks.onUserGesture?.();
      };
      const up = (e) => {
        const set = this.touchPointers.get(action);
        if (set) {
          set.delete(e.pointerId);
          if (set.size === 0) btn.classList.remove('pressed');
        }
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('lostpointercapture', up);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('#game-root')) e.preventDefault();
    });
  }

  clearTouch() {
    for (const set of this.touchPointers.values()) set.clear();
    document.querySelectorAll('[data-action].pressed').forEach((b) => b.classList.remove('pressed'));
  }

  touchActive(action) {
    const set = this.touchPointers.get(action);
    return !!set && set.size > 0;
  }

  getInput() {
    const k = this.keys;
    let steer = 0;
    if (k.has('ArrowLeft') || k.has('KeyA') || this.touchActive('steer-left')) steer -= 1;
    if (k.has('ArrowRight') || k.has('KeyD') || this.touchActive('steer-right')) steer += 1;
    const throttle = k.has('ArrowUp') || k.has('KeyW') || this.touchActive('throttle') ? 1 : 0;
    const brake = k.has('ArrowDown') || k.has('KeyS') || this.touchActive('brake') ? 1 : 0;
    const handbrake = k.has('Space') || this.touchActive('handbrake');
    const nitro = k.has('ShiftLeft') || k.has('ShiftRight') || this.touchActive('nitro');
    return { steer, throttle, brake, handbrake, nitro };
  }

  // ------------------------------------------------------------------ camera
  enterMenuCamera(snap = false) {
    this.camFov = 46;
    this.camera.fov = 46;
    this.camera.updateProjectionMatrix();
    if (snap) this.updateMenuCamera(0, true);
  }

  updateMenuCamera(dt, snap = false) {
    const t = this.time;
    const angle = Math.sin(t * 0.17) * 0.62 + 0.1;
    const radius = 9.4;
    const cx = SHOWCASE.x + Math.sin(angle) * radius;
    const cz = SHOWCASE.z + Math.cos(angle) * radius;
    const cy = FESTIVAL_HEIGHT + 3.15 + Math.sin(t * 0.33) * 0.22;
    const target = new THREE.Vector3(SHOWCASE.x, FESTIVAL_HEIGHT + 1.05, SHOWCASE.z);
    const dir = this.tmpV2.set(target.x - cx, target.y - cy, target.z - cz).normalize();
    const right = new THREE.Vector3().crossVectors(dir, UP).normalize();
    const shift = window.innerWidth > 820 ? 2.15 : 0;
    target.addScaledVector(right, -shift);
    if (snap) {
      this.camera.position.set(cx, cy, cz);
      this.camLook.copy(target);
    } else {
      this.camera.position.lerp(new THREE.Vector3(cx, cy, cz), 1 - Math.exp(-4 * dt));
      this.camLook.lerp(target, 1 - Math.exp(-5 * dt));
    }
    this.camera.lookAt(this.camLook);
  }

  snapChaseCamera() {
    const p = this.player;
    const fwd = new THREE.Vector3(Math.sin(p.yaw), 0, Math.cos(p.yaw));
    this.camPos.set(p.x - fwd.x * 8.8, p.y + 3.4, p.z - fwd.z * 8.8);
    this.camLook.set(p.x + fwd.x * 4, p.y + 1.2, p.z + fwd.z * 4);
    this.camFov = 62;
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
  }

  updateChaseCamera(dt) {
    const p = this.player;
    const speed = Math.hypot(p.vx, p.vz);
    const fwd = this.tmpV.set(Math.sin(p.yaw), 0, Math.cos(p.yaw));
    const dirBlend = new THREE.Vector3(fwd.x, 0, fwd.z);
    if (speed > 4) {
      const vdir = new THREE.Vector3(p.vx / speed, 0, p.vz / speed);
      dirBlend.lerp(vdir, 0.26).normalize();
    }
    const ratio = clamp(speed / 70, 0, 1);
    const dist = 8.7 + ratio * 1.3;
    const height = 3.35 + ratio * 0.3;
    const desired = new THREE.Vector3(p.x - dirBlend.x * dist, p.y + height, p.z - dirBlend.z * dist);
    const ground = terrainHeight(desired.x, desired.z) + 1.5;
    if (desired.y < ground) desired.y = ground;
    const k = 1 - Math.exp(-6.2 * dt);
    this.camPos.lerp(desired, k);
    const look = new THREE.Vector3(p.x + fwd.x * (3.8 + ratio * 2.4), p.y + 1.15, p.z + fwd.z * (3.8 + ratio * 2.4));
    this.camLook.lerp(look, 1 - Math.exp(-8.5 * dt));
    this.camera.position.copy(this.camPos);
    if (speed > 18) {
      const amp = (speed / 70) * 0.035 + (p.nitro ? 0.055 : 0);
      this.camera.position.x += (Math.random() - 0.5) * amp;
      this.camera.position.y += (Math.random() - 0.5) * amp;
    }
    this.camera.lookAt(this.camLook);
    const targetFov = 62 + ratio * 10 + (p.nitro ? 5 : 0);
    this.camFov = damp(this.camFov, targetFov, 4, dt);
    this.camera.fov = this.camFov;
    this.camera.updateProjectionMatrix();
  }

  updateFinishCamera(dt) {
    const p = this.player;
    const angle = this.finishTimer * 0.42 + 0.5;
    const desired = new THREE.Vector3(p.x + Math.sin(angle) * 8.5, p.y + 3.1, p.z + Math.cos(angle) * 8.5);
    const ground = terrainHeight(desired.x, desired.z) + 1.5;
    if (desired.y < ground) desired.y = ground;
    this.camPos.lerp(desired, 1 - Math.exp(-3.2 * dt));
    this.camLook.lerp(new THREE.Vector3(p.x, p.y + 1.0, p.z), 1 - Math.exp(-5 * dt));
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);
    this.camFov = damp(this.camFov, 52, 3, dt);
    this.camera.fov = this.camFov;
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------------ modes
  startMode(mode) {
    this.mode = mode;
    this.paused = false;
    this.resultsShown = false;
    this.finishTimer = 0;
    this.finishCounter = 0;
    this.raceTime = 0;
    this.collisionCooldown = 0;
    this.boundaryCooldown = 0;
    this.clearTouch();
    this.keys.clear();
    this.showcaseCar.root.visible = false;
    this.playerCar.root.visible = true;
    this.playerCar.setNitro(false);

    const L = this.track.length;
    const spec = this.playerCar.spec;
    const p = {
      x: 0, y: 0, z: 0, yaw: 0, vx: 0, vz: 0,
      steer: 0, throttle: 0, brake: 0,
      vf: 0, vr: 0, speed: 0,
      nitroAmount: 0.65, nitro: false, prevNitro: false,
      wheelSpin: 0, roll: 0, pitch: 0,
      onRoad: true, offroad: false, nearest: null,
      s: 0, prevS: 0, completedLaps: 0,
      lapStart: 0, lapTimes: [], bestLap: Infinity,
      driftScore: 0, driftCombo: 0, driftTimer: 0, drifting: false,
      wrongWayTimer: 0, smokeAcc: 0, sparkAcc: 0,
      finished: false, finishTime: 0, finalPosition: 1,
      topSpeedKmh: 0, resetCooldown: 0, bumpPhase: Math.random() * 10,
    };

    if (mode === 'free') {
      this.totalLaps = 0;
      const s = this.track.sampleAt(0);
      p.x = s.x; p.z = s.z; p.y = terrainHeight(s.x, s.z) + ROAD_Y;
      p.yaw = s.heading;
      p.s = 0; p.prevS = 0;
      this.state = 'racing';
      this.raceTime = 0;
      this.callbacks.onStateChange?.('racing');
      this.callbacks.onToast?.('انطلق بحرية! اجمع لوحات XP المنتشرة على الطريق', 'info');
    } else {
      this.totalLaps = mode === 'circuit' ? 3 : 2;
      // Grid slots: 3 rows of 2 behind the start line.
      const slots = [];
      for (let row = 0; row < 3; row++) {
        const back = 8 + row * 7.2;
        slots.push({ s: L - back, lat: -2.55 });
        slots.push({ s: L - back, lat: 2.55 });
      }
      // Player starts at the back-right slot.
      const playerSlot = slots[5];
      const ps = this.track.sampleAt(playerSlot.s);
      p.x = ps.x + ps.nx * playerSlot.lat;
      p.z = ps.z + ps.nz * playerSlot.lat;
      p.y = terrainHeight(p.x, p.z) + ROAD_Y;
      p.yaw = ps.heading;
      p.s = playerSlot.s;
      p.prevS = playerSlot.s;
      p.nearest = this.track.nearest(p.x, p.z);

      // Rivals.
      this.rivals.forEach((ai, i) => {
        if (mode === 'circuit') {
          const slot = slots[i];
          ai.dist = slot.s;
          ai.offset = slot.lat;
          ai.laneBias = slot.lat * 0.55;
          ai.laps = 0;
          ai.speed = 0;
          ai.finished = false;
          ai.finishTime = 0;
          ai.finishOrder = 0;
          ai.progress = slot.s - L;
          ai.car.root.visible = true;
          const smp = this.track.sampleAt(ai.dist);
          ai.x = smp.x + smp.nx * ai.offset;
          ai.z = smp.z + smp.nz * ai.offset;
          ai.y = terrainHeight(ai.x, ai.z) + ROAD_Y;
          ai.yaw = smp.heading;
          ai.car.root.position.set(ai.x, ai.y, ai.z);
          ai.car.root.rotation.y = ai.yaw;
          ai.car.body.rotation.z = 0;
          ai.car.body.rotation.x = 0;
        } else {
          ai.car.root.visible = false;
        }
      });

      this.state = 'countdown';
      this.countdown = 3.0;
      this.lastCountdownNumber = 4;
      this.callbacks.onStateChange?.('countdown');
    }

    this.player = p;
    this.playerCar.root.position.set(p.x, p.y, p.z);
    this.playerCar.root.rotation.y = p.yaw;
    this.playerCar.body.rotation.set(0, 0, 0);
    this.snapChaseCamera();
    this.resize();
    this.audio.init();
    this.audio.startMusic();
  }

  returnToMenu() {
    this.state = 'menu';
    this.paused = false;
    this.clearTouch();
    this.keys.clear();
    this.playerCar.root.visible = false;
    this.playerCar.setNitro(false);
    for (const ai of this.rivals) ai.car.root.visible = false;
    this.showcaseCar.root.visible = true;
    this.enterMenuCamera(false);
    this.audio.updateEngine({ active: false });
    this.callbacks.onStateChange?.('menu');
  }

  setPaused(paused) {
    this.paused = paused;
    if (paused) {
      this.clearTouch();
      this.keys.clear();
      this.audio.updateEngine({ active: false });
    }
  }

  // ------------------------------------------------------------------ player
  resetCar() {
    const p = this.player;
    if (!p || p.resetCooldown > 0) return;
    const near = this.track.nearest(p.x, p.z);
    const sm = near.sample;
    const lat = clamp(near.lateral, -3.5, 3.5);
    p.x = sm.x + sm.nx * lat;
    p.z = sm.z + sm.nz * lat;
    p.y = terrainHeight(p.x, p.z) + ROAD_Y;
    p.yaw = sm.heading;
    p.vx = 0; p.vz = 0; p.vf = 0; p.vr = 0; p.steer = 0;
    p.s = (near.s + this.track.length) % this.track.length;
    p.prevS = p.s;
    p.wrongWayTimer = 0;
    p.resetCooldown = 1.0;
    this.playerCar.root.position.set(p.x, p.y, p.z);
    this.playerCar.root.rotation.y = p.yaw;
    this.snapChaseCamera();
    this.callbacks.onToast?.('تم استرداد السيارة', 'info');
    this.audio.click();
  }

  updatePlayer(dt) {
    const p = this.player;
    const spec = this.playerCar.spec;
    const input = this.getInput();
    const L = this.track.length;

    p.resetCooldown = Math.max(0, p.resetCooldown - dt);
    p.steer = damp(p.steer, input.steer, 9.5, dt);
    p.throttle = damp(p.throttle, input.throttle, 11, dt);
    p.brake = damp(p.brake, input.brake, 13, dt);
    const handbrake = input.handbrake;

    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);
    const rx = -Math.cos(p.yaw);
    const rz = Math.sin(p.yaw);
    let vf = p.vx * fx + p.vz * fz;
    let vr = p.vx * rx + p.vz * rz;

    const near = this.track.nearest(p.x, p.z);
    const onRoad = Math.abs(near.lateral) <= ROAD_HALF + 0.45;
    const offroad = !onRoad;
    const offroadFactor = offroad ? spec.offroad : 1;

    const wantNitro = input.nitro && p.nitroAmount > 0.015 && vf > 2.5;
    if (wantNitro) {
      p.nitroAmount = Math.max(0, p.nitroAmount - dt * 0.25);
    } else {
      p.nitroAmount = Math.min(1, p.nitroAmount + dt * 0.03);
    }
    if (wantNitro && !p.prevNitro) this.audio.nitroBurst();
    p.prevNitro = wantNitro;
    p.nitro = wantNitro;

    const maxSpeed = spec.topSpeed * (wantNitro ? 1.16 : 1) * offroadFactor;

    // Engine.
    if (p.throttle > 0.01) {
      if (vf < maxSpeed) {
        const curve = 1.15 - 0.62 * clamp(vf / maxSpeed, 0, 1);
        vf += spec.accel * p.throttle * curve * (wantNitro ? spec.nitroBoost : 1) * dt;
      }
      if (vf > maxSpeed) vf = damp(vf, maxSpeed, 2.4, dt);
    } else {
      const decel = (1.1 + Math.abs(vf) * 0.045) * dt;
      if (Math.abs(vf) <= decel) vf = 0;
      else vf -= Math.sign(vf) * decel;
    }
    // Brakes / reverse.
    if (p.brake > 0.01) {
      if (vf > 0.4) {
        vf -= spec.brake * p.brake * dt;
      } else {
        vf -= spec.accel * 0.55 * p.brake * dt;
        vf = Math.max(vf, -14);
      }
    }
    if (handbrake) vf *= Math.exp(-0.5 * dt);
    if (vf > maxSpeed) vf = damp(vf, maxSpeed, 1.9, dt);

    // Steering.
    const speedAbs = Math.abs(vf);
    const steerGain = clamp(speedAbs / 4.2, 0, 1) * (1 - 0.55 * clamp(speedAbs / spec.topSpeed, 0, 1));
    const yawRate = p.steer * spec.handling * 2.15 * steerGain * (handbrake ? 1.55 : 1) * (vf < -0.5 ? -1 : 1);
    p.yaw -= yawRate * dt;

    // Lateral grip.
    const grip = spec.grip * (handbrake ? 0.2 : 1) * (offroad ? 0.55 : 1) * (wantNitro ? 0.9 : 1);
    vr *= Math.exp(-grip * dt);

    // Recompose velocity.
    p.vx = fx * vf + rx * vr;
    p.vz = fz * vf + rz * vr;
    p.x += p.vx * dt;
    p.z += p.vz * dt;

    // World boundary.
    const r = Math.hypot(p.x, p.z);
    if (r > WORLD_RADIUS) {
      const k = WORLD_RADIUS / r;
      p.x *= k; p.z *= k;
      p.vx *= 0.35; p.vz *= 0.35;
      if (this.boundaryCooldown <= 0) {
        this.callbacks.onToast?.('حدود المنطقة — عد إلى الحلبة', 'warn');
        this.boundaryCooldown = 4;
      }
    }
    this.boundaryCooldown = Math.max(0, this.boundaryCooldown - dt);

    // Lap / progress.
    const near2 = this.track.nearest(p.x, p.z);
    const s = near2.s;
    const prevS = p.s;
    p.s = s;
    p.prevS = prevS;
    if (this.mode !== 'free') {
      if (prevS > L * 0.8 && s < L * 0.2) {
        p.completedLaps++;
        if (p.completedLaps === 1) {
          p.lapStart = this.raceTime;
        } else {
          const lapTime = this.raceTime - p.lapStart;
          p.lapStart = this.raceTime;
          p.lapTimes.push(lapTime);
          const isBest = lapTime < p.bestLap;
          if (isBest) p.bestLap = lapTime;
          const lapNum = Math.min(p.completedLaps - 1, this.totalLaps);
          this.callbacks.onLap?.(lapNum, p.bestLap, lapTime, isBest);
          if (p.completedLaps > this.totalLaps) {
            this.finishRace();
          }
        }
      } else if (prevS < L * 0.2 && s > L * 0.8) {
        p.completedLaps = Math.max(0, p.completedLaps - 1);
      }
    }
    p.nearest = near2;
    p.onRoad = onRoad;
    p.offroad = offroad;
    p.vf = vf;
    p.vr = vr;
    p.speed = Math.hypot(p.vx, p.vz);
    p.topSpeedKmh = Math.max(p.topSpeedKmh, p.speed * 3.6);

    // Drift scoring.
    const drifting = Math.abs(vr) > 3.2 && Math.abs(vf) > 8 && !offroad;
    p.drifting = drifting;
    if (drifting) {
      p.driftTimer = 0.65;
      p.driftCombo += Math.abs(vr) * dt * 13;
      p.driftScore += Math.abs(vr) * dt * 10;
      p.nitroAmount = Math.min(1, p.nitroAmount + Math.abs(vr) * dt * 0.02);
    } else {
      p.driftTimer -= dt;
      if (p.driftTimer <= 0) p.driftCombo = 0;
    }

    // Wrong-way detection.
    const sm = near2.sample;
    const along = p.vx * sm.tx + p.vz * sm.tz;
    if (along < -4 && p.speed > 4) p.wrongWayTimer += dt;
    else p.wrongWayTimer = 0;

    // Visual placement.
    const bump = offroad
      ? Math.sin(this.time * 31 + p.bumpPhase) * 0.028 * clamp(p.speed / 18, 0, 1)
      : Math.sin(this.time * 19 + p.bumpPhase) * 0.004 * clamp(p.speed / 40, 0, 1);
    p.y = terrainHeight(p.x, p.z) + ROAD_Y + bump;
    this.playerCar.root.position.set(p.x, p.y, p.z);
    this.playerCar.root.rotation.y = p.yaw;

    const targetRoll = -p.steer * clamp(Math.abs(vf) / spec.topSpeed, 0, 1) * 0.085 - vr * 0.008;
    p.roll = damp(p.roll, targetRoll, 6, dt);
    const targetPitch = (p.throttle > 0.1 && vf < spec.topSpeed * 0.82 ? -0.022 : 0) + (p.brake > 0.1 && vf > 1 ? 0.036 : 0);
    p.pitch = damp(p.pitch, targetPitch, 7, dt);
    this.playerCar.body.rotation.z = p.roll;
    this.playerCar.body.rotation.x = p.pitch;
    this.playerCar.body.position.y = spec.ride;

    // Wheels.
    p.wheelSpin += (vf / this.playerCar.wheelRadius) * dt;
    for (const w of this.playerCar.wheels) w.rotation.x = p.wheelSpin;
    for (const pivot of this.playerCar.frontPivots) pivot.rotation.y = -p.steer * 0.42;
    this.playerCar.setNitro(wantNitro);

    // Particles.
    this.spawnDrivingParticles(dt, p, offroad, handbrake, wantNitro);

    // Collisions with rivals.
    if (this.mode === 'circuit' && this.collisionCooldown <= 0) {
      for (const ai of this.rivals) {
        const dx = p.x - ai.x;
        const dz = p.z - ai.z;
        const d = Math.hypot(dx, dz);
        if (d < 2.9 && d > 0.001) {
          const overlap = 2.9 - d;
          p.x += (dx / d) * overlap * 0.65;
          p.z += (dz / d) * overlap * 0.65;
          p.vx += (dx / d) * overlap * 2.2;
          p.vz += (dz / d) * overlap * 2.2;
          ai.speed *= 0.94;
          this.collisionCooldown = 0.35;
          this.audio.crash();
          this.spawnCollisionSparks((p.x + ai.x) / 2, p.y + 0.7, (p.z + ai.z) / 2);
          break;
        }
      }
    }
    this.collisionCooldown = Math.max(0, this.collisionCooldown - dt);
  }

  spawnDrivingParticles(dt, p, offroad, handbrake, nitro) {
    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);
    const rx = -Math.cos(p.yaw);
    const rz = Math.sin(p.yaw);
    const speed = p.speed;
    const skidding = (p.drifting || (handbrake && speed > 6)) && speed > 6;
    const dusty = offroad && speed > 5;

    if (skidding || dusty) {
      p.smokeAcc += dt * (dusty ? 34 : 26);
      while (p.smokeAcc >= 1) {
        p.smokeAcc -= 1;
        const side = Math.random() < 0.5 ? -1 : 1;
        const wx = p.x - fx * 1.45 + rx * side * 0.86;
        const wz = p.z - fz * 1.45 + rz * side * 0.86;
        const wy = p.y + 0.22;
        const col = dusty
          ? { r: 0.78, g: 0.6, b: 0.42 }
          : { r: 0.86, g: 0.86, b: 0.9 };
        this.smoke.spawn({
          x: wx + (Math.random() - 0.5) * 0.3,
          y: wy,
          z: wz + (Math.random() - 0.5) * 0.3,
          vx: -p.vx * 0.12 + (Math.random() - 0.5) * 1.4,
          vy: 0.5 + Math.random() * 0.8,
          vz: -p.vz * 0.12 + (Math.random() - 0.5) * 1.4,
          life: 0.65 + Math.random() * 0.45,
          size: 0.45 + Math.random() * 0.3,
          endSize: dusty ? 2.8 : 2.2,
          color: col,
          alpha: dusty ? 0.5 : 0.42,
          drag: 1.3,
        });
      }
    }

    if (nitro) {
      p.sparkAcc += dt * 70;
      while (p.sparkAcc >= 1) {
        p.sparkAcc -= 1;
        const side = Math.random() < 0.5 ? -1 : 1;
        const ex = p.x - fx * 2.45 + rx * side * 0.45;
        const ez = p.z - fz * 2.45 + rz * side * 0.45;
        const hot = Math.random() < 0.45;
        this.sparks.spawn({
          x: ex,
          y: p.y + 0.36 + (Math.random() - 0.5) * 0.12,
          z: ez,
          vx: -fx * (5 + Math.random() * 7) + p.vx * 0.35 + (Math.random() - 0.5) * 2.2,
          vy: 0.4 + Math.random() * 1.2,
          vz: -fz * (5 + Math.random() * 7) + p.vz * 0.35 + (Math.random() - 0.5) * 2.2,
          life: 0.22 + Math.random() * 0.25,
          size: 0.16 + Math.random() * 0.12,
          endSize: 0.02,
          color: hot ? { r: 1, g: 0.72, b: 0.3 } : { r: 0.3, g: 0.85, b: 1 },
          alpha: 0.95,
          drag: 1.5,
          gravity: 1.5,
        });
      }
    }
  }

  spawnCollisionSparks(x, y, z) {
    for (let i = 0; i < 12; i++) {
      this.sparks.spawn({
        x, y, z,
        vx: (Math.random() - 0.5) * 8,
        vy: 1 + Math.random() * 4,
        vz: (Math.random() - 0.5) * 8,
        life: 0.3 + Math.random() * 0.3,
        size: 0.16 + Math.random() * 0.1,
        endSize: 0.02,
        color: { r: 1, g: 0.65 + Math.random() * 0.3, b: 0.25 },
        alpha: 1,
        gravity: 6,
        drag: 0.8,
      });
    }
  }

  spawnCollectBurst(x, y, z) {
    for (let i = 0; i < 30; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 6;
      const purple = Math.random() < 0.6;
      this.sparks.spawn({
        x, y, z,
        vx: Math.cos(a) * sp,
        vy: 1 + Math.random() * 5,
        vz: Math.sin(a) * sp,
        life: 0.5 + Math.random() * 0.5,
        size: 0.2 + Math.random() * 0.16,
        endSize: 0.02,
        color: purple ? { r: 0.72, g: 0.35, b: 1 } : { r: 0.25, g: 0.9, b: 1 },
        alpha: 1,
        gravity: 5,
        drag: 0.9,
      });
    }
    for (let i = 0; i < 10; i++) {
      this.smoke.spawn({
        x, y, z,
        vx: (Math.random() - 0.5) * 3,
        vy: 0.5 + Math.random() * 1.5,
        vz: (Math.random() - 0.5) * 3,
        life: 0.7 + Math.random() * 0.4,
        size: 0.7,
        endSize: 2.6,
        color: { r: 0.75, g: 0.55, b: 1 },
        alpha: 0.35,
        drag: 1.2,
      });
    }
  }

  // ------------------------------------------------------------------ rivals
  updateRivals(dt) {
    const L = this.track.length;
    const p = this.player;
    const playerProgress = p.completedLaps === 0 ? p.s - L : p.completedLaps * L + p.s;

    for (const ai of this.rivals) {
      if (!ai.car.root.visible) continue;
      const ahead = this.track.sampleAt(ai.dist + 13 + ai.speed * 0.34);
      const curv = Math.abs(ahead.curvature);
      let target = Math.min(ai.topSpeed, Math.sqrt(ai.latAccel / Math.max(curv, 0.0009))) * ai.skill;
      if (!ai.finished) {
        const gap = ai.progress - playerProgress;
        if (gap > 42) target *= 0.93;
        else if (gap < -32) target *= 1.065;
      } else {
        target = 13;
      }
      target = Math.min(target, ai.topSpeed);
      const accel = target > ai.speed ? 13.5 : 25;
      ai.speed += clamp(target - ai.speed, -accel * dt, accel * dt);
      ai.dist += ai.speed * dt;
      if (ai.dist >= L) {
        ai.dist -= L;
        ai.laps++;
        if (ai.laps > this.totalLaps && !ai.finished) {
          ai.finished = true;
          ai.finishTime = this.raceTime;
          ai.finishOrder = ++this.finishCounter;
        }
      }
      ai.progress = ai.laps === 0 ? ai.dist - L : ai.laps * L + ai.dist;

      const smp = this.track.sampleAt(ai.dist);
      const curvAhead = this.track.sampleAt(ai.dist + 9).curvature;
      const targetOffset = clamp(curvAhead * 95, -4.0, 4.0) * 0.7 + ai.laneBias * 0.55;
      ai.offset = damp(ai.offset, targetOffset, 2.1, dt);
      ai.x = smp.x + smp.nx * ai.offset;
      ai.z = smp.z + smp.nz * ai.offset;
      ai.y = terrainHeight(ai.x, ai.z) + ROAD_Y;
      ai.yaw = smp.heading;
      ai.car.root.position.set(ai.x, ai.y, ai.z);
      ai.car.root.rotation.y = ai.yaw;
      ai.car.body.rotation.z = damp(ai.car.body.rotation.z, -curvAhead * ai.speed * 0.11, 4, dt);
      ai.car.body.rotation.x = damp(ai.car.body.rotation.x, target > ai.speed ? -0.015 : 0.012, 4, dt);
      ai.wheelSpin += (ai.speed / ai.car.wheelRadius) * dt;
      for (const w of ai.car.wheels) w.rotation.x = ai.wheelSpin;
      const steerAngle = clamp(curvAhead * ai.speed * 0.55, -0.42, 0.42);
      for (const pivot of ai.car.frontPivots) pivot.rotation.y = -steerAngle;
    }
  }

  getPlayerPosition() {
    const p = this.player;
    if (this.mode !== 'circuit') return 1;
    if (p.finished) return p.finalPosition;
    const L = this.track.length;
    const progress = p.completedLaps === 0 ? p.s - L : p.completedLaps * L + p.s;
    let ahead = 0;
    for (const ai of this.rivals) {
      if (ai.finished || ai.progress > progress) ahead++;
    }
    return 1 + ahead;
  }

  // ------------------------------------------------------------------ finish
  finishRace() {
    const p = this.player;
    if (p.finished) return;
    const L = this.track.length;
    const progress = p.completedLaps === 0 ? p.s - L : p.completedLaps * L + p.s;
    let ahead = 0;
    if (this.mode === 'circuit') {
      for (const ai of this.rivals) {
        if (ai.finished || ai.progress > progress) ahead++;
      }
    }
    p.finalPosition = 1 + ahead;
    p.finished = true;
    p.finishTime = this.raceTime;
    this.state = 'finished';
    this.finishTimer = 0;
    this.resultsShown = false;
    this.playerCar.setNitro(false);
    this.audio.countdownBeep(true);
    // Celebration sparks.
    for (let i = 0; i < 50; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 7;
      const c = [
        { r: 1, g: 0.8, b: 0.25 },
        { r: 0.25, g: 0.9, b: 1 },
        { r: 1, g: 0.3, b: 0.55 },
        { r: 0.7, g: 1, b: 0.3 },
      ][i % 4];
      this.sparks.spawn({
        x: p.x, y: p.y + 1.2, z: p.z,
        vx: Math.cos(a) * sp,
        vy: 3 + Math.random() * 6,
        vz: Math.sin(a) * sp,
        life: 0.9 + Math.random() * 0.8,
        size: 0.22 + Math.random() * 0.16,
        endSize: 0.02,
        color: c,
        alpha: 1,
        gravity: 5,
        drag: 0.7,
      });
    }
    this.callbacks.onStateChange?.('finished');
  }

  buildResults() {
    const p = this.player;
    const mode = this.mode;
    let reward = 0;
    let medal = '';
    let title = '';
    if (mode === 'circuit') {
      const pos = p.finalPosition;
      const base = [1500, 1000, 700, 450, 300, 200][clamp(pos - 1, 0, 5)];
      reward = base + Math.min(300, Math.floor(p.driftScore / 6));
      title = pos === 1 ? 'فوز رائع!' : pos <= 3 ? 'منصة التتويج!' : 'سباق قوي!';
    } else {
      const t = p.finishTime;
      if (t <= 48) { medal = 'gold'; reward = 1200; title = 'ميدالية ذهبية!'; }
      else if (t <= 56) { medal = 'silver'; reward = 800; title = 'ميدالية فضية!'; }
      else if (t <= 68) { medal = 'bronze'; reward = 500; title = 'ميدالية برونزية!'; }
      else { medal = 'none'; reward = 250; title = 'أكملت التحدي!'; }
      reward += Math.min(200, Math.floor(p.driftScore / 8));
    }
    return {
      mode,
      position: p.finalPosition,
      totalRivals: this.rivals.length,
      totalTime: p.finishTime,
      bestLap: p.bestLap,
      lapTimes: p.lapTimes.slice(),
      reward,
      medal,
      title,
      driftScore: Math.floor(p.driftScore),
      topSpeed: Math.round(p.topSpeedKmh),
      carName: this.playerCar.spec.name,
    };
  }

  // ------------------------------------------------------------------ update
  update(dt, time) {
    this.time = time;
    if (this.state === 'menu' || this.state === 'garage') {
      this.updateMenuCamera(dt);
      this.world.update(dt, time, this.camera, this.tmpV.set(SHOWCASE.x, FESTIVAL_HEIGHT, SHOWCASE.z));
      this.smoke.update(dt);
      this.sparks.update(dt);
      this.audio.updateEngine({ active: false });
      return;
    }

    if (this.state === 'countdown') {
      this.countdown -= dt;
      const num = Math.ceil(this.countdown);
      if (num !== this.lastCountdownNumber && num > 0) {
        this.lastCountdownNumber = num;
        this.callbacks.onCountdown?.(String(num), false);
        this.audio.countdownBeep(false);
      }
      if (this.countdown <= 0) {
        this.state = 'racing';
        this.raceTime = 0;
        this.player.lapStart = 0;
        this.callbacks.onCountdown?.('GO!', true);
        this.callbacks.onStateChange?.('racing');
        this.audio.countdownBeep(true);
      }
      const input = this.getInput();
      this.audio.updateEngine({
        rpm: 0.16 + input.throttle * 0.55,
        throttle: input.throttle,
        speedRatio: 0,
        active: true,
      });
      this.updateChaseCamera(dt);
      this.world.update(dt, time, this.camera, this.player);
      this.smoke.update(dt);
      this.sparks.update(dt);
      this.updateHud();
      return;
    }

    if (this.state === 'racing') {
      this.raceTime += dt;
      this.updatePlayer(dt);
      if (this.mode === 'circuit') this.updateRivals(dt);
      this.checkCollectibles();
      if (this.state === 'racing') {
        this.updateChaseCamera(dt);
        this.updateHud();
      }
    } else if (this.state === 'finished') {
      this.finishTimer += dt;
      // Coast to a stop.
      const p = this.player;
      p.vx = damp(p.vx, 0, 1.6, dt);
      p.vz = damp(p.vz, 0, 1.6, dt);
      p.speed = Math.hypot(p.vx, p.vz);
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.y = terrainHeight(p.x, p.z) + ROAD_Y;
      p.wheelSpin += (p.speed / this.playerCar.wheelRadius) * dt;
      for (const w of this.playerCar.wheels) w.rotation.x = p.wheelSpin;
      this.playerCar.root.position.set(p.x, p.y, p.z);
      this.playerCar.body.rotation.z = damp(this.playerCar.body.rotation.z, 0, 3, dt);
      this.playerCar.body.rotation.x = damp(this.playerCar.body.rotation.x, 0, 3, dt);
      this.updateFinishCamera(dt);
      this.updateHud();
      if (this.finishTimer > 1.25 && !this.resultsShown) {
        this.resultsShown = true;
        const results = this.buildResults();
        this.callbacks.onFinish?.(results);
      }
    }

    // Audio + world + particles.
    const p = this.player;
    const kmh = p ? p.speed * 3.6 : 0;
    const { gear, rpm } = gearInfo(kmh);
    this.audio.updateEngine({
      rpm: p ? clamp(0.16 + rpm * 0.84, 0, 1) : 0,
      throttle: p ? p.throttle : 0,
      speedRatio: p ? clamp(p.speed / 70, 0, 1.2) : 0,
      drifting: p ? p.drifting || (p.speed > 6 && this.getInput().handbrake) : false,
      nitro: p ? p.nitro : false,
      active: this.state === 'racing' || this.state === 'finished',
    });
    this.world.update(dt, time, this.camera, p || this.tmpV.set(SHOWCASE.x, FESTIVAL_HEIGHT, SHOWCASE.z));
    this.smoke.update(dt);
    this.sparks.update(dt);
    this.drawSpeedlines(p ? clamp(p.speed / 70, 0, 1) : 0, p ? p.nitro : false);
  }

  checkCollectibles() {
    const p = this.player;
    if (!p) return;
    for (const c of this.world.collectibles) {
      if (c.collected) continue;
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      if (dx * dx + dz * dz < 3.6 * 3.6) {
        c.collected = true;
        c.group.visible = false;
        this.spawnCollectBurst(c.x, c.baseY, c.z);
        this.audio.collect();
        const total = this.world.collectibles.length;
        const count = this.world.collectibles.filter((x) => x.collected).length;
        this.callbacks.onCollect?.(100, count, total, c.id);
        this.callbacks.onToast?.(`لوحة XP  +100`, 'xp');
        if (count === total) {
          this.callbacks.onToast?.('رائع! جمعت كل لوحات XP في المهرجان', 'xp');
        }
      }
    }
  }

  // ------------------------------------------------------------------ HUD
  setText(el, text) {
    if (!el) return;
    const key = el.id;
    if (this.textCache[key] !== text) {
      this.textCache[key] = text;
      el.textContent = text;
    }
  }

  updateHud() {
    const p = this.player;
    if (!p) return;
    const kmh = p.speed * 3.6;
    const { gear, rpm } = gearInfo(kmh);
    const h = this.hud;

    const modeNames = { circuit: 'سباق الحلبة', timeattack: 'تحدي الزمن', free: 'جولة حرة' };
    this.setText(h.mode, modeNames[this.mode] || '');
    this.setText(h.time, formatTime(this.raceTime));

    if (this.mode === 'free') {
      const count = this.world.collectibles.filter((c) => c.collected).length;
      const total = this.world.collectibles.length;
      this.setText(h.lap, 'استكشف');
      this.setText(h.best, 'اجمع لوحات XP');
      this.setText(h.posLabel, 'لوحات XP');
      this.setText(h.posValue, String(count));
      this.setText(h.posTotal, `/${total}`);
      h.positionBadge?.classList.remove('long');
    } else {
      const lap = clamp(Math.max(1, p.completedLaps), 1, this.totalLaps);
      this.setText(h.lap, `اللفة ${lap}/${this.totalLaps}`);
      this.setText(h.best, p.bestLap < Infinity ? `أفضل لفة ${formatTime(p.bestLap)}` : 'أفضل لفة --:--.--');
      if (this.mode === 'circuit') {
        this.setText(h.posLabel, 'المركز');
        this.setText(h.posValue, String(this.getPlayerPosition()));
        this.setText(h.posTotal, `/${this.rivals.length + 1}`);
        h.positionBadge?.classList.remove('long');
      } else {
        this.setText(h.posLabel, 'أفضل لفة');
        this.setText(h.posValue, p.bestLap < Infinity ? formatTimeShort(p.bestLap) : '--:--');
        this.setText(h.posTotal, '');
        h.positionBadge?.classList.add('long');
      }
    }

    // Nitro bar.
    if (h.nitroFill) h.nitroFill.style.width = `${Math.round(p.nitroAmount * 100)}%`;
    if (h.nitroWrap) h.nitroWrap.classList.toggle('active', p.nitro);

    // Drift popup.
    if (h.driftPop) {
      const show = p.driftTimer > 0 && p.driftCombo > 4 && this.state === 'racing';
      h.driftPop.classList.toggle('show', show);
      if (show) this.setText(h.driftScore, `انجراف  +${Math.round(p.driftCombo)}`);
    }

    // Warnings.
    if (h.offroad) h.offroad.classList.toggle('show', p.offroad && p.speed > 6 && this.state === 'racing');
    if (h.wrongway) h.wrongway.classList.toggle('show', p.wrongWayTimer > 1.1 && this.state === 'racing');

    this.drawSpeedo(kmh, gear, rpm, p.nitro);
    this.drawMinimap();
  }

  drawSpeedo(kmh, gear, rpm, nitro) {
    const ctx = this.speedoCtx;
    const size = this.speedoSize;
    const dpr = this.hudDpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;
    const r = size * 0.405;
    const start = Math.PI * 0.75;
    const end = Math.PI * 2.25;

    // Glass disc.
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.475, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(9,11,20,0.66)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.stroke();

    // Arc background.
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.lineWidth = size * 0.062;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.stroke();

    // Active arc.
    const ratio = clamp(kmh / 260, 0, 1);
    const grad = ctx.createLinearGradient(0, size, size, 0);
    grad.addColorStop(0, '#35e6ff');
    grad.addColorStop(0.55, '#ffd166');
    grad.addColorStop(1, '#ff3b4e');
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + (end - start) * Math.max(0.002, ratio));
    ctx.lineWidth = size * 0.062;
    ctx.strokeStyle = grad;
    ctx.stroke();

    // Ticks.
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = Math.max(1, size * 0.009);
    for (let i = 0; i <= 10; i++) {
      const a = start + ((end - start) * i) / 10;
      const r1 = r * 0.86;
      const r2 = r * 0.72;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Needle.
    const na = start + (end - start) * ratio;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(na) * r * 0.1, cy - Math.sin(na) * r * 0.1);
    ctx.lineTo(cx + Math.cos(na) * r * 0.76, cy + Math.sin(na) * r * 0.76);
    ctx.strokeStyle = nitro ? '#35e6ff' : '#ff5a3c';
    ctx.lineWidth = size * 0.018;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.032, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Speed readout.
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.round(size * 0.235)}px "Racing Sans One", Arial, sans-serif`;
    ctx.fillText(String(Math.round(kmh)), cx, cy + size * 0.065);
    ctx.font = `700 ${Math.round(size * 0.075)}px Cairo, Arial, sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.fillText('كم/س', cx, cy + size * 0.215);

    // Gear / nitro label.
    ctx.font = `900 ${Math.round(size * 0.1)}px "Racing Sans One", Arial, sans-serif`;
    ctx.fillStyle = nitro ? '#35e6ff' : '#ffd166';
    ctx.fillText(nitro ? 'N2O' : `G${gear}`, cx, cy - size * 0.19);
  }

  drawMinimap() {
    const ctx = this.minimapCtx;
    const size = this.minimapSize;
    const dpr = this.hudDpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    // Glass disc.
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(9,11,20,0.62)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.stroke();

    const b = this.mapBounds;
    const pad = size * 0.15;
    const rangeX = b.maxX - b.minX;
    const rangeZ = b.maxZ - b.minZ;
    const scale = (size - pad * 2) / Math.max(rangeX, rangeZ);
    const ox = cx - ((b.minX + b.maxX) / 2) * scale;
    const oy = cy - ((b.minZ + b.maxZ) / 2) * scale;
    const toMap = (x, z) => [x * scale + ox, z * scale + oy];

    // Circuit.
    ctx.beginPath();
    const samples = this.track.samples;
    for (let i = 0; i < samples.length; i += 4) {
      const [mx, my] = toMap(samples[i].x, samples[i].z);
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.lineTo(mx, my);
    }
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.lineWidth = size * 0.05;
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.stroke();
    ctx.lineWidth = size * 0.02;
    ctx.strokeStyle = 'rgba(255,255,255,0.82)';
    ctx.stroke();

    // Start line marker.
    const s0 = samples[0];
    const [sx, sy] = toMap(s0.x, s0.z);
    ctx.beginPath();
    ctx.arc(sx, sy, size * 0.032, 0, Math.PI * 2);
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#15161c';
    ctx.stroke();

    // Collectibles.
    if (this.mode === 'free') {
      for (const c of this.world.collectibles) {
        if (c.collected) continue;
        const [mx, my] = toMap(c.x, c.z);
        ctx.beginPath();
        ctx.arc(mx, my, size * 0.024, 0, Math.PI * 2);
        ctx.fillStyle = '#c084fc';
        ctx.fill();
      }
    }

    // Rivals.
    if (this.mode === 'circuit') {
      for (const ai of this.rivals) {
        if (!ai.car.root.visible) continue;
        const [mx, my] = toMap(ai.x, ai.z);
        ctx.beginPath();
        ctx.arc(mx, my, size * 0.028, 0, Math.PI * 2);
        ctx.fillStyle = ai.color;
        ctx.fill();
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(0,0,0,0.55)';
        ctx.stroke();
      }
    }

    // Player arrow.
    const p = this.player;
    if (p) {
      const [px, py] = toMap(p.x, p.z);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.PI - p.yaw);
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.058);
      ctx.lineTo(size * 0.04, size * 0.042);
      ctx.lineTo(0, size * 0.022);
      ctx.lineTo(-size * 0.04, size * 0.042);
      ctx.closePath();
      ctx.fillStyle = '#35e6ff';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.restore();
    }
  }

  drawSpeedlines(speedRatio, nitro) {
    const active = speedRatio > 0.62 || nitro;
    if (!active && !this.speedlinesDrawn) return;
    const ctx = this.speedCtx;
    const w = this.hud.speedlines.width;
    const h = this.hud.speedlines.height;
    ctx.clearRect(0, 0, w, h);
    this.speedlinesDrawn = active;
    if (!active) return;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.hypot(w, h) * 0.56;
    const intensity = nitro ? 1 : clamp((speedRatio - 0.62) / 0.38, 0, 1);
    ctx.lineCap = 'round';
    for (let i = 0; i < 44; i++) {
      const a = Math.random() * Math.PI * 2;
      const r0 = maxR * (0.42 + Math.random() * 0.26);
      const len = maxR * (0.07 + Math.random() * 0.2) * intensity;
      const x0 = cx + Math.cos(a) * r0;
      const y0 = cy + Math.sin(a) * r0;
      const x1 = cx + Math.cos(a) * (r0 + len);
      const y1 = cy + Math.sin(a) * (r0 + len);
      ctx.strokeStyle = nitro
        ? `rgba(120,230,255,${0.08 + Math.random() * 0.16})`
        : `rgba(255,255,255,${0.04 + Math.random() * 0.1})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.hudDpr = dpr;
    for (const [canvas, key] of [
      [this.hud.speedo, 'speedoSize'],
      [this.hud.minimap, 'minimapSize'],
    ]) {
      const rect = canvas.getBoundingClientRect();
      const size = Math.round(rect.width) || (key === 'speedoSize' ? 140 : 140);
      this[key] = size;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }
    this.hud.speedlines.width = window.innerWidth;
    this.hud.speedlines.height = window.innerHeight;
    this.speedlinesDrawn = false;
  }
}
