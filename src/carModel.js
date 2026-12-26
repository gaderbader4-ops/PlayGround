import * as THREE from 'three';
import { CAR_CATALOG } from './config.js';

let glowTexture = null;
let shadowTexture = null;

export function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.75)');
  grad.addColorStop(0.6, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  glowTexture.colorSpace = THREE.SRGBColorSpace;
  return glowTexture;
}

export function getShadowTexture() {
  if (shadowTexture) return shadowTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, 'rgba(0,0,0,0.85)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.55)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  shadowTexture = new THREE.CanvasTexture(c);
  return shadowTexture;
}

function loftGeometry(stations) {
  const pts = 8;
  const pos = [];
  const idx = [];
  for (const st of stations) {
    const { w, yb, ys, yt } = st;
    const mid = yb + (ys - yb) * 0.38;
    const ring = [
      [-w * 0.78, yb],
      [-w, mid],
      [-w, ys],
      [-w * 0.7, yt],
      [w * 0.7, yt],
      [w, ys],
      [w, mid],
      [w * 0.78, yb],
    ];
    for (const [x, y] of ring) pos.push(x, y, st.z);
  }
  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < pts; j++) {
      const a = i * pts + j;
      const b = (i + 1) * pts + j;
      const c = (i + 1) * pts + ((j + 1) % pts);
      const d = i * pts + ((j + 1) % pts);
      idx.push(a, b, c, a, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function hexLuminance(hex) {
  const c = new THREE.Color(hex);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

function makeWheel(radius, width, rimColor = 0xd7dbe2) {
  const wheel = new THREE.Group();
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x121317, roughness: 0.92, metalness: 0.05 });
  const rimMat = new THREE.MeshStandardMaterial({ color: rimColor, roughness: 0.24, metalness: 0.92 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.5, metalness: 0.6 });

  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 22), tireMat);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  wheel.add(tire);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, width + 0.025, 18),
    rimMat
  );
  rim.rotation.z = Math.PI / 2;
  wheel.add(rim);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.2, radius * 0.2, width + 0.07, 10),
    darkMat
  );
  hub.rotation.z = Math.PI / 2;
  wheel.add(hub);

  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.05, radius * 1.16, radius * 0.16),
      darkMat
    );
    spoke.rotation.x = (i / 5) * Math.PI * 2;
    wheel.add(spoke);
  }
  return wheel;
}

