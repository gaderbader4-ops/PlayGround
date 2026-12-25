import * as THREE from 'three'
import { loadMaterials } from './materials.js'
import { buildTown, SPAWN_POINTS } from './layout.js'
import { mulberry32 } from '../textures.js'

const SUN_DIR = new THREE.Vector3(-0.52, 0.3, -0.8).normalize()

function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Rolling dune height outside the town bowl. */
export function duneHeight(x, z) {
  const r = Math.hypot(x, z)
  if (r < 36) return 0
  const t = smoothstep(36, 130, r)
  const waves = 2.6 + 2.2 * Math.sin(x * 0.042 + 1.3) * Math.cos(z * 0.047 - 0.4) + 1.5 * Math.sin((x - z) * 0.027)
  const ripple = 0.35 * Math.sin(x * 0.21 + z * 0.13) * Math.cos(z * 0.17)
  return Math.max(0, t * (waves + ripple))
}

function buildSky() {
  const uniforms = {
    uTop: { value: new THREE.Color(0x18294a) },
    uMid: { value: new THREE.Color(0x7a4a52) },
    uHorizon: { value: new THREE.Color(0xf2a05a) },
    uSunColor: { value: new THREE.Color(0xffd29a) },
    uSunDir: { value: SUN_DIR.clone() },
    uTime: { value: 0 },
  }
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.3, 9.2); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.22, h));
        col = mix(col, uTop, smoothstep(0.12, 0.72, h));
        float sd = max(dot(d, uSunDir), 0.0);
        col += uSunColor * (smoothstep(0.99925, 0.99978, sd) * 15.0 + pow(sd, 180.0) * 1.3 + pow(sd, 22.0) * 0.42 + pow(sd, 5.0) * 0.22);
        float haze = exp(-max(h, 0.0) * 7.0);
        col = mix(col, uHorizon, haze * 0.52);
        vec2 uv = d.xz / (max(h, 0.0) + 0.16);
        float n = fbm(uv * 1.2 + vec2(uTime * 0.006, 0.0));
        float n2 = fbm(uv * 3.1 - vec2(uTime * 0.011, 3.0));
        float clouds = smoothstep(0.5, 0.8, n * 0.72 + n2 * 0.28) * smoothstep(0.015, 0.22, h) * (1.0 - smoothstep(0.55, 0.95, h));
        vec3 cloudCol = mix(vec3(0.3, 0.22, 0.27), vec3(1.0, 0.62, 0.38), pow(sd, 2.0) * 0.85 + 0.2);
        col = mix(col, cloudCol, clouds * 0.72);
        float star = step(0.9974, hash(floor(d.xz / (abs(h) + 0.25) * 250.0)));
        col += vec3(0.8, 0.86, 1.0) * star * smoothstep(0.4, 0.85, h) * 0.5;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(420, 40, 24), mat)
  mesh.frustumCulled = false
  mesh.renderOrder = -10
  mesh.userData.noShoot = true
  return { mesh, uniforms }
}

function buildEnvironmentMap(renderer) {
  const envScene = new THREE.Scene()
  const geo = new THREE.SphereGeometry(20, 24, 16)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)
  const top = new THREE.Color(0x2c4a78)
  const mid = new THREE.Color(0xb56c5c)
  const horizon = new THREE.Color(0xffc17d)
  const ground = new THREE.Color(0x7a5a3e)
  const c = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 20
    if (y >= 0) {
      if (y < 0.25) c.copy(horizon).lerp(mid, smoothstep(0, 0.25, y))
      else c.copy(mid).lerp(top, smoothstep(0.25, 0.9, y))
    } else {
      c.copy(horizon).lerp(ground, smoothstep(0, 0.35, -y))
    }
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }))
  envScene.add(sky)
  // Warm sun blob
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffe0b0 }))
  sun.position.copy(SUN_DIR).multiplyScalar(16)
  envScene.add(sun)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const rt = pmrem.fromScene(envScene, 0.04)
  pmrem.dispose()
  geo.dispose()
  return rt.texture
}

