// Sky, lighting, terrain, roads, lake and distant scenery.
import {
  clamp, lerp, smoothstep, makeCanvas, canvasTexture, TAU, mulberry32
} from './utils.js';
import { WATER_Y, LAKE, ROAD_HALF } from './routes.js';

export const SUN_DIR = { x: -0.43, y: 0.15, z: -0.89 };
export const LIGHT_DIR = { x: -0.48, y: 0.56, z: -0.67 };

function makeEnvironmentMap(THREE, renderer) {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#2b6bc9');
  g.addColorStop(0.32, '#6fa4e4');
  g.addColorStop(0.47, '#ffd6a6');
  g.addColorStop(0.505, '#ffb072');
  g.addColorStop(0.54, '#8a5a46');
  g.addColorStop(0.6, '#5e3d31');
  g.addColorStop(1.0, '#3a2821');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  // Glowing low sun.
  const sx = 365, sy = 250;
  const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 150);
  sg.addColorStop(0, 'rgba(255,250,225,1)');
  sg.addColorStop(0.08, 'rgba(255,238,196,0.95)');
  sg.addColorStop(0.35, 'rgba(255,185,110,0.45)');
  sg.addColorStop(1, 'rgba(255,150,90,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft cloud bars near the horizon.
  for (let i = 0; i < 22; i++) {
    const x = (i * 197 + 60) % 1024;
    const y = 150 + (i * 53) % 110;
    const w = 70 + (i * 31) % 130;
    const h = 8 + (i * 7) % 16;
    const cg = ctx.createRadialGradient(x, y, 1, x, y, w);
    cg.addColorStop(0, i % 3 === 0 ? 'rgba(255,220,200,0.5)' : 'rgba(255,245,235,0.36)');
    cg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, h / w);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, w, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  if ('environmentIntensity' in renderer) renderer.toneMappingExposure = 1.02;
  return tex;
}

