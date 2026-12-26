// Hand-built low-poly supercar. One builder is shared by the player, garage and AI
// rivals so every car in the race has working wheels, brake lights and nitro flames.
import { canvasTexture, makeCanvas, TAU } from './utils.js';
import { mergeColored } from './vegetation.js';

export const CAR_CONFIGS = [
  {
    id: 'sol', name: 'SOL XR', nameAr: 'سول XR', tag: 'متوازنة', tagEn: 'ALL-ROUNDER',
    color: 0xff5a1f, stripe: 0xfff3e2, accent: 0x14131a, rim: 0xe9eef5, caliper: 0xffd23f,
    topSpeed: 62, accel: 20.5, brake: 34, grip: 9.0, turn: 1.1, offroad: 0.56,
    nitroSpeed: 11, nitroAccel: 10, rating: 'A 820',
    stats: { speed: 0.82, accel: 0.82, handling: 0.82, offroad: 0.62 },
    blurb: 'توازن مثالي بين الاندفاع والتحكم — الخيار الأمثل لاستكشاف المكسيك.'
  },
  {
    id: 'venom', name: 'VENOM GT', nameAr: 'فينوم GT', tag: 'وحش السرعة', tagEn: 'TOP SPEED',
    color: 0xe6005a, stripe: 0xffe14d, accent: 0x101016, rim: 0x20222b, caliper: 0xffe14d,
    topSpeed: 65.5, accel: 19.2, brake: 33, grip: 8.2, turn: 1.02, offroad: 0.5,
    nitroSpeed: 12.5, nitroAccel: 11, rating: 'S1 901',
    stats: { speed: 0.96, accel: 0.8, handling: 0.72, offroad: 0.45 },
    blurb: 'سرعة قصوى مرعبة ونهاية خلفية زاحفة — لمن يعرف كيف يروّض الوحش.'
  },
  {
    id: 'luna', name: 'LUNA RX', nameAr: 'لونا RX', tag: 'ملك المنعطفات', tagEn: 'GRIP MONSTER',
    color: 0x16c7e6, stripe: 0xffffff, accent: 0x111a24, rim: 0xf2f6fb, caliper: 0xff3b6b,
    topSpeed: 59.5, accel: 23, brake: 37, grip: 9.8, turn: 1.2, offroad: 0.68,
    nitroSpeed: 10, nitroAccel: 10.5, rating: 'A 845',
    stats: { speed: 0.76, accel: 0.92, handling: 0.95, offroad: 0.8 },
    blurb: 'التصاق مذهل بالأرض وتسارع كهربائي، وحتى الطرق الترابية لا تخيفها.'
  }
];

export const AI_DRIVERS = [
  { name: 'Blaze', nameAr: 'بليز', color: 0x2a8cff, stripe: 0xffffff, accent: 0x0c1830, rim: 0xe9eef6 },
  { name: 'Torro', nameAr: 'تورو', color: 0x9bd11f, stripe: 0x1b2210, accent: 0x101410, rim: 0x1b1d22 },
  { name: 'Nyx', nameAr: 'نيكس', color: 0x8c4dff, stripe: 0xf6e9ff, accent: 0x160e26, rim: 0xe9eef6 },
  { name: 'Rayo', nameAr: 'رايو', color: 0xffc81f, stripe: 0x17120a, accent: 0x18140d, rim: 0x1d1e23 },
  { name: 'Coral', nameAr: 'كورال', color: 0xff3158, stripe: 0xfff5ec, accent: 0x1b1014, rim: 0xe9eef6 }
];

// ---------------------------------------------------------------------------
// Cached geometry
// ---------------------------------------------------------------------------
let G = null;

function ringHull(THREE) {
  return [
    [-2.25, 0.42, 0.78, 0.74, 0.10],
    [-2.05, 0.34, 0.90, 0.84, 0.12],
    [-1.55, 0.30, 0.96, 0.885, 0.12],
    [-0.90, 0.29, 0.92, 0.86, 0.12],
    [-0.30, 0.29, 0.86, 0.835, 0.11],
    [0.45, 0.29, 0.79, 0.825, 0.11],
    [1.05, 0.30, 0.72, 0.83, 0.11],
    [1.65, 0.33, 0.62, 0.79, 0.10],
    [2.08, 0.37, 0.54, 0.68, 0.09],
    [2.32, 0.41, 0.475, 0.50, 0.06]
  ];
}