export async function createWorld(renderer, onProgress) {
  const scene = new THREE.Scene()
  const fogColor = new THREE.Color(0xcf9566)
  scene.fog = new THREE.Fog(fogColor, 46, 190)
  scene.background = fogColor.clone()
  scene.environment = buildEnvironmentMap(renderer)
  scene.environmentIntensity = 0.5

  const mat = await loadMaterials(renderer, (p) => onProgress?.(0.25 + p * 0.45))

  /* ------------------------- Lights ------------------------- */
  const sun = new THREE.DirectionalLight(0xffb979, 3.3)
  sun.position.copy(SUN_DIR).multiplyScalar(95)
  sun.target.position.set(0, 0, -2)
  scene.add(sun.target)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = -34
  sun.shadow.camera.right = 34
  sun.shadow.camera.top = 38
  sun.shadow.camera.bottom = -34
  sun.shadow.camera.near = 20
  sun.shadow.camera.far = 170
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.04
  scene.add(sun)

  const hemi = new THREE.HemisphereLight(0x9db6dc, 0x9a6a44, 0.82)
  scene.add(hemi)
  const amb = new THREE.AmbientLight(0x3c2e28, 0.35)
  scene.add(amb)

  const sky = buildSky()
  scene.add(sky.mesh)

  /* ------------------------- Colliders ------------------------- */
  const colliders = []
  const shootables = []
  const explosives = []
  const fires = []
  const lamps = []
  const animated = []
  const spawnPoints = SPAWN_POINTS

  function addCollider(x, z, w, d, h, type = 'wall', rot = 0) {
    const col = { x, z, w, d, h, type, rot, hw: w / 2, hd: d / 2, c: Math.cos(rot), s: Math.sin(rot), br: Math.hypot(w, d) / 2 }
    colliders.push(col)
    return col
  }

  const ctx = {
    root: scene, scene, mat, shootables, explosives, fires, lamps, animated, spawnPoints,
    addCollider, pbr: mat.pbr,
  }

  /* ------------------------- Ground ------------------------- */
  const sandMat = mat.pbr('sand', { color: 0xf0d9b2, rx: 120, ry: 120, normalScale: 1.6, roughness: 1, env: 0.16 })
  const gGeo = new THREE.PlaneGeometry(460, 460, 110, 110)
  gGeo.rotateX(-Math.PI / 2)
  {
    const gp = gGeo.attributes.position
    for (let i = 0; i < gp.count; i++) {
      gp.setY(i, duneHeight(gp.getX(i), gp.getZ(i)) - 0.02)
    }
    gGeo.computeVertexNormals()
  }
  const ground = new THREE.Mesh(gGeo, sandMat)
  ground.receiveShadow = true
  ground.userData.noShoot = false
  ground.userData.isGround = true
  scene.add(ground)
  shootables.push(ground)

  // Paved town floor
  const plazaMat = mat.pbr('concrete', { color: 0xb7a188, rx: 15, ry: 19, normalScale: 0.9, roughness: 1, env: 0.22 })
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(46, 60), plazaMat)
  plaza.rotation.x = -Math.PI / 2
  plaza.position.set(0, 0.01, -2.5)
  plaza.receiveShadow = true
  scene.add(plaza)
  shootables.push(plaza)

  // Alley / north road darker paving
  const roadMat = mat.pbr('concrete', { color: 0x8f8474, rx: 5, ry: 2, normalScale: 1.1, roughness: 1, env: 0.2 })
  const makeStrip = (x, z, w, l, ry = 0, y = 0.018, material = roadMat) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), material)
    m.rotation.x = -Math.PI / 2
    m.rotation.z = ry
    m.position.set(x, y, z)
    m.receiveShadow = true
    scene.add(m)
    shootables.push(m)
    return m
  }
  makeStrip(0, -25.5, 7.4, 10, 0, 0.02)      // north road under the gate
  makeStrip(-17.5, -5.6, 14, 3.2, 0, 0.02)   // west alley
  makeStrip(18.0, -6.0, 14, 3.2, 0, 0.02)    // east alley
  makeStrip(-16.0, 7.25, 13, 2.7, 0, 0.02)   // SW alley
  makeStrip(16.5, 7.35, 14, 2.9, 0, 0.02)    // SE alley

  // Sand drifts softening the edges of the paving
  {
    const rand = mulberry32(881)
    const driftPos = [
      [-9.6, -16.0, 3.2], [9.2, -16.4, 3.0], [-9.4, 16.6, 3.4], [9.0, 16.3, 3.2],
      [-15.5, -5.0, 1.8], [15.6, -6.6, 1.8], [-13.2, 6.6, 1.6], [13.5, 7.8, 1.6],
      [0, -20.2, 2.4], [-21.8, -12, 3.6], [21.5, -11, 3.4], [-21.5, 3, 3.4], [21.5, 2.5, 3.4],
      [-20.5, 16.5, 3.6], [20.5, 16.8, 3.6],
    ]
    const driftGeo = new THREE.CircleGeometry(1, 20)
    driftPos.forEach(([x, z, s], i) => {
      const m = new THREE.Mesh(driftGeo, mat.sandPatchMat)
      m.rotation.x = -Math.PI / 2
      m.rotation.z = rand() * Math.PI * 2
      m.position.set(x + (rand() - 0.5) * 1.2, 0.028 + i * 0.0007, z + (rand() - 0.5) * 1.0)
      m.scale.set(s * (0.9 + rand() * 0.5), s * (0.6 + rand() * 0.4), 1)
      m.renderOrder = 1
      m.castShadow = false
      m.receiveShadow = false
      m.userData.noShoot = true
      scene.add(m)
    })
  }

  /* ------------------------- Town ------------------------- */
  onProgress?.(0.78)
  buildTown(ctx)
  onProgress?.(0.9)

  /* ------------------------- Distant dunes / mesas ------------------------- */
  {
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x9a7657, roughness: 1, metalness: 0, flatShading: true, envMapIntensity: 0.15 })
    const mesas = [
      [-130, -160, 42, 34, 1.7], [150, -150, 36, 28, 1.4], [-190, -30, 38, 24, 1.5],
      [190, 20, 46, 30, 1.4], [-150, 140, 40, 22, 1.5], [140, 160, 34, 20, 1.3],
    ]
    for (const [x, z, r, h, sf] of mesas) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.7 * sf, r * sf, h, 9, 3), rockMat)
      m.position.set(x, h / 2 - 3, z)
      m.userData.noShoot = true
      m.castShadow = false
      m.receiveShadow = false
      m.frustumCulled = false
      scene.add(m)
    }
    // Dune-side boulders near town
    const bGeo = new THREE.DodecahedronGeometry(1, 0)
    const rand = mulberry32(4421)
    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2
      const rr = 27 + rand() * 11
      const x = Math.cos(a) * rr
      const z = Math.sin(a) * rr
      const s = 0.5 + rand() * 1.3
      const m = new THREE.Mesh(bGeo, rockMat)
      m.position.set(x, duneHeight(x, z) + s * 0.35, z)
      m.scale.set(s * (1 + rand()), s * (0.6 + rand() * 0.5), s * (1 + rand()))
      m.rotation.set(rand() * 3, rand() * 3, rand() * 3)
      m.castShadow = true
      m.receiveShadow = true
      m.userData.noShoot = true
      scene.add(m)
    }
  }

  /* ------------------------- Dust motes ------------------------- */
  const DUST_COUNT = 420
  const dustGeo = new THREE.BufferGeometry()
  const dustPos = new Float32Array(DUST_COUNT * 3)
  const dustMeta = []
  {
    const rand = mulberry32(7781)
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPos[i * 3] = (rand() - 0.5) * 46
      dustPos[i * 3 + 1] = 0.3 + rand() * 6.5
      dustPos[i * 3 + 2] = -24 + rand() * 46
      dustMeta.push({ vx: 0.25 + rand() * 0.5, vy: (rand() - 0.5) * 0.1, ph: rand() * 20, amp: 0.25 + rand() * 0.5 })
    }
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))
  const dustMat = new THREE.PointsMaterial({
    map: mat.px.glow, color: 0xffd9a8, size: 0.13, transparent: true, opacity: 0.55, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: true,
  })
  const dust = new THREE.Points(dustGeo, dustMat)
  dust.frustumCulled = false
  scene.add(dust)

  // Smoke columns far away (spawned via effects in update)
  const smokeColumns = [
    { x: -27, y: 13, z: -36, size: 7.5, acc: 0, rate: 0.3 },
    { x: 31, y: 11, z: -27, size: 8.5, acc: 0.1, rate: 0.34 },
    { x: 23, y: 8, z: 33, size: 6.0, acc: 0.2, rate: 0.36 },
  ]

  /* ------------------------- Helpers ------------------------- */
  const bounds = { minX: -10.3, maxX: 10.3, minZ: -15.6, maxZ: 16.1 }

  function resolveCircle(pos, radius) {
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < colliders.length; i++) {
        const c = colliders[i]
        const dx = pos.x - c.x
        const dz = pos.z - c.z
        const lim = c.br + radius + 0.2
        if (dx > lim || dx < -lim || dz > lim || dz < -lim) continue
        // local coords
        let lx = dx * c.c - dz * c.s
        let lz = dx * c.s + dz * c.c
        const cx = Math.max(-c.hw, Math.min(c.hw, lx))
        const cz = Math.max(-c.hd, Math.min(c.hd, lz))
        let ox = lx - cx
        let oz = lz - cz
        const d2 = ox * ox + oz * oz
        if (d2 >= radius * radius) continue
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2)
          const push = radius - d
          lx += (ox / d) * push
          lz += (oz / d) * push
        } else {
          const px = c.hw - Math.abs(lx)
          const pz = c.hd - Math.abs(lz)
          if (px < pz) lx = (lx < 0 ? -1 : 1) * (c.hw + radius)
          else lz = (lz < 0 ? -1 : 1) * (c.hd + radius)
        }
        pos.x = c.x + lx * c.c + lz * c.s
        pos.z = c.z - lx * c.s + lz * c.c
      }
    }
    return pos
  }

  /** 3D segment vs 2D collider footprints: blocks if the line passes below the collider top. */
  function lineBlocked(x1, y1, z1, x2, y2, z2) {
    const dx = x2 - x1
    const dz = z2 - z1
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i]
      if (c.h < 0.55) continue
      // transform segment into collider local space
      const ax = x1 - c.x, az = z1 - c.z
      const lx1 = ax * c.c - az * c.s
      const lz1 = ax * c.s + az * c.c
      const bx = dx * c.c - dz * c.s
      const bz = dx * c.s + dz * c.c
      let tmin = 0
      let tmax = 1
      // X slab
      if (Math.abs(bx) < 1e-8) {
        if (lx1 < -c.hw || lx1 > c.hw) continue
      } else {
        let t1 = (-c.hw - lx1) / bx
        let t2 = (c.hw - lx1) / bx
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp }
        if (t1 > tmin) tmin = t1
        if (t2 < tmax) tmax = t2
        if (tmin > tmax) continue
      }
      // Z slab
      if (Math.abs(bz) < 1e-8) {
        if (lz1 < -c.hd || lz1 > c.hd) continue
      } else {
        let t1 = (-c.hd - lz1) / bz
        let t2 = (c.hd - lz1) / bz
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp }
        if (t1 > tmin) tmin = t1
        if (t2 < tmax) tmax = t2
        if (tmin > tmax) continue
      }
      const yAt = y1 + (y2 - y1) * tmin
      if (yAt < c.h + 0.02) return true
    }
    return false
  }

  function update(dt, t, effects) {
    sky.uniforms.uTime.value = t
    // keep the sky centred on the camera so the horizon never shifts
    const cam = update.camera
    if (cam) sky.mesh.position.copy(cam.position)
    for (const fn of animated) fn(t, dt)
    for (const l of lamps) {
      l.light.intensity = l.base * (0.9 + 0.07 * Math.sin(t * 9.0 + l.phase) + 0.05 * Math.sin(t * 23.0 + l.phase * 2.0))
    }
    // dust drift
    const arr = dustGeo.attributes.position.array
    for (let i = 0; i < DUST_COUNT; i++) {
      const m = dustMeta[i]
      arr[i * 3] += (m.vx + Math.sin(t * 0.5 + m.ph) * 0.25) * dt
      arr[i * 3 + 1] += (m.vy + Math.sin(t * 0.7 + m.ph) * 0.12 * m.amp) * dt
      arr[i * 3 + 2] += (0.12 + Math.cos(t * 0.4 + m.ph) * 0.22) * dt
      if (arr[i * 3] > 23) arr[i * 3] = -23
      if (arr[i * 3 + 2] > 22) arr[i * 3 + 2] = -26
      if (arr[i * 3 + 1] > 7) arr[i * 3 + 1] = 0.25
      if (arr[i * 3 + 1] < 0.15) arr[i * 3 + 1] = 6.5
    }
    dustGeo.attributes.position.needsUpdate = true
    if (effects) {
      // burning barrels
      for (const f of fires) {
        f.acc = (f.acc || 0) + dt
        if (f.acc > 0.085) {
          f.acc = 0
          effects.firePuff(f.x, f.y, f.z, f.size || 1)
        }
        f.smAcc = (f.smAcc || 0) + dt
        if (f.smAcc > 0.42) {
          f.smAcc = 0
          effects.ambientSmoke(f.x, f.y + 0.9, f.z, 0.75, 0x3a332d, 0.42, 1.1)
        }
      }
      // distant smoke columns
      for (const s of smokeColumns) {
        s.acc += dt
        if (s.acc > s.rate) {
          s.acc = 0
          effects.ambientSmoke(s.x + (Math.random() - 0.5) * 3, s.y + Math.random() * 1.5, s.z + (Math.random() - 0.5) * 3, s.size, 0x4a3d34, 0.4, 2.2, 1.4)
        }
      }
    }
  }

  function applyQuality(q) {
    const high = q === 'high'
    const low = q === 'low'
    sun.castShadow = !low
    const size = high ? 2048 : 1024
    if (sun.shadow.mapSize.x !== size) {
      sun.shadow.mapSize.set(size, size)
      if (sun.shadow.map) {
        sun.shadow.map.dispose()
        sun.shadow.map = null
      }
    }
    dustMat.size = low ? 0.1 : 0.13
    dustGeo.setDrawRange(0, low ? 200 : DUST_COUNT)
  }

  // ground & floor should also resolve line-of-sight naturally via raycast (no collider needed)
  return {
    scene, sun, hemi, amb, sky, ground, dust, mat,
    colliders, shootables, explosives, fires, lamps, animated, spawnPoints, bounds, smokeColumns,
    resolveCircle, lineBlocked, update, applyQuality, addCollider, SUN_DIR, fires,
  }
}

export { SPAWN_POINTS }
