import * as THREE from 'three';
import {
  ROUTE_POINTS,
  ROAD_Y,
  ROAD_HALF,
  SHOULDER_HALF,
  terrainHeight,
  angleDelta,
  clamp,
  mulberry32,
} from './config.js';

function makeAsphaltTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#2c2e37';
  g.fillRect(0, 0, 256, 256);
  const rnd = mulberry32(7);
  for (let i = 0; i < 5200; i++) {
    const v = 35 + Math.floor(rnd() * 45);
    g.fillStyle = `rgba(${v},${v + 2},${v + 8},${0.18 + rnd() * 0.3})`;
    const s = 1 + rnd() * 2.2;
    g.fillRect(rnd() * 256, rnd() * 256, s, s);
  }
  for (let i = 0; i < 14; i++) {
    g.strokeStyle = `rgba(15,16,20,${0.12 + rnd() * 0.12})`;
    g.lineWidth = 1 + rnd() * 1.5;
    g.beginPath();
    let x = rnd() * 256;
    let y = rnd() * 256;
    g.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += (rnd() - 0.5) * 40;
      y += (rnd() - 0.5) * 40;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function makeDirtTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#8c5f3d';
  g.fillRect(0, 0, 128, 128);
  const rnd = mulberry32(21);
  for (let i = 0; i < 1800; i++) {
    const v = rnd();
    g.fillStyle = v > 0.5 ? `rgba(190,140,90,${0.1 + rnd() * 0.2})` : `rgba(70,42,25,${0.1 + rnd() * 0.2})`;
    g.fillRect(rnd() * 128, rnd() * 128, 1 + rnd() * 3, 1 + rnd() * 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCheckerTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 64;
  const g = c.getContext('2d');
  const cols = 16;
  const rows = 2;
  const cw = c.width / cols;
  const ch = c.height / rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#f5f5f5' : '#15161a';
      g.fillRect(x * cw, y * ch, cw, ch);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function makeBannerTexture(title, sub, accent = '#ff7a1a', bg = '#12131a') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 160;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 1024, 0);
  grad.addColorStop(0, bg);
  grad.addColorStop(0.5, '#1d1f2c');
  grad.addColorStop(1, bg);
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 160);
  // Checkered strips at both ends.
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#f4f4f4' : '#16171d';
      g.fillRect(x * 28, y * 40, 28, 40);
      g.fillRect(1024 - 112 + x * 28, y * 40, 28, 40);
    }
  }
  g.fillStyle = accent;
  g.fillRect(112, 0, 8, 160);
  g.fillRect(1024 - 120, 0, 8, 160);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#ffffff';
  g.font = '900 78px "Racing Sans One", "Arial Black", sans-serif';
  g.fillText(title, 512, 68);
  g.fillStyle = accent;
  g.font = '700 30px Cairo, Arial, sans-serif';
  g.fillText(sub, 512, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export class Track {
  constructor(scene, maxAnisotropy = 8) {
    this.scene = scene;
    this.N = 760;
    this.curve = new THREE.CatmullRomCurve3(
      ROUTE_POINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)),
      true,
      'centripetal',
      0.5
    );
    this.length = this.curve.getLength();
    this.ds = this.length / this.N;
    this.samples = [];
    this.buildSamples();
    this.buildRoad(maxAnisotropy);
    this.buildStartArea();
    this.buildGates();
  }

  buildSamples() {
    const pts = this.curve.getSpacedPoints(this.N);
    pts.pop();
    const raw = pts.map((p) => ({ x: p.x, z: p.z }));
    for (let i = 0; i < this.N; i++) {
      const prev = raw[(i - 1 + this.N) % this.N];
      const next = raw[(i + 1) % this.N];
      let tx = next.x - prev.x;
      let tz = next.z - prev.z;
      const l = Math.hypot(tx, tz) || 1;
      tx /= l;
      tz /= l;
      const x = raw[i].x;
      const z = raw[i].z;
      const y = terrainHeight(x, z) + ROAD_Y;
      this.samples.push({
        x,
        y,
        z,
        tx,
        tz,
        nx: -tz,
        nz: tx,
        dist: i * this.ds,
        heading: Math.atan2(tx, tz),
        curvature: 0,
      });
    }
    // Signed curvature: positive = right-hand bend.
    for (let i = 0; i < this.N; i++) {
      const a = this.samples[(i - 2 + this.N) % this.N];
      const b = this.samples[(i + 2) % this.N];
      const d = angleDelta(a.heading, b.heading);
      this.samples[i].curvature = -d / (4 * this.ds);
    }
    // Light smoothing for AI comfort.
    const curv = this.samples.map((s) => s.curvature);
    for (let i = 0; i < this.N; i++) {
      let sum = 0;
      for (let k = -2; k <= 2; k++) sum += curv[(i + k + this.N) % this.N];
      this.samples[i].curvature = sum / 5;
    }
  }

  sampleAt(dist) {
    let d = dist % this.length;
    if (d < 0) d += this.length;
    const f = d / this.ds;
    const i = Math.floor(f) % this.N;
    const j = (i + 1) % this.N;
    const t = f - Math.floor(f);
    const a = this.samples[i];
    const b = this.samples[j];
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
      tx: a.tx + (b.tx - a.tx) * t,
      tz: a.tz + (b.tz - a.tz) * t,
      nx: a.nx + (b.nx - a.nx) * t,
      nz: a.nz + (b.nz - a.nz) * t,
      heading: a.heading + angleDelta(a.heading, b.heading) * t,
      curvature: a.curvature + (b.curvature - a.curvature) * t,
      index: i,
      dist: d,
    };
  }

  // Nearest point on the circuit. Returns lateral offset (+ = right side).
  nearest(x, z) {
    let best = 0;
    let bestD = Infinity;
    const s = this.samples;
    for (let i = 0; i < this.N; i++) {
      const dx = x - s[i].x;
      const dz = z - s[i].z;
      const d = dx * dx + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    const sm = s[best];
    const dx = x - sm.x;
    const dz = z - sm.z;
    const along = dx * sm.tx + dz * sm.tz;
    const lateral = dx * sm.nx + dz * sm.nz;
    const dist = Math.sqrt(bestD);
    return {
      index: best,
      dist,
      lateral,
      along,
      s: (best * this.ds + along + this.length) % this.length,
      onRoad: Math.abs(lateral) <= ROAD_HALF + 0.35,
      onShoulder: Math.abs(lateral) <= SHOULDER_HALF,
      sample: sm,
    };
  }

  // Distance from a world point to the centre line (used for decoration placement).
  distanceToRoad(x, z) {
    let bestD = Infinity;
    const s = this.samples;
    for (let i = 0; i < this.N; i += 2) {
      const dx = x - s[i].x;
      const dz = z - s[i].z;
      const d = dx * dx + dz * dz;
      if (d < bestD) bestD = d;
    }
    return Math.sqrt(bestD);
  }

  ribbonGeometry(centerOffset, halfWidth, yOffset, uvScale = 9, colorFn = null) {
    const N = this.N;
    const pos = new Float32Array((N + 1) * 2 * 3);
    const uv = new Float32Array((N + 1) * 2 * 2);
    const col = colorFn ? new Float32Array((N + 1) * 2 * 3) : null;
    const idx = [];
    for (let k = 0; k <= N; k++) {
      const i = k % N;
      const s = this.samples[i];
      const c = centerOffset;
      const lx = s.x + s.nx * (c - halfWidth);
      const lz = s.z + s.nz * (c - halfWidth);
      const rx = s.x + s.nx * (c + halfWidth);
      const rz = s.z + s.nz * (c + halfWidth);
      const y = s.y + yOffset;
      const o = k * 6;
      pos[o] = lx;
      pos[o + 1] = y;
      pos[o + 2] = lz;
      pos[o + 3] = rx;
      pos[o + 4] = y;
      pos[o + 5] = rz;
      const uo = k * 4;
      uv[uo] = 0;
      uv[uo + 1] = s.dist / uvScale;
      uv[uo + 2] = 1;
      uv[uo + 3] = s.dist / uvScale;
      if (col) {
        const cc = colorFn(i, s);
        col[o] = cc.r;
        col[o + 1] = cc.g;
        col[o + 2] = cc.b;
        col[o + 3] = cc.r;
        col[o + 4] = cc.g;
        col[o + 5] = cc.b;
      }
      if (k < N) {
        const a = k * 2;
        const b = a + 1;
        const c2 = a + 2;
        const d = a + 3;
        idx.push(a, c2, b, b, c2, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  buildRoad(maxAniso) {
    const scene = this.scene;
    const asphalt = makeAsphaltTexture();
    asphalt.anisotropy = maxAniso;

    // Dirt shoulders.
    const dirt = makeDirtTexture();
    dirt.anisotropy = maxAniso;
    const shoulder = new THREE.Mesh(
      this.ribbonGeometry(0, SHOULDER_HALF, -0.045, 7),
      new THREE.MeshStandardMaterial({ map: dirt, roughness: 1, metalness: 0 })
    );
    shoulder.receiveShadow = true;
    scene.add(shoulder);

    // Asphalt.
    const road = new THREE.Mesh(
      this.ribbonGeometry(0, ROAD_HALF, 0, 9),
      new THREE.MeshStandardMaterial({
        map: asphalt,
        roughness: 0.86,
        metalness: 0.08,
        color: 0xffffff,
      })
    );
    road.receiveShadow = true;
    scene.add(road);

    // White edge lines.
    const lineMat = new THREE.MeshStandardMaterial({
      color: 0xf2f2ee,
      roughness: 0.7,
      emissive: 0x222222,
      emissiveIntensity: 0.25,
    });
    for (const side of [-1, 1]) {
      const line = new THREE.Mesh(
        this.ribbonGeometry(side * (ROAD_HALF - 0.55), 0.13, 0.016, 4),
        lineMat
      );
      scene.add(line);
    }

    // Dashed yellow centre line.
    const dashMat = new THREE.MeshStandardMaterial({
      color: 0xffc93c,
      roughness: 0.65,
      emissive: 0x6b4a00,
      emissiveIntensity: 0.35,
    });
    const dashPos = [];
    const dashIdx = [];
    let v = 0;
    const half = 0.12;
    for (let i = 0; i < this.N; i++) {
      if (i % 7 >= 4) continue;
      const a = this.samples[i];
      const b = this.samples[(i + 1) % this.N];
      const y = 0.018;
      const pts = [
        [a.x - a.nx * half, a.y + y, a.z - a.nz * half],
        [a.x + a.nx * half, a.y + y, a.z + a.nz * half],
        [b.x - b.nx * half, b.y + y, b.z - b.nz * half],
        [b.x + b.nx * half, b.y + y, b.z + b.nz * half],
      ];
      for (const p of pts) dashPos.push(...p);
      dashIdx.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
      v += 4;
    }
    const dashGeo = new THREE.BufferGeometry();
    dashGeo.setAttribute('position', new THREE.Float32BufferAttribute(dashPos, 3));
    dashGeo.setIndex(dashIdx);
    dashGeo.computeVertexNormals();
    scene.add(new THREE.Mesh(dashGeo, dashMat));

    // Red/white rumble curbs on the corners.
    const red = new THREE.Color('#e63946');
    const white = new THREE.Color('#f7f3ea');
    for (const side of [-1, 1]) {
      const curb = new THREE.Mesh(
        this.ribbonGeometry(
          side * (ROAD_HALF + 0.42),
          0.42,
          0.035,
          4,
          (i, s) => {
            const active = Math.abs(s.curvature) > 0.0065;
            if (!active) return new THREE.Color('#8a6a4a');
            return Math.floor(i / 2) % 2 === 0 ? red : white;
          }
        ),
        new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })
      );
      scene.add(curb);
    }

    // Start / finish checker strip.
    const s0 = this.samples[0];
    const checkerTex = makeCheckerTexture();
    const cw = ROAD_HALF - 0.35;
    const cl = 1.35;
    const checkerGeo = new THREE.BufferGeometry();
    const cp = [
      s0.x - s0.nx * cw - s0.tx * cl,
      s0.y + 0.026,
      s0.z - s0.nz * cw - s0.tz * cl,
      s0.x + s0.nx * cw - s0.tx * cl,
      s0.y + 0.026,
      s0.z + s0.nz * cw - s0.tz * cl,
      s0.x - s0.nx * cw + s0.tx * cl,
      s0.y + 0.026,
      s0.z - s0.nz * cw + s0.tz * cl,
      s0.x + s0.nx * cw + s0.tx * cl,
      s0.y + 0.026,
      s0.z + s0.nz * cw + s0.tz * cl,
    ];
    checkerGeo.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    checkerGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
    checkerGeo.setIndex([0, 2, 1, 1, 2, 3]);
    checkerGeo.computeVertexNormals();
    scene.add(
      new THREE.Mesh(
        checkerGeo,
        new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.75, metalness: 0.05 })
      )
    );
  }

  makeGate(sample, accent, title, sub, height = 7.2, span = 9.6) {
    const g = new THREE.Group();
    g.position.set(sample.x, sample.y, sample.z);
    g.rotation.y = sample.heading;
    const metal = new THREE.MeshStandardMaterial({ color: 0x1b1d26, metalness: 0.75, roughness: 0.35 });
    const glow = new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 2.2,
      roughness: 0.4,
    });
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.55, height, 0.55), metal);
      pillar.position.set(side * span, height / 2, 0);
      pillar.castShadow = true;
      g.add(pillar);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.12, height - 1.2, 0.6), glow);
      strip.position.set(side * (span - 0.32), height / 2, 0);
      g.add(strip);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 1.3), metal);
      foot.position.set(side * span, 0.25, 0);
      g.add(foot);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 1.1, 1.25, 0.8), metal);
    beam.position.set(0, height + 0.35, 0);
    beam.castShadow = true;
    g.add(beam);
    const tex = makeBannerTexture(title, sub, accent);
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(span * 2 - 1.2, 1.9), mat);
    front.position.set(0, height - 0.55, -0.43);
    front.rotation.y = Math.PI;
    g.add(front);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(span * 2 - 1.2, 1.9), mat);
    back.position.set(0, height - 0.55, 0.43);
    g.add(back);
    // Warm bulbs along the beam.
    const bulbGeo = new THREE.SphereGeometry(0.11, 6, 6);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff1c9, toneMapped: false });
    for (let i = -6; i <= 6; i++) {
      const b = new THREE.Mesh(bulbGeo, bulbMat);
      b.position.set((i / 6) * (span - 0.8), height + 1.08, 0.42);
      g.add(b);
    }
    return g;
  }

  buildStartArea() {
    const s0 = this.samples[0];
    const gantry = this.makeGate(s0, '#ff7a1a', 'HORIZON RUSH', 'أفق السرعة • مهرجان الطرق المفتوحة', 8.2, 9.8);
    this.scene.add(gantry);
    this.gantry = gantry;
  }

  buildGates() {
    const defs = [
      [0.25, '#00d4ff', 'CHECKPOINT', 'نقطة تفتيش'],
      [0.5, '#ff3b8d', 'HORIZON', 'منتصف الحلبة'],
      [0.75, '#b6ff3b', 'CHECKPOINT', 'نقطة تفتيش'],
    ];
    this.gates = [];
    for (const [frac, accent, title, sub] of defs) {
      const gate = this.makeGate(this.sampleAt(this.length * frac), accent, title, sub, 6.6, 9.5);
      this.scene.add(gate);
      this.gates.push(gate);
    }
  }
}