function buildHull(THREE) {
  const st = ringHull(THREE);
  const pos = [], idx = [];
  const ringCount = 6;
  function ringPoints(s) {
    const [z, yb, yt, w, drop] = s;
    const ysh = yt - drop;
    return [
      [-w * 0.64, yt, z], [w * 0.64, yt, z], [w, ysh, z],
      [w * 0.94, yb, z], [-w * 0.94, yb, z], [-w, ysh, z]
    ];
  }
  const rings = st.map(ringPoints);
  for (const ring of rings) for (const p of ring) pos.push(p[0], p[1], p[2]);
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < ringCount; k++) {
      const k2 = (k + 1) % ringCount;
      const a = i * ringCount + k, b = i * ringCount + k2;
      const c = (i + 1) * ringCount + k2, d = (i + 1) * ringCount + k;
      idx.push(a, d, c, a, c, b);
    }
  }
  // End caps (duplicated vertices keep them flat).
  function addCap(ring, z, front) {
    const base = pos.length / 3;
    let cx = 0, cy = 0;
    for (const p of ring) { cx += p[0]; cy += p[1]; }
    cx /= ringCount; cy /= ringCount;
    pos.push(cx, cy, z);
    for (const p of ring) pos.push(p[0], p[1], z);
    for (let k = 0; k < ringCount; k++) {
      const k2 = (k + 1) % ringCount;
      if (front) idx.push(base, base + 1 + k2, base + 1 + k);
      else idx.push(base, base + 1 + k, base + 1 + k2);
    }
  }
  addCap(rings[0], st[0][0] - 0.005, false);
  addCap(rings[rings.length - 1], st[st.length - 1][0] + 0.005, true);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildCanopy(THREE) {
  const st = [
    [-1.32, 0.95, 0.975, 0.67, 0.585],
    [-0.72, 0.93, 1.35, 0.65, 0.56],
    [0.12, 0.87, 1.365, 0.635, 0.54],
    [0.86, 0.815, 0.835, 0.665, 0.57]
  ];
  const pos = [], idx = [];
  const ringCount = 4;
  const rings = st.map(([z, yb, yt, wb, wt]) => [
    [-wb, yb, z], [-wt, yt, z], [wt, yt, z], [wb, yb, z]
  ]);
  for (const ring of rings) for (const p of ring) pos.push(...p);
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < ringCount; k++) {
      const k2 = (k + 1) % ringCount;
      const a = i * ringCount + k, b = i * ringCount + k2;
      const c = (i + 1) * ringCount + k2, d = (i + 1) * ringCount + k;
      idx.push(a, d, c, a, c, b);
    }
  }
  function cap(ring, z, front) {
    const b = pos.length / 3;
    pos.push(0, (ring[0][1] + ring[1][1]) / 2, z);
    for (const p of ring) pos.push(p[0], p[1], z);
    for (let k = 0; k < ringCount; k++) {
      const k2 = (k + 1) % ringCount;
      if (front) idx.push(b, b + 1 + k2, b + 1 + k);
      else idx.push(b, b + 1 + k, b + 1 + k2);
    }
  }
  cap(rings[0], -1.325, false);
  cap(rings[rings.length - 1], 0.865, true);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildHoodStripes(THREE) {
  // Top surface height of the hull along the hood / rear deck.
  const hood = [[0.9, 0.745], [1.05, 0.72], [1.65, 0.62], [2.08, 0.54], [2.28, 0.487]];
  const deck = [[-2.22, 0.787], [-2.05, 0.905], [-1.55, 0.963], [-1.35, 0.958]];
  const parts = [];
  for (const [profile, xoff, w] of [[hood, 0.155, 0.125], [deck, 0.14, 0.11]]) {
    for (const sgn of [-1, 1]) {
      const pos = [], idx = [];
      let n = 0;
      for (const [z, y] of profile) {
        const cx = sgn * xoff;
        pos.push(cx - w, y + 0.012, z, cx + w, y + 0.012, z);
      }
      for (let i = 0; i < profile.length - 1; i++) {
        const a = i * 2, b = i * 2 + 1, c = (i + 1) * 2 + 1, d = (i + 1) * 2;
        // profile runs front-ward for the hood, rear-ward for the deck; make both face up
        if (profile === hood) idx.push(a, b, c, a, c, d);
        else idx.push(a, c, b, a, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      parts.push(g);
    }
  }
  // Merge the 4 strips.
  const positions = [];
  for (const g of parts) {
    const ng = g.toNonIndexed();
    const p = ng.attributes.position;
    for (let i = 0; i < p.count; i++) positions.push(p.getX(i), p.getY(i), p.getZ(i));
    g.dispose(); ng.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  out.computeVertexNormals();
  return out;
}

function buildRimSpokes(THREE, side, halfW) {
  const parts = [];
  const spokeGeo = new THREE.BoxGeometry(0.036, 0.54, 0.078);
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Matrix4().makeTranslation(side * (halfW + 0.022), 0, 0)
      .multiply(new THREE.Matrix4().makeRotationX((i / 5) * TAU));
    parts.push({ geo: spokeGeo, color: 0x121319, matrix: m });
  }
  return mergeColored(THREE, parts);
}

function buildBlobTexture(THREE) {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 128, 4, 64, 128, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.78)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.5)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.translate(64, 128);
  ctx.scale(1, 2);
  ctx.translate(-64, -128);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(64, 128, 64, 0, TAU); ctx.fill();
  ctx.restore();
  return canvasTexture(128, 256, () => {}, { THREE });
}