function makeSky(THREE) {
  const uniforms = {
    topColor: { value: new THREE.Color(0x2a6ed0) },
    horizonColor: { value: new THREE.Color(0xffb36f) },
    lowerColor: { value: new THREE.Color(0xb9614a) },
    sunColor: { value: new THREE.Color(0xfff0c4) },
    sunDir: { value: new THREE.Vector3(SUN_DIR.x, SUN_DIR.y, SUN_DIR.z).normalize() }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_Position.z = gl_Position.w;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vDir;
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 lowerColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      void main() {
        vec3 dir = normalize(vDir);
        float y = dir.y;
        float t = pow(clamp(y, 0.0, 1.0), 0.42);
        vec3 col = mix(horizonColor, topColor, t);
        float sd = max(dot(dir, sunDir), 0.0);
        // Warm bloom hugging the horizon + tight sun halo.
        float hBand = exp(-abs(y - 0.03) * 13.0);
        col = mix(col, vec3(1.0, 0.56, 0.26), hBand * 0.34 * (0.35 + 0.65 * sd));
        col += vec3(1.0, 0.68, 0.36) * pow(sd, 9.0) * 0.32;
        col += sunColor * pow(sd, 90.0) * 0.75;
        float disc = smoothstep(0.99955, 0.99982, sd);
        col = mix(col, vec3(1.0, 0.95, 0.82), disc);
        // Fade into warm haze below the horizon (hidden by terrain, useful at edges).
        col = mix(lowerColor, col, smoothstep(-0.08, 0.035, y));
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(2600, 40, 20), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -20;
  return mesh;
}

function createTerrain(THREE, env, res) {
  const half = 700;
  const geo = new THREE.BufferGeometry();
  const count = (res + 1) * (res + 1);
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const idx = new Uint32Array(res * res * 6);

  const grassA = new THREE.Color().setRGB(0.29, 0.38, 0.17, THREE.SRGBColorSpace);
  const grassB = new THREE.Color().setRGB(0.47, 0.43, 0.21, THREE.SRGBColorSpace);
  const grassC = new THREE.Color().setRGB(0.24, 0.33, 0.15, THREE.SRGBColorSpace);
  const sand = new THREE.Color().setRGB(0.80, 0.65, 0.44, THREE.SRGBColorSpace);
  const wetSand = new THREE.Color().setRGB(0.52, 0.45, 0.32, THREE.SRGBColorSpace);
  const rock = new THREE.Color().setRGB(0.40, 0.32, 0.28, THREE.SRGBColorSpace);
  const snow = new THREE.Color().setRGB(0.9, 0.92, 0.95, THREE.SRGBColorSpace);
  const c = new THREE.Color();

  let p = 0;
  for (let iz = 0; iz <= res; iz++) {
    const z = -half + (iz / res) * half * 2;
    for (let ix = 0; ix <= res; ix++) {
      const x = -half + (ix / res) * half * 2;
      const h = env.heightAt(x, z);
      pos[p] = x; pos[p + 1] = h; pos[p + 2] = z;

      const n1 = 0.5 + 0.5 * Math.sin(x * 0.029 + 1.2) * Math.cos(z * 0.031 - 0.6);
      const n2 = 0.5 + 0.5 * Math.sin(x * 0.071 + z * 0.053 + 2.1);
      const n3 = 0.5 + 0.5 * Math.sin(x * 0.013 - z * 0.017 + 0.4);
      c.copy(grassA).lerp(grassB, clamp(n1 * 0.65 + n2 * 0.35)).lerp(grassC, clamp(n3 * 0.6 - 0.15));

      const lx = (x - LAKE.x) / (LAKE.sx * 1.75), lz = (z - LAKE.z) / (LAKE.sz * 1.75);
      const ld = Math.hypot(lx, lz);
      let sandW = 1 - smoothstep(0.76, 1.12, ld);
      sandW = Math.max(sandW, (1 - smoothstep(5.5, 8.0, h)) * 0.6 * smoothstep(0.1, 0.4, n2 + 0.25));
      c.lerp(sand, clamp(sandW));
      if (h < WATER_Y + 0.3) c.lerp(wetSand, smoothstep(WATER_Y + 0.3, WATER_Y - 2.5, h));

      const rockW = clamp(smoothstep(22, 78, h) * 0.92 + smoothstep(12, 34, h) * 0.18);
      c.lerp(rock, rockW);
      const snowW = smoothstep(101, 128, h);
      c.lerp(snow, snowW);

      col[p] = c.r; col[p + 1] = c.g; col[p + 2] = c.b;
      p += 3;
    }
  }
  let q = 0;
  for (let iz = 0; iz < res; iz++) {
    for (let ix = 0; ix < res; ix++) {
      const a = iz * (res + 1) + ix;
      const b = a + 1;
      const d = a + (res + 1);
      const e = d + 1;
      idx[q++] = a; idx[q++] = d; idx[q++] = b;
      idx[q++] = b; idx[q++] = d; idx[q++] = e;
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.96, metalness: 0.0, envMapIntensity: 0.22
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

function roadTexture(THREE, env) {
  const rnd = mulberry32(9081);
  return canvasTexture(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#30323a';
    ctx.fillRect(0, 0, w, h);
    // Subtle longitudinal tire polish.
    const tg = ctx.createLinearGradient(0, 0, w, 0);
    tg.addColorStop(0, 'rgba(0,0,0,0.20)');
    tg.addColorStop(0.16, 'rgba(255,255,255,0.045)');
    tg.addColorStop(0.5, 'rgba(0,0,0,0.12)');
    tg.addColorStop(0.84, 'rgba(255,255,255,0.045)');
    tg.addColorStop(1, 'rgba(0,0,0,0.20)');
    ctx.fillStyle = tg;
    ctx.fillRect(0, 0, w, h);
    // Asphalt speckle.
    for (let i = 0; i < 2400; i++) {
      const a = rnd() * 0.14;
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.8})`;
      const s = 1 + rnd() * 2.2;
      ctx.fillRect(rnd() * w, rnd() * h, s, s);
    }
    // White edge lines with a little wear.
    ctx.fillStyle = 'rgba(238,236,226,0.9)';
    ctx.fillRect(12, 0, 7, h);
    ctx.fillRect(w - 19, 0, 7, h);
    // Yellow dashed centre line.
    ctx.fillStyle = '#f2c043';
    ctx.fillRect(w / 2 - 5, 26, 10, 300);
    ctx.fillStyle = 'rgba(40,40,44,0.25)';
    for (let i = 0; i < 16; i++) ctx.fillRect(w / 2 - 5, 26 + rnd() * 295, 10, 2 + rnd() * 5);
    // Shoulder grit.
    ctx.fillStyle = 'rgba(112,92,66,0.55)';
    ctx.fillRect(0, 0, 6, h);
    ctx.fillRect(w - 6, 0, 6, h);
  }, { THREE, repeat: [1, 1], anisotropy: env.anisotropy });
}

function ribbonGeometry(THREE, route, halfWidth, yOff, tile = 0, routeBias = 0) {
  const positions = [], uvs = [], indices = [];
  const samples = route.samples;
  const count = route.count;
  const segs = route.closed ? count : count - 1;
  let vi = 0;
  for (let i = 0; i < segs; i++) {
    const a = samples[i];
    const b = samples[(i + 1) % count];
    const ay = a.y + yOff + routeBias, by = b.y + yOff + routeBias;
    const aLx = a.x - a.nx * halfWidth, aLz = a.z - a.nz * halfWidth;
    const aRx = a.x + a.nx * halfWidth, aRz = a.z + a.nz * halfWidth;
    const bLx = b.x - b.nx * halfWidth, bLz = b.z - b.nz * halfWidth;
    const bRx = b.x + b.nx * halfWidth, bRz = b.z + b.nz * halfWidth;
    const sA = a.s, sB = (!route.closed && i === segs - 1) ? route.length : b.s;
    positions.push(aLx, ay, aLz, aRx, ay, aRz, bRx, by, bRz, bLx, by, bLz);
    if (tile > 0) {
      const vA = sA / tile, vB = sB / tile;
      uvs.push(0, vA, 1, vA, 1, vB, 0, vB);
    }
    indices.push(vi, vi + 1, vi + 2, vi, vi + 2, vi + 3);
    vi += 4;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (tile > 0) geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createRoads(THREE, env, routeSystem) {
  const group = new THREE.Group();
  group.name = 'roads';
  const shoulderMat = new THREE.MeshStandardMaterial({ color: 0xb08d66, roughness: 1, metalness: 0, envMapIntensity: 0.2 });
  const tex = roadTexture(THREE, env);
  const roadMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0.05, envMapIntensity: 0.4 });

  let bias = 0;
  for (const route of Object.values(routeSystem.routes)) {
    const shoulder = new THREE.Mesh(ribbonGeometry(THREE, route, ROAD_HALF + 3.2, 0.055, 0, bias), shoulderMat);
    shoulder.receiveShadow = true;
    shoulder.name = 'shoulder-' + route.id;
    group.add(shoulder);

    const road = new THREE.Mesh(ribbonGeometry(THREE, route, ROAD_HALF, 0.12, 14, bias + 0.01), roadMat);
    road.receiveShadow = true;
    road.name = 'road-' + route.id;
    group.add(road);
    bias += 0.006;
  }
  return group;
}

function createWater(THREE) {
  const geo = new THREE.PlaneGeometry(1500, 1500, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x0d94b8, roughness: 0.12, metalness: 0.35,
    transparent: true, opacity: 0.86, envMapIntensity: 1.25
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = WATER_Y;
  mesh.name = 'laguna';
  mesh.receiveShadow = false;
  return mesh;
}

function createFarScenery(THREE, scene) {
  const group = new THREE.Group();
  const defs = [
    [-980, -820, 300, 300, 0x6f5878, 7], [-430, -1160, 420, 410, 0x775d7d, 8],
    [330, -1250, 400, 360, 0x80637c, 7], [1020, -870, 320, 300, 0x755f7e, 6],
    [1280, -140, 360, 280, 0x81667a, 7], [1100, 720, 340, 230, 0x7f6472, 6],
    [-1180, 40, 310, 250, 0x6a5775, 7], [-860, 900, 330, 230, 0x765f73, 6],
    [240, 1250, 420, 250, 0x816978, 8], [-140, -1420, 480, 430, 0x6d5879, 7]
  ];
  defs.forEach(([x, z, r, h, color, seg], i) => {
    const g = new THREE.ConeGeometry(r, h, seg, 2);
    const pos = g.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const yy = pos.getY(k);
      const wobble = 1 + 0.16 * Math.sin(yy * 0.021 + i * 2.3) + 0.1 * Math.cos(k * 3.1 + i);
      pos.setX(k, pos.getX(k) * wobble);
      pos.setZ(k, pos.getZ(k) * wobble);
    }
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true, envMapIntensity: 0.25 });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, h / 2 - 24, z);
    mesh.rotation.y = i * 1.7;
    group.add(mesh);
  });
  scene.add(group);

  // Soft procedural clouds as depth-independent sprites.
  const cloudTex = canvasTexture(256, 128, (ctx, w, h) => {
    const blobs = [
      [70, 78, 46, 24], [112, 62, 58, 32], [158, 74, 50, 26], [196, 84, 36, 18],
      [126, 88, 82, 24], [42, 88, 34, 16]
    ];
    for (const [x, y, rx, ry] of blobs) {
      const g = ctx.createRadialGradient(x, y, 1, x, y, rx);
      g.addColorStop(0, 'rgba(255,246,236,0.72)');
      g.addColorStop(0.55, 'rgba(255,232,218,0.38)');
      g.addColorStop(1, 'rgba(255,220,205,0)');
      ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, TAU); ctx.fill(); ctx.restore();
    }
  }, { THREE });
  const cloudDefs = [
    [-360, 250, -980, 330, 120], [250, 330, -1150, 430, 150], [660, 240, -860, 320, 105],
    [-820, 290, -520, 380, 130], [980, 300, -300, 340, 120], [-160, 390, -1500, 520, 160],
    [620, 420, 300, 400, 130], [-680, 330, 420, 360, 115], [160, 230, -760, 260, 92]
  ];
  cloudDefs.forEach(([x, y, z, w, h], i) => {
    const m = new THREE.SpriteMaterial({
      map: cloudTex, transparent: true, opacity: 0.9, depthWrite: false, fog: false,
      color: i % 2 ? 0xffe9d8 : 0xffd7c2
    });
    const sp = new THREE.Sprite(m);
    sp.position.set(x, y, z);
    sp.scale.set(w, h, 1);
    group.add(sp);
  });
  return group;
}

function balloonTexture(THREE, colors) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    const n = colors.length;
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = colors[i];
      ctx.fillRect((i / n) * w, 0, w / n + 1, h);
    }
    // Equator band and gentle vertical shading.
    ctx.fillStyle = 'rgba(20,10,20,0.28)';
    ctx.fillRect(0, h * 0.72, w, h * 0.06);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.20)');
    g.addColorStop(0.5, 'rgba(0,0,0,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.30)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, { THREE });
}

function createBalloon(THREE, colors) {
  const g = new THREE.Group();
  const envMat = new THREE.MeshStandardMaterial({
    map: balloonTexture(THREE, colors), roughness: 0.75, metalness: 0.0, envMapIntensity: 0.35
  });
  const env = new THREE.Mesh(new THREE.SphereGeometry(5.2, 24, 14), envMat);
  env.scale.set(1, 1.22, 1);
  env.position.y = 3.2;
  g.add(env);
  const skirt = new THREE.Mesh(
    new THREE.CylinderGeometry(2.4, 1.15, 1.3, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x3a2a2f, roughness: 0.85, side: THREE.DoubleSide })
  );
  skirt.position.y = -2.9;
  g.add(skirt);

  const basket = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.15, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x7b4b2a, roughness: 0.95 })
  );
  basket.position.y = -7.6;
  g.add(basket);
  const rim = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.18, 1.72),
    new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.9 })
  );
  rim.position.y = -7.0;
  g.add(rim);

  const pts = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    pts.push(new THREE.Vector3(sx * 0.72, -7.0, sz * 0.72));
    pts.push(new THREE.Vector3(sx * 1.0, -4.1, sz * 1.0));
  }
  const ropes = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0x2a1f1a, transparent: true, opacity: 0.85 })
  );
  g.add(ropes);
  const flame = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd070, toneMapped: false })
  );
  flame.position.y = -4.3;
  g.add(flame);
  g.userData.flame = flame;
  return g;
}

function createBalloons(THREE, scene) {
  const defs = [
    { pos: [95, 64, -125], scale: 1.15, colors: ['#ff3d7f', '#ffb21f', '#ffb21f', '#ff3d7f', '#ffffff', '#ff3d7f', '#19c6c9', '#19c6c9'] },
    { pos: [-135, 100, -265], scale: 1.75, colors: ['#ff7a1a', '#fff0d0', '#e91e63', '#fff0d0', '#ff7a1a', '#2ec4b6', '#fff0d0', '#e91e63'] },
    { pos: [235, 86, -405], scale: 1.45, colors: ['#2ec4b6', '#ffd166', '#2ec4b6', '#ef476f', '#ffffff', '#ef476f', '#2ec4b6', '#ffd166'] },
    { pos: [-250, 72, 45], scale: 1.25, colors: ['#9b5de5', '#f15bb5', '#fee440', '#f15bb5', '#9b5de5', '#00bbf9', '#9b5de5', '#fee440'] }
  ];
  const list = defs.map((d, i) => {
    const b = createBalloon(THREE, d.colors);
    b.position.set(...d.pos);
    b.scale.setScalar(d.scale);
    b.rotation.y = i * 1.3;
    scene.add(b);
    return { group: b, base: d.pos.slice(), phase: i * 1.9, i };
  });
  return {
    list,
    update(dt, t) {
      for (const b of list) {
        b.group.position.y = b.base[1] + Math.sin(t * 0.32 + b.phase) * 1.4;
        b.group.position.x = b.base[0] + Math.sin(t * 0.055 + b.phase) * 5;
        b.group.rotation.y += dt * 0.05;
        b.group.userData.flame.scale.setScalar(0.85 + 0.25 * Math.sin(t * 9 + b.phase));
      }
    }
  };
}

function createBoats(THREE, scene) {
  const boats = [];
  const hullMat = new THREE.MeshStandardMaterial({ color: 0x7a4b2d, roughness: 0.8 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf5efe2, roughness: 0.6 });
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xfff7ea, roughness: 0.8, side: THREE.DoubleSide });
  const sailMat2 = new THREE.MeshStandardMaterial({ color: 0xff6b4a, roughness: 0.8, side: THREE.DoubleSide });

  function makeBoat(sailColorMat) {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 4.4), hullMat);
    hull.position.y = 0.25;
    g.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.05, 2.0, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(0.8, 1, 0.55);
    bow.position.set(0, 0.25, 3.0);
    g.add(bow);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.12, 3.4), trimMat);
    deck.position.y = 0.66;
    g.add(deck);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 5.2, 6), trimMat);
    mast.position.set(0, 3.2, 0.3);
    g.add(mast);
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 1.2, 0.35, 0, 5.5, 0.35, 0, 1.2, -2.1
    ], 3));
    sg.setIndex([0, 1, 2]);
    sg.computeVertexNormals();
    const sail = new THREE.Mesh(sg, sailColorMat);
    g.add(sail);
    const sg2 = new THREE.BufferGeometry();
    sg2.setAttribute('position', new THREE.Float32BufferAttribute([
      0, 1.4, 0.35, 0, 4.7, 0.35, 0, 1.4, 2.0
    ], 3));
    sg2.setIndex([0, 2, 1]);
    sg2.computeVertexNormals();
    const jib = new THREE.Mesh(sg2, trimMat);
    g.add(jib);
    return g;
  }
  const anchors = [
    [285, -120, 0.5, 0], [400, -175, 2.4, 7], [430, -85, -0.8, 12], [330, -80, 1.2, 15]
  ];
  anchors.forEach(([x, z, yaw, phase], i) => {
    const g = makeBoat(i === 1 ? sailMat2 : sailMat);
    g.position.set(x, WATER_Y + 0.05, z);
    g.rotation.y = yaw;
    g.scale.setScalar(i === 1 ? 1.25 : 1.05);
    scene.add(g);
    boats.push({ group: g, x, z, yaw, phase, rad: 5 + i * 2, speed: 0.035 + i * 0.006 });
  });
  return {
    update(dt, t) {
      for (const b of boats) {
        const a = t * b.speed + b.phase;
        b.group.position.x = b.x + Math.cos(a) * b.rad;
        b.group.position.z = b.z + Math.sin(a) * b.rad;
        b.group.position.y = WATER_Y + 0.06 + Math.sin(t * 1.3 + b.phase) * 0.1;
        b.group.rotation.y = b.yaw - a * 0.35;
        b.group.rotation.z = Math.sin(t * 0.9 + b.phase) * 0.035;
      }
    }
  };
}

function dustParticles(THREE, scene) {
  const N = 90;
  const pos = new Float32Array(N * 3);
  const seeds = [];
  const rnd = mulberry32(7741);
  for (let i = 0; i < N; i++) {
    seeds.push({ x: (rnd() - 0.5) * 90, y: 2 + rnd() * 16, z: (rnd() - 0.5) * 90, ph: rnd() * TAU, sp: 0.2 + rnd() * 0.5 });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffe3b8, size: 0.35, transparent: true, opacity: 0.55, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  scene.add(pts);
  return {
    update(t, focus) {
      for (let i = 0; i < N; i++) {
        const s = seeds[i];
        pos[i * 3] = focus.x + s.x + Math.sin(t * s.sp + s.ph) * 2.5;
        pos[i * 3 + 1] = focus.y + s.y + Math.sin(t * s.sp * 0.7 + s.ph) * 1.2;
        pos[i * 3 + 2] = focus.z + s.z + Math.cos(t * s.sp * 0.8 + s.ph) * 2.5;
      }
      geo.attributes.position.needsUpdate = true;
    }
  };
}

export function createEnvironment(scene, renderer, THREE, env, routeSystem, quality = {}) {
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  env.anisotropy = anisotropy;

  const envMap = makeEnvironmentMap(THREE, renderer);
  scene.environment = envMap;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.82;
  scene.background = new THREE.Color(0xeaa46e);
  scene.fog = new THREE.FogExp2(0xf0aa79, 0.00115);

  const sky = makeSky(THREE);
  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0xbfd8ff, 0x9a6644, 0.9);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffd9ad, 3.1);
  sun.castShadow = true;
  const isMobile = quality.mobile;
  sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  sun.shadow.camera.left = -46;
  sun.shadow.camera.right = 46;
  sun.shadow.camera.top = 46;
  sun.shadow.camera.bottom = -46;
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 240;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);

  // Cool rim light from the opposite side keeps the shadow side of cars readable.
  const rim = new THREE.DirectionalLight(0x8cbcff, 0.55);
  rim.position.set(60, 40, 80);
  scene.add(rim);

  const terrain = createTerrain(THREE, env, isMobile ? 160 : 184);
  scene.add(terrain);

  const water = createWater(THREE);
  scene.add(water);

  const roads = createRoads(THREE, env, routeSystem);
  scene.add(roads);

  scene.add(createFarScenery(THREE, scene));
  const balloons = createBalloons(THREE, scene);
  const boats = createBoats(THREE, scene);
  const dust = dustParticles(THREE, scene);

  const focusVec = new THREE.Vector3();
  function update(dt, t, focus) {
    focusVec.set(focus.x, focus.y, focus.z);
    sun.position.set(focus.x + LIGHT_DIR.x * 95, focus.y + LIGHT_DIR.y * 95, focus.z + LIGHT_DIR.z * 95);
    sun.target.position.set(focus.x, focus.y, focus.z);
    sun.target.updateMatrixWorld();
    rim.position.set(focus.x + 70, focus.y + 45, focus.z + 85);
    rim.target.position.copy(focusVec);
    rim.target.updateMatrixWorld();
    balloons.update(dt, t);
    boats.update(dt, t);
    dust.update(t, focusVec);
    // Gentle lake shimmer through material response.
    water.material.roughness = 0.11 + Math.sin(t * 0.4) * 0.015;
  }

  return { envMap, sky, hemi, sun, rim, terrain, water, roads, balloons, boats, dust, update };
}