export function buildCar(options = {}) {
  const spec = CAR_CATALOG.find((c) => c.id === options.carId) || CAR_CATALOG[0];
  const paintHex = options.color || spec.colors[0];
  const neonHex = options.neon || spec.neon;
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = spec.ride;
  root.add(body);

  const paint = new THREE.MeshPhysicalMaterial({
    color: paintHex,
    metalness: 0.72,
    roughness: 0.26,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.15,
  });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x15161b, roughness: 0.42, metalness: 0.55 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x0b1420,
    metalness: 0.85,
    roughness: 0.08,
    clearcoat: 1.0,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.94,
  });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xcfd4dc, metalness: 0.95, roughness: 0.2 });
  const accentHex = hexLuminance(paintHex) > 0.62 ? '#16171d' : '#f5f5f5';
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.35, metalness: 0.35 });

  // Main body shell.
  const bodyStations = [
    { z: -2.28, w: 0.8, yb: 0.34, ys: 0.7, yt: 0.78 },
    { z: -2.05, w: 0.95, yb: 0.27, ys: 0.78, yt: 0.86 },
    { z: -1.35, w: 1.0, yb: 0.24, ys: 0.8, yt: 0.88 },
    { z: -0.45, w: 0.99, yb: 0.24, ys: 0.78, yt: 0.84 },
    { z: 0.35, w: 0.97, yb: 0.24, ys: 0.74, yt: 0.78 },
    { z: 1.15, w: 0.95, yb: 0.24, ys: 0.68, yt: 0.72 },
    { z: 1.85, w: 0.88, yb: 0.26, ys: 0.58, yt: 0.62 },
    { z: 2.24, w: 0.72, yb: 0.31, ys: 0.47, yt: 0.51 },
  ];
  const shell = new THREE.Mesh(loftGeometry(bodyStations), paint);
  shell.castShadow = true;
  body.add(shell);

  // Greenhouse / glass canopy.
  const cabinStations = [
    { z: -1.15, w: 0.58, yb: 0.8, ys: 0.9, yt: 0.94 },
    { z: -0.72, w: 0.72, yb: 0.8, ys: 1.04, yt: 1.24 },
    { z: -0.1, w: 0.75, yb: 0.79, ys: 1.06, yt: 1.28 },
    { z: 0.42, w: 0.72, yb: 0.77, ys: 1.0, yt: 1.2 },
    { z: 0.98, w: 0.6, yb: 0.74, ys: 0.82, yt: 0.84 },
  ];
  const cabin = new THREE.Mesh(loftGeometry(cabinStations), glass);
  cabin.castShadow = true;
  body.add(cabin);

  // Roof panel.
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.055, 1.02), paint);
  roof.position.set(0, 1.292, -0.12);
  roof.castShadow = true;
  body.add(roof);

  // A-pillars and roof rails.
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.86), carbon);
    pillar.position.set(side * 0.66, 1.0, 0.68);
    pillar.rotation.x = 0.76;
    pillar.rotation.z = side * -0.13;
    body.add(pillar);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 1.02), carbon);
    rail.position.set(side * 0.62, 1.27, -0.15);
    body.add(rail);
  }

  // Front splitter, grille, rear diffuser, side skirts.
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.07, 0.5), carbon);
  splitter.position.set(0, 0.24, 2.18);
  body.add(splitter);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.15, 0.08), carbon);
  grille.position.set(0, 0.43, 2.3);
  body.add(grille);
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.2, 0.24), carbon);
  diffuser.position.set(0, 0.34, -2.26);
  body.add(diffuser);
  for (const side of [-1, 1]) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.13, 2.75), carbon);
    skirt.position.set(side * 0.99, 0.22, 0.02);
    body.add(skirt);
    const intake = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.55), carbon);
    intake.position.set(side * 0.985, 0.56, -0.62);
    body.add(intake);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.14), paint);
    mirror.position.set(side * 0.9, 0.94, 0.58);
    body.add(mirror);
  }

  // Hood + roof racing stripes.
  if (spec.stripes) {
    const hoodAngle = 0.114;
    for (const side of [-1, 1]) {
      const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.022, 1.32), accentMat);
      hoodStripe.position.set(side * 0.19, 0.716, 1.15);
      hoodStripe.rotation.x = hoodAngle;
      body.add(hoodStripe);
      const roofStripe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.02, 0.98), accentMat);
      roofStripe.position.set(side * 0.19, 1.325, -0.12);
      body.add(roofStripe);
    }
  }

  // Headlights and tail lights.
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e6,
    emissive: 0xfff1c4,
    emissiveIntensity: 3.2,
    roughness: 0.2,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xff1f3d,
    emissive: 0xff1f3d,
    emissiveIntensity: 3.4,
    roughness: 0.25,
  });
  const glowTex = getGlowTexture();
  const headSprites = [];
  const tailSprites = [];
  for (const side of [-1, 1]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.085, 0.1), headMat);
    hl.position.set(side * 0.48, 0.535, 2.17);
    hl.rotation.x = -0.2;
    body.add(hl);
    const hs = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xfff2cc,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.85,
      })
    );
    hs.scale.set(1.15, 1.15, 1);
    hs.position.set(side * 0.48, 0.54, 2.24);
    body.add(hs);
    headSprites.push(hs);

    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.07), tailMat);
    tl.position.set(side * 0.5, 0.72, -2.285);
    body.add(tl);
    const ts = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xff2440,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.75,
      })
    );
    ts.scale.set(1.25, 1.25, 1);
    ts.position.set(side * 0.5, 0.72, -2.34);
    body.add(ts);
    tailSprites.push(ts);
  }
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.045, 0.06), tailMat);
  tailBar.position.set(0, 0.72, -2.29);
  body.add(tailBar);

  // Exhaust tips.
  for (const side of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.2, 10), chrome);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(side * 0.45, 0.34, -2.36);
    body.add(tip);
  }

  // Rear wing.
  if (spec.spoiler === 'mid' || spec.spoiler === 'big') {
    const big = spec.spoiler === 'big';
    const wingY = big ? 1.27 : 1.08;
    const wingZ = big ? -2.1 : -2.04;
    const wingW = big ? 1.95 : 1.76;
    for (const side of [-1, 1]) {
      const support = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, big ? 0.48 : 0.3, 0.2),
        carbon
      );
      support.position.set(side * (big ? 0.62 : 0.55), wingY - (big ? 0.25 : 0.16), wingZ + 0.06);
      body.add(support);
      const endplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, big ? 0.34 : 0.22, big ? 0.58 : 0.46),
        carbon
      );
      endplate.position.set(side * (wingW / 2 + 0.02), wingY, wingZ);
      body.add(endplate);
    }
    const wing = new THREE.Mesh(new THREE.BoxGeometry(wingW, 0.075, big ? 0.52 : 0.42), carbon);
    wing.position.set(0, wingY, wingZ);
    wing.rotation.x = big ? -0.13 : -0.08;
    wing.castShadow = true;
    body.add(wing);
  }

  // Baja roof rack, spotlights and spare wheel.
  if (spec.roofRack) {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 1.25), carbon);
    rack.position.set(0, 1.37, -0.15);
    body.add(rack);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 1.25), carbon);
      rail.position.set(side * 0.56, 1.43, -0.15);
      body.add(rail);
      for (const z of [-0.55, 0.25]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.05, 0.05), carbon);
        bar.position.set(0, 1.42, z);
        body.add(bar);
      }
    }
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xfff4d6,
      emissive: 0xffe9b0,
      emissiveIntensity: 2.6,
    });
    for (const x of [-0.36, 0, 0.36]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 12), lampMat);
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(x, 1.5, 0.42);
      body.add(lamp);
    }
    const spare = makeWheel(0.36, 0.24, 0x9aa0a8);
    spare.rotation.y = Math.PI / 2;
    spare.position.set(0, 0.98, -2.4);
    body.add(spare);
  }

  // Wheels.
  const wheelRadius = 0.38 * spec.wheelScale;
  const wheelWidth = 0.3 * (spec.wheelScale > 1.05 ? 1.08 : 1);
  const wheels = [];
  const frontPivots = [];
  const wheelDefs = [
    { x: -0.93, z: 1.42, front: true },
    { x: 0.93, z: 1.42, front: true },
    { x: -0.93, z: -1.45, front: false },
    { x: 0.93, z: -1.45, front: false },
  ];
  for (const def of wheelDefs) {
    const w = makeWheel(wheelRadius, wheelWidth, spec.id === 'baja' ? 0x9aa0a8 : 0xd7dbe2);
    if (def.front) {
      const pivot = new THREE.Group();
      pivot.position.set(def.x, wheelRadius, def.z);
      pivot.add(w);
      root.add(pivot);
      frontPivots.push(pivot);
    } else {
      w.position.set(def.x, wheelRadius, def.z);
      root.add(w);
    }
    wheels.push(w);
  }

  // Contact shadow + neon underglow.
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.3, 5.8),
    new THREE.MeshBasicMaterial({
      map: getShadowTexture(),
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      color: 0x000000,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.022;
  shadow.renderOrder = 1;
  root.add(shadow);

  const underglow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.6, 6.2),
    new THREE.MeshBasicMaterial({
      map: glowTex,
      color: neonHex,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  underglow.rotation.x = -Math.PI / 2;
  underglow.position.y = 0.034;
  underglow.renderOrder = 2;
  root.add(underglow);

  // Nitro flames.
  const flames = [];
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0x66d9ff,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff3c4,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  for (const side of [-1, 1]) {
    const flame = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.13, 1.25, 8), flameMat);
    outer.rotation.x = -Math.PI / 2;
    outer.position.z = -0.62;
    flame.add(outer);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.75, 8), flameCoreMat);
    inner.rotation.x = -Math.PI / 2;
    inner.position.z = -0.38;
    flame.add(inner);
    flame.position.set(side * 0.45, 0.34, -2.42);
    flame.visible = false;
    body.add(flame);
    flames.push(flame);
  }

  const car = {
    root,
    body,
    spec,
    paint,
    wheels,
    frontPivots,
    wheelRadius,
    flames,
    underglow,
    headSprites,
    tailSprites,
    paintHex,
    neonHex,
    setPaint(hex) {
      paint.color.set(hex);
      car.paintHex = hex;
      const lum = hexLuminance(hex);
      accentMat.color.set(lum > 0.62 ? '#16171d' : '#f5f5f5');
    },
    setNitro(on) {
      for (const f of flames) f.visible = on;
    },
    setHeadlights(on) {
      for (const s of headSprites) s.material.opacity = on ? 0.85 : 0.15;
      for (const s of tailSprites) s.material.opacity = on ? 0.75 : 0.2;
    },
  };
  return car;
}