function initCache(THREE) {
  if (G) return G;
  const blobCanvas = makeCanvas(128, 256);
  {
    const ctx = blobCanvas.getContext('2d');
    const g = ctx.createRadialGradient(64, 128, 4, 64, 128, 64);
    g.addColorStop(0, 'rgba(0,0,0,0.82)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.translate(64, 128); ctx.scale(1, 2); ctx.translate(-64, -128);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(64, 128, 64, 0, TAU); ctx.fill(); ctx.restore();
  }
  const blobTex = new THREE.CanvasTexture(blobCanvas);

  const plateTex = canvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#f5f0e4'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1a1620'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#1a1620'; ctx.font = 'italic 900 40px "Barlow Condensed", Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HZN · 5', w / 2, h / 2 + 2);
  }, { THREE });

  const tireGeo = new THREE.CylinderGeometry(0.45, 0.45, 1, 22, 1);
  tireGeo.rotateZ(Math.PI / 2);
  const tireFront = tireGeo.clone(); tireFront.scale(1, 1, 0.34);
  // Cylinder was rotated: X axis is thickness. Scale along X for width.
  const tf = tireGeo.clone(); tf.scale(0.34, 1, 1);
  const tr = tireGeo.clone(); tr.scale(0.39, 1, 1);
  const rimBase = new THREE.CylinderGeometry(0.31, 0.31, 1, 18, 1);
  rimBase.rotateZ(Math.PI / 2);
  const rf = rimBase.clone(); rf.scale(0.365, 1, 1);
  const rr = rimBase.clone(); rr.scale(0.415, 1, 1);

  const fenderGeo = new THREE.SphereGeometry(0.6, 16, 10);
  const stripeGeo = buildHoodStripes(THREE);
  const flushCap = new THREE.CylinderGeometry(0.09, 0.09, 0.04, 10);
  flushCap.rotateZ(Math.PI / 2);

  G = {
    hull: buildHull(THREE),
    canopy: buildCanopy(THREE),
    stripes: stripeGeo,
    fender: fenderGeo,
    tireFront: tf, tireRear: tr,
    rimFront: rf, rimRear: rr,
    spokesR: buildRimSpokes(THREE, 1, 0.17),
    spokesL: buildRimSpokes(THREE, -1, 0.17),
    spokesRR: buildRimSpokes(THREE, 1, 0.195),
    spokesLR: buildRimSpokes(THREE, -1, 0.195),
    rimBolts: new THREE.TorusGeometry(0.19, 0.02, 5, 18),
    blobTex, plateTex,
    numTex: {}
  };
  G.rimBolts.rotateY(Math.PI / 2);
  return G;
}

function numberTexture(THREE, n) {
  if (G.numTex[n]) return G.numTex[n];
  const tex = canvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff7ea';
    ctx.beginPath(); ctx.arc(64, 64, 58, 0, TAU); ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = '#1a1520'; ctx.stroke();
    ctx.fillStyle = '#1a1520'; ctx.font = 'italic 900 86px "Barlow Condensed", Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 64, 68);
  }, { THREE });
  G.numTex[n] = tex;
  return tex;
}

function tube(THREE, a, b, radius, material, radial = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial), material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

export function createCarMesh(THREE, cfg, opts = {}) {
  const cache = initCache(THREE);
  const detailed = opts.detailed !== false;
  const group = new THREE.Group();
  group.name = 'car-' + (cfg.id || 'ai');
  const visual = new THREE.Group();
  group.add(visual);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: cfg.color, metalness: 0.58, roughness: 0.26, envMapIntensity: 1.35
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: cfg.stripe, metalness: 0.35, roughness: 0.35, envMapIntensity: 1.0, side: THREE.DoubleSide
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: cfg.accent || 0x121218, metalness: 0.45, roughness: 0.45, envMapIntensity: 0.8
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x121218, metalness: 0.55, roughness: 0.38, envMapIntensity: 0.8
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x07121d, metalness: 0.92, roughness: 0.08, envMapIntensity: 1.7, transparent: true, opacity: 0.94
  });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdfe5ee, metalness: 1.0, roughness: 0.16, envMapIntensity: 1.5 });
  const rimMat = new THREE.MeshStandardMaterial({ color: cfg.rim || 0xe9eef5, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.3 });
  const spokeMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.7, roughness: 0.35, envMapIntensity: 0.9 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0c0d11, roughness: 0.88, metalness: 0.08 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc, toneMapped: false });
  const brakeMat = new THREE.MeshStandardMaterial({
    color: 0x4a0610, emissive: 0xff1630, emissiveIntensity: 2.3, roughness: 0.35, metalness: 0.1
  });

  function add(mesh, cast = true) {
    mesh.castShadow = cast;
    mesh.receiveShadow = false;
    visual.add(mesh);
    return mesh;
  }

  // Main body shell + glass canopy.
  add(new THREE.Mesh(cache.hull, bodyMat));
  add(new THREE.Mesh(cache.canopy, glassMat));

  // Roof panel + pillars.
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.06, 1.04), bodyMat);
  roof.position.set(0, 1.36, -0.3);
  add(roof);
  for (const sx of [-1, 1]) {
    add(tube(THREE, new THREE.Vector3(sx * 0.64, 0.89, 0.83), new THREE.Vector3(sx * 0.555, 1.345, 0.17), 0.036, bodyMat));
    add(tube(THREE, new THREE.Vector3(sx * 0.65, 0.95, -1.05), new THREE.Vector3(sx * 0.555, 1.345, -0.66), 0.045, bodyMat));
    add(tube(THREE, new THREE.Vector3(sx * 0.59, 0.98, -0.42), new THREE.Vector3(sx * 0.585, 1.35, -0.42), 0.035, bodyMat));
  }
  // Side mirrors.
  for (const sx of [-1, 1]) {
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.11), bodyMat);
    mir.position.set(sx * 0.96, 0.985, 0.43);
    add(mir);
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.035, 0.05), carbonMat);
    stalk.position.set(sx * 0.87, 0.955, 0.43);
    add(stalk);
  }

  // Widebody fender flares.
  const fenders = [
    [0.86, 0.76, -1.5, 0.44, 0.44, 0.95], [-0.86, 0.76, -1.5, 0.44, 0.44, 0.95],
    [0.83, 0.71, 1.46, 0.39, 0.38, 0.86], [-0.83, 0.71, 1.46, 0.39, 0.38, 0.86]
  ];
  for (const [x, y, z, sx, sy, sz] of fenders) {
    const f = new THREE.Mesh(cache.fender, bodyMat);
    f.position.set(x, y, z);
    f.scale.set(sx, sy, sz);
    add(f);
  }

  // Stripes and roof stripe.
  if (detailed || opts.stripes) {
    add(new THREE.Mesh(cache.stripes, stripeMat), false);
    const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.014, 0.94), stripeMat);
    roofStripe.position.set(0, 1.396, -0.3);
    add(roofStripe, false);
  }

  // Aero parts: splitter, skirts, diffuser, rear wing.
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.055, 0.42), carbonMat);
  splitter.position.set(0, 0.285, 2.19);
  add(splitter);
  for (const sx of [-1, 1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 1.78), carbonMat);
    skirt.position.set(sx * 0.93, 0.295, -0.02);
    add(skirt);
    const canard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.22), carbonMat);
    canard.position.set(sx * 0.78, 0.46, 2.06);
    canard.rotation.z = sx * 0.18;
    add(canard);
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.62), carbonMat);
    intake.position.set(sx * 0.9, 0.59, -0.52);
    add(intake);
  }
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.16, 0.36), carbonMat);
  diffuser.position.set(0, 0.34, -2.19);
  add(diffuser);
  for (let i = -1; i <= 1; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.19, 0.42), carbonMat);
    fin.position.set(i * 0.42, 0.3, -2.23);
    add(fin, false);
  }

  // Rear wing.
  const wingY = 1.17, wingZ = -2.07;
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.065, 0.42), carbonMat);
  wing.position.set(0, wingY, wingZ);
  wing.rotation.x = 0.11;
  add(wing);
  for (const sx of [-1, 1]) {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.25, 0.48), bodyMat);
    plate.position.set(sx * 0.89, wingY + 0.02, wingZ);
    add(plate);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.28, 0.17), carbonMat);
    strut.position.set(sx * 0.56, 1.015, wingZ + 0.06);
    add(strut);
  }

  // Headlights + DRLs.
  for (const sx of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.055, 0.27), lampMat);
    hl.position.set(sx * 0.46, 0.556, 2.135);
    hl.rotation.x = -0.32;
    hl.rotation.z = sx * -0.2;
    add(hl, false);
    const drl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.3), lampMat);
    drl.position.set(sx * 0.645, 0.54, 2.06);
    drl.rotation.x = -0.25;
    drl.rotation.y = sx * 0.28;
    add(drl, false);
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.08), carbonMat);
    scoop.position.set(sx * 0.49, 0.405, 2.3);
    add(scoop, false);
  }
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.105, 0.07), carbonMat);
  grille.position.set(0, 0.395, 2.315);
  add(grille, false);

  // Full-width tail light bar + vertical end blades.
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.055, 0.04), brakeMat);
  tailBar.position.set(0, 0.742, -2.265);
  add(tailBar, false);
  for (const sx of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.17, 0.045), brakeMat);
    tail.position.set(sx * 0.64, 0.7, -2.262);
    add(tail, false);
  }

  // License plate.
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.105), new THREE.MeshBasicMaterial({ map: cache.plateTex, toneMapped: false }));
  plate.position.set(0, 0.555, -2.275);
  plate.rotation.y = Math.PI;
  add(plate, false);

  // Exhaust tips + nitro flames.
  const flames = [];
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0x55e8ff, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff1c2, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false
  });
  for (const sx of [-1, 1]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.26, 10, 1, true), chromeMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(sx * 0.3, 0.405, -2.28);
    add(pipe, false);
    const fg = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.135, 1.05, 8), flameMat);
    cone.rotation.x = -Math.PI / 2;
    fg.add(cone);
    const core = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.62, 7), flameCoreMat);
    core.rotation.x = -Math.PI / 2;
    core.position.z = 0.12;
    fg.add(core);
    fg.position.set(sx * 0.3, 0.405, -2.95);
    fg.visible = false;
    visual.add(fg);
    flames.push(fg);
  }

  // Door roundels.
  if (detailed && opts.number !== undefined) {
    const nMat = new THREE.MeshBasicMaterial({ map: numberTexture(THREE, opts.number), transparent: true, toneMapped: false, alphaTest: 0.2 });
    for (const sx of [-1, 1]) {
      const d = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.48), nMat);
      d.position.set(sx * 0.868, 0.77, -0.55);
      d.rotation.y = sx * Math.PI / 2;
      add(d, false);
    }
  }

  // Blob contact shadow.
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 5.7),
    new THREE.MeshBasicMaterial({ map: cache.blobTex, transparent: true, opacity: 0.72, depthWrite: false, toneMapped: false })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.03;
  blob.renderOrder = 2;
  group.add(blob);

  // Wheels: front pivots steer, spinners roll.
  const wheels = { spinners: [], frontPivots: [] };
  const wheelZ = [1.46, -1.5];
  const wheelX = 0.94;
  for (let wi = 0; wi < 2; wi++) {
    const front = wi === 0;
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * wheelX, 0.45, wheelZ[wi]);
      visual.add(pivot);
      const spinner = new THREE.Group();
      pivot.add(spinner);
      const tire = new THREE.Mesh(front ? cache.tireFront : cache.tireRear, tireMat);
      tire.castShadow = true;
      spinner.add(tire);
      const rim = new THREE.Mesh(front ? cache.rimFront : cache.rimRear, rimMat);
      spinner.add(rim);
      const spokeGeo = sx > 0 ? (front ? cache.spokesR : cache.spokesRR) : (front ? cache.spokesL : cache.spokesLR);
      const spokes = new THREE.Mesh(spokeGeo, spokeMat);
      spinner.add(spokes);
      // Brake glow disc tucked just behind the spokes.
      const glow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.025, 16).rotateZ(Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0xffc15a, toneMapped: false, transparent: true, opacity: 0.0 })
      );
      glow.position.x = sx * (front ? 0.172 : 0.196);
      spinner.add(glow);
      spinner.userData.glow = glow;
      spinner.userData.tire = tire;
      wheels.spinners.push(spinner);
      if (front) wheels.frontPivots.push(pivot);
    }
  }

  return {
    group, visual, wheels, bodyMat, stripeMat, accentMat, brakeMat, lampMat, flames, blob,
    wheelRadius: 0.45, glowMats: wheels.spinners.map(s => s.userData.glow.material)
  };
}

// Small helper for the garage / UI: returns a clean colour hex string.
export function cssColor(hex) {
  return '#' + hex.toString(16).padStart(6, '0');
}
