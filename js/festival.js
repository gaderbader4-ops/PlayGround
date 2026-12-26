// Horizon festival hub: stage, ferris wheel, tents, crowd, papel picado, banners and confetti.
import { canvasTexture, makeCanvas, mulberry32, TAU, clamp, lerp } from './utils.js';
import { mergeColored, tp } from './vegetation.js';
import { drawFitText } from './gates.js';

function beamPart(THREE, a, b, r, color, seg = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length() || 0.001;
  const geo = new THREE.CylinderGeometry(r, r, len, seg);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const m = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
  return { geo, color, matrix: m };
}

function makeLedTexture(THREE) {
  return canvasTexture(1024, 400, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#100b2c');
    g.addColorStop(0.45, '#3d1152');
    g.addColorStop(1, '#b2165c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Giant festival sun + horizon stripes.
    const sg = ctx.createRadialGradient(790, 205, 10, 790, 205, 180);
    sg.addColorStop(0, '#ffe37a');
    sg.addColorStop(0.45, '#ff9d2f');
    sg.addColorStop(1, 'rgba(255,80,100,0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(790, 205, 185, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffd15c';
    ctx.beginPath(); ctx.arc(790, 205, 108, 0, TAU); ctx.fill();
    ctx.fillStyle = '#38124e';
    for (let i = 0; i < 5; i++) ctx.fillRect(660, 214 + i * 21, 266, 7 + i * 2);

    // Mountain skyline.
    ctx.fillStyle = '#1a0d38';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, 310); ctx.lineTo(190, 232); ctx.lineTo(310, 292);
    ctx.lineTo(470, 205); ctx.lineTo(595, 292); ctx.lineTo(700, 252); ctx.lineTo(860, 328);
    ctx.lineTo(1024, 265); ctx.lineTo(1024, h); ctx.closePath(); ctx.fill();

    // Glitch-style frame lines.
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 2;
    for (let y = 14; y < h; y += 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = '#2be6df';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    drawFitText(ctx, 'HORIZON', 72, 150, 500, 174, '#fff7eb', { align: 'left', weight: 900 });
    drawFitText(ctx, 'MÉXICO', 78, 258, 360, 78, '#ffb21f', { align: 'left', weight: 900 });
    drawFitText(ctx, 'EL FESTIVAL EMPIEZA AQUÍ', 78, 336, 390, 30, '#2be6df', { align: 'left', weight: 800 });
  }, { THREE, anisotropy: 8 });
}

function createStage(scene, THREE, env, colliders, rng) {
  const group = new THREE.Group();
  group.name = 'main-stage';
  const baseY = env.heightAt(39, 133);
  group.position.set(39, baseY, 133);

  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1424, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.7 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x2b2337, roughness: 0.7, metalness: 0.25 });
  const pink = new THREE.MeshBasicMaterial({ color: 0xff2e88, toneMapped: false });
  const orange = new THREE.MeshBasicMaterial({ color: 0xff9a1f, toneMapped: false });
  const cyan = new THREE.MeshBasicMaterial({ color: 0x2be6df, toneMapped: false });

  const platform = new THREE.Mesh(new THREE.BoxGeometry(15.2, 1.15, 8.2), deckMat);
  platform.position.set(0, 0.575, 0);
  platform.castShadow = true;
  platform.receiveShadow = true;
  group.add(platform);

  // Neon lip along the stage front and sides.
  const lipMat = new THREE.MeshBasicMaterial({ color: 0xff2e88, toneMapped: false });
  const lip = new THREE.Mesh(new THREE.BoxGeometry(15.0, 0.13, 0.12), lipMat);
  lip.position.set(0, 1.1, 4.13);
  group.add(lip);
  for (const sx of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 8.0), sx > 0 ? orange : cyan);
    side.position.set(sx * 7.56, 1.1, 0);
    group.add(side);
  }

  // Back wall + huge LED screen facing the crowd (+Z).
  const back = new THREE.Mesh(new THREE.BoxGeometry(15.0, 6.6, 0.5), dark);
  back.position.set(0, 4.25, -3.85);
  back.castShadow = true;
  group.add(back);
  const ledMat = new THREE.MeshBasicMaterial({ map: makeLedTexture(THREE), toneMapped: false });
  const led = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 5.4), ledMat);
  led.position.set(0, 4.25, -3.58);
  group.add(led);

  // Side speaker stacks and truss towers.
  for (const sx of [-1, 1]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.38, 7.4, 0.38), dark);
    tower.position.set(sx * 8.2, 3.7, 3.95); tower.castShadow = true; group.add(tower);
    const towerB = new THREE.Mesh(new THREE.BoxGeometry(0.38, 7.4, 0.38), dark);
    towerB.position.set(sx * 8.2, 3.7, -3.9); group.add(towerB);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 8.0), dark);
    brace.position.set(sx * 8.2, 7.25, 0); group.add(brace);
    // Speaker stack at the stage lip.
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.86), dark);
      sp.position.set(sx * 6.65, 1.15 + 0.55 + i * 1.02, 3.5);
      sp.castShadow = true;
      group.add(sp);
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 14), new THREE.MeshStandardMaterial({ color: 0x09090d, roughness: 0.5 }));
      cone.rotation.x = Math.PI / 2;
      cone.position.set(sx * 6.65, 1.7 + i * 1.02, 3.96);
      group.add(cone);
    }
  }
  // Roof canopy.
  const roof = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.36, 9.0), dark);
  roof.position.set(0, 7.6, 0.05);
  roof.castShadow = true;
  group.add(roof);
  const roofNeon = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.1, 0.16), orange);
  roofNeon.position.set(0, 7.39, 4.52);
  group.add(roofNeon);
  const frontTruss = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.32, 0.32), dark);
  frontTruss.position.set(0, 7.28, 4.2);
  group.add(frontTruss);
  // Stage light cans with glowing lenses under the truss.
  const canColors = [0xfff0c2, 0xff7ab5, 0x6ff1ff, 0xffd06a, 0xff7ab5, 0x6ff1ff];
  for (let i = 0; i < 6; i++) {
    const x = -6.3 + i * 2.52;
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.23, 0.42, 10), dark);
    can.position.set(x, 6.95, 4.25);
    can.rotation.x = 0.55 + (i % 2) * 0.2;
    can.rotation.z = (i - 2.5) * 0.1;
    group.add(can);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: canColors[i], toneMapped: false }));
    lens.position.set(x, 6.79, 4.36);
    group.add(lens);
  }
  // Hanging truss lights just behind the LED header.
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), i % 3 === 0 ? cyan : (i % 3 === 1 ? pink : orange));
    b.position.set(-6.4 + i * 1.6, 7.25, -1.4);
    group.add(b);
  }
  // DJ booth + decks on the platform.
  const booth = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.25, 1.1), new THREE.MeshStandardMaterial({ color: 0x0f0c17, roughness: 0.5, metalness: 0.4 }));
  booth.position.set(0, 1.75, 2.5); booth.castShadow = true; group.add(booth);
  const boothGlow = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.12, 0.08), cyan);
  boothGlow.position.set(0, 2.28, 3.07); group.add(boothGlow);
  for (const sx of [-1, 1]) {
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x1b1b24, metalness: 0.5, roughness: 0.4 }));
    deck.position.set(sx * 1.05, 2.42, 2.45); group.add(deck);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 6, 16), sx < 0 ? orange : pink);
    ring.rotation.x = Math.PI / 2; ring.position.set(sx * 1.05, 2.47, 2.45); group.add(ring);
  }

  // A colourful animated equalizer bar set behind the booth.
  const eqMatA = new THREE.MeshBasicMaterial({ color: 0xff2e88, toneMapped: false });
  const eqMatB = new THREE.MeshBasicMaterial({ color: 0x2be6df, toneMapped: false });
  const eqBars = [];
  for (let i = 0; i < 7; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.7, 0.12), i % 2 ? eqMatA : eqMatB);
    bar.position.set(-0.9 + i * 0.3, 2.55, 2.15);
    group.add(bar); eqBars.push(bar);
  }

  // Crowd crowd baked into one mesh.
  const parts = [];
  const shirts = [0xff2e88, 0xff8a1f, 0x2be6df, 0xffd23f, 0x9b5cff, 0x4de08a, 0xff4b4b, 0xfff2dd, 0x25a6ff];
  const skins = [0xf2c6a0, 0xdba077, 0xb97a55, 0x8a5a3c, 0xf6d4b4];
  const pants = [0x1b2238, 0x24202c, 0x33415c, 0x3b2d2a, 0x181a22];
  const bodyGeo = new THREE.CylinderGeometry(0.2, 0.28, 0.62, 6);
  const legGeo = new THREE.CylinderGeometry(0.17, 0.15, 0.72, 6);
  const headGeo = new THREE.SphereGeometry(0.2, 7, 5);
  const hatGeo = new THREE.CylinderGeometry(0.27, 0.3, 0.08, 8);
  const crowdN = 54;
  for (let i = 0; i < crowdN; i++) {
    const gx = (rng() - 0.5) * 22;
    const gz = 5.6 + Math.pow(rng(), 0.78) * 14.5;
    const h = 0.9 + rng() * 0.24;
    const rot = rng() * TAU;
    const shirt = shirts[Math.floor(rng() * shirts.length)];
    const skin = skins[Math.floor(rng() * skins.length)];
    const pant = pants[Math.floor(rng() * pants.length)];
    const p = [gx, 0, gz], r = [0, rot, 0];
    parts.push(tp(THREE, legGeo, pant, [gx, 0.37 * h, gz], r, [1, h, 1]));
    parts.push(tp(THREE, bodyGeo, shirt, [gx, 1.03 * h, gz], r, [1, h, 1]));
    parts.push(tp(THREE, headGeo, skin, [gx, 1.53 * h, gz], r, [1, h, 1]));
    if (rng() < 0.45) {
      parts.push(tp(THREE, hatGeo, rng() < 0.5 ? 0xf2e3c2 : shirt, [gx, 1.74 * h, gz], r, [1, h, 1]));
    }
  }
  const crowdGeo = mergeColored(THREE, parts);
  const crowdMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, envMapIntensity: 0.25 });
  const crowd = new THREE.Mesh(crowdGeo, crowdMat);
  crowd.name = 'festival-crowd';
  group.add(crowd);

  // Ground-level LED strip facing the road (west side of the stage).
  const sideSign = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 1.15), new THREE.MeshBasicMaterial({
    map: canvasTexture(512, 96, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, '#ff2e88'); g.addColorStop(1, '#ff9a1f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      drawFitText(ctx, 'HORIZON FESTIVAL', w / 2, h / 2 + 2, w - 40, 56, '#1a0f24', { weight: 900 });
    }, { THREE }), toneMapped: false
  }));
  sideSign.position.set(-7.62, 1.8, 1.8);
  sideSign.rotation.y = -Math.PI / 2;
  group.add(sideSign);

  scene.add(group);

  // Volumetric searchlights sweeping the sky from the roof.
  const beamMatA = new THREE.MeshBasicMaterial({ color: 0xff4fa8, transparent: true, opacity: 0.055, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false });
  const beamMatB = new THREE.MeshBasicMaterial({ color: 0x38e6ff, transparent: true, opacity: 0.055, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false });
  const beamGeo = new THREE.ConeGeometry(5.0, 75, 22, 1, true);
  beamGeo.rotateX(Math.PI);
  beamGeo.translate(0, 37.5, 0);
  const beamPivots = [];
  for (let i = 0; i < 2; i++) {
    const pivot = new THREE.Group();
    pivot.position.set(39 + (i === 0 ? -5.2 : 5.2), baseY + 7.95, 132);
    const mesh = new THREE.Mesh(beamGeo, i === 0 ? beamMatA : beamMatB);
    mesh.rotation.z = i === 0 ? 0.42 : -0.42;
    mesh.rotation.x = -0.12;
    pivot.add(mesh);
    scene.add(pivot);
    beamPivots.push({ pivot, phase: i * 2.1, dir: i === 0 ? 1 : -1 });
  }

  colliders.push({ x: 39, z: 133, r: 8.7 });

  return {
    group,
    update(dt, t) {
      for (let i = 0; i < eqBars.length; i++) {
        eqBars[i].scale.y = 0.45 + 1.3 * Math.abs(Math.sin(t * 5.2 + i * 1.3) * Math.cos(t * 2.3 + i));
      }
      for (const b of beamPivots) b.pivot.rotation.y = Math.sin(t * 0.24 + b.phase) * 0.65 * b.dir + (b.dir > 0 ? 0.4 : -0.4);
    }
  };
}

function createFerrisWheel(scene, THREE, env, colliders) {
  const group = new THREE.Group();
  group.name = 'ferris-wheel';
  const gx = 57, gz = 156;
  const baseY = env.heightAt(gx, gz);
  group.position.set(gx, baseY, gz);
  group.rotation.y = -0.34;

  const R = 10.6, hubY = 13.7;
  const metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.55, envMapIntensity: 0.8 });

  // A-frame supports and base.
  const frameParts = [];
  for (const sz of [-1.4, 1.4]) {
    for (const sx of [-1, 1]) {
      frameParts.push(beamPart(THREE, new THREE.Vector3(sx * 5.6, 0.15, sz), new THREE.Vector3(0, hubY, sz), 0.17, 0x342a46, 8));
      frameParts.push(beamPart(THREE, new THREE.Vector3(sx * 4.0, 5.1, sz), new THREE.Vector3(sx * 1.05, hubY - 4.2, sz), 0.07, 0x4b3d60, 6));
    }
  }
  frameParts.push(beamPart(THREE, new THREE.Vector3(0, hubY, -2.0), new THREE.Vector3(0, hubY, 2.0), 0.32, 0xd8d2e8, 10));
  frameParts.push(beamPart(THREE, new THREE.Vector3(-5.2, 0.45, -1.4), new THREE.Vector3(-5.2, 0.45, 1.4), 0.15, 0x2b2238, 8));
  frameParts.push(beamPart(THREE, new THREE.Vector3(5.2, 0.45, -1.4), new THREE.Vector3(5.2, 0.45, 1.4), 0.15, 0x2b2238, 8));
  const frame = new THREE.Mesh(mergeColored(THREE, frameParts), metal);
  frame.castShadow = true;
  group.add(frame);
  const platform = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.35, 5.0), new THREE.MeshStandardMaterial({ color: 0x3a2f4d, roughness: 0.8 }));
  platform.position.y = 0.16; group.add(platform);

  // Rotating wheel.
  const wheel = new THREE.Group();
  wheel.position.set(0, hubY, 0);
  group.add(wheel);
  const wheelParts = [];
  const ring1 = new THREE.TorusGeometry(R, 0.2, 8, 56);
  wheelParts.push({ geo: ring1, color: 0xfff3df, matrix: new THREE.Matrix4() });
  const ring2 = new THREE.TorusGeometry(R * 0.76, 0.1, 6, 44);
  wheelParts.push({ geo: ring2, color: 0xffb21f, matrix: new THREE.Matrix4() });
  const hubGeo = new THREE.CylinderGeometry(1.05, 1.05, 1.2, 16);
  hubGeo.rotateX(Math.PI / 2);
  wheelParts.push({ geo: hubGeo, color: 0xff3c8f, matrix: new THREE.Matrix4() });
  const nSpokes = 16;
  for (let i = 0; i < nSpokes; i++) {
    const a = (i / nSpokes) * TAU;
    wheelParts.push(beamPart(THREE, new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.sin(a) * R, Math.cos(a) * R, 0), 0.055, 0xf5ede0, 6));
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    const a2 = ((i + 1) / 8) * TAU + 0.2;
    wheelParts.push(beamPart(THREE, new THREE.Vector3(Math.sin(a) * R * 0.76, Math.cos(a) * R * 0.76, 0), new THREE.Vector3(Math.sin(a2) * R * 0.76, Math.cos(a2) * R * 0.76, 0), 0.045, 0xff7a5c, 5));
  }
  const wheelMesh = new THREE.Mesh(mergeColored(THREE, wheelParts), metal);
  wheelMesh.castShadow = true;
  wheel.add(wheelMesh);

  // Rim bulbs.
  const bulbGeo = new THREE.SphereGeometry(0.16, 8, 6);
  const bulbs = new THREE.InstancedMesh(bulbGeo, new THREE.MeshBasicMaterial({ toneMapped: false }), 32);
  const dummy = new THREE.Object3D(), col = new THREE.Color();
  const bulbCols = [0xffe58a, 0xff4fa3, 0x42ecff, 0xffffff];
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * TAU;
    dummy.position.set(Math.sin(a) * (R + 0.05), Math.cos(a) * (R + 0.05), i % 2 ? 0.22 : -0.22);
    dummy.updateMatrix();
    bulbs.setMatrixAt(i, dummy.matrix);
    bulbs.setColorAt(i, col.set(bulbCols[i % bulbCols.length]));
  }
  bulbs.instanceMatrix.needsUpdate = true;
  if (bulbs.instanceColor) bulbs.instanceColor.needsUpdate = true;
  wheel.add(bulbs);

  // Upright gondolas, positioned every frame.
  const gondolaColors = [0xff3d8b, 0xffb21f, 0x22d9d2, 0x9b5cff, 0xff6b3d, 0x4de08a];
  const gondolas = [];
  const cabinGeo = new THREE.BoxGeometry(1.25, 1.12, 1.0);
  const roofGeo = new THREE.BoxGeometry(1.5, 0.16, 1.22);
  const bandGeo = new THREE.BoxGeometry(1.3, 0.4, 1.05);
  const hangerGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.1, 6);
  for (let i = 0; i < 12; i++) {
    const c = gondolaColors[i % gondolaColors.length];
    const parts = [
      tp(THREE, cabinGeo, c, [0, 0, 0]),
      tp(THREE, bandGeo, 0x1a1426, [0, 0.14, 0]),
      tp(THREE, roofGeo, 0x2a2038, [0, 0.64, 0]),
      tp(THREE, hangerGeo, 0xd8d2e8, [0, 1.2, 0])
    ];
    const mesh = new THREE.Mesh(mergeColored(THREE, parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25, envMapIntensity: 0.5 }));
    mesh.castShadow = true;
    group.add(mesh);
    gondolas.push({ mesh, offset: (i / 12) * TAU });
  }

  scene.add(group);
  colliders.push({ x: gx, z: gz, r: 5.6 });

  let angle = 0.3;
  return {
    group,
    update(dt) {
      angle += dt * 0.22;
      wheel.rotation.z = -angle;
      for (const g of gondolas) {
        const a = g.offset + angle;
        g.mesh.position.set(Math.sin(a) * R, hubY + Math.cos(a) * R - 2.05, 0);
      }
    }
  };
}

function makeTent(scene, THREE, env, colliders, x, z, color, accent, label) {
  const group = new THREE.Group();
  const baseY = env.heightAt(x, z);
  group.position.set(x, baseY, z);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0xe8e1d6, metalness: 0.4, roughness: 0.45 });
  const canopyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.0, side: THREE.DoubleSide });
  const accentMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.7, side: THREE.DoubleSide });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x271d2e, roughness: 0.7, metalness: 0.2 });

  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 3.15, 6), poleMat);
    pole.position.set(sx * 2.05, 1.575, sz * 2.05);
    group.add(pole);
  }
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.62, 4), canopyMat);
  canopy.rotation.y = Math.PI / 4;
  canopy.position.y = 3.95;
  canopy.castShadow = true;
  group.add(canopy);
  const valGeo = new THREE.BoxGeometry(4.95, 0.3, 0.08);
  const valF = new THREE.Mesh(valGeo, accentMat); valF.position.set(0, 3.08, 2.44); group.add(valF);
  const valB = new THREE.Mesh(valGeo, accentMat); valB.position.set(0, 3.08, -2.44); group.add(valB);
  const valS = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 4.95), accentMat); valS.position.set(2.44, 3.08, 0); group.add(valS);
  const valS2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 4.95), accentMat); valS2.position.set(-2.44, 3.08, 0); group.add(valS2);

  // Counter, awning and crates.
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 0.85), darkMat);
  counter.position.set(0, 0.5, 0.75); counter.castShadow = true; group.add(counter);
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.1, 1.05), new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6 }));
  top.position.set(0, 1.03, 0.75); group.add(top);
  for (let i = 0; i < 3; i++) {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), new THREE.MeshStandardMaterial({ color: [0xd9a25f, 0xc68b4a, 0xe0b06d][i], roughness: 0.9 }));
    crate.position.set(-1.3 + i * 1.2, 0.275, -0.7);
    crate.rotation.y = i * 0.3;
    group.add(crate);
  }
  // Counter label facing the road/camera.
  const labelTex = canvasTexture(384, 88, (ctx, w, h) => {
    ctx.fillStyle = '#160f20'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff3dd'; ctx.fillRect(0, 0, 10, h); ctx.fillRect(w - 10, 0, 10, h);
    drawFitText(ctx, label, w / 2, h / 2 + 2, w - 50, 54, '#fff6e8', { weight: 900 });
  }, { THREE });
  const labelMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.72), new THREE.MeshBasicMaterial({ map: labelTex, toneMapped: false }));
  labelMesh.position.set(0, 0.56, 1.185);
  group.add(labelMesh);

  // Mini pennant on top.
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.55), new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide, toneMapped: false }));
  flag.position.set(0.6, 5.1, 0);
  group.add(flag);
  const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 5), poleMat);
  fp.position.set(0, 5.25, 0); group.add(fp);

  scene.add(group);
  colliders.push({ x, z, r: 3.2 });
  return group;
}

function createPapelPicado(scene, THREE, env, rng) {
  const group = new THREE.Group();
  group.name = 'papel-picado';
  const parts = [];
  const colors = [0xff2e88, 0xff8a1f, 0xffd23f, 0x22d9d9, 0x8a5cff, 0xff4b6e, 0x4de08a, 0x35a7ff];
  const flagGeo = new THREE.PlaneGeometry(0.92, 1.12);
  const lines = [];
  const zs = [98, 84, 69, 53, 37];
  zs.forEach((z, row) => {
    const base = env.heightAt(0, z);
    const attach = base + 7.15;
    const sag = 1.55;
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const x = -12.4 + (i / 28) * 24.8;
      const y = attach - sag * (1 - (x / 12.4) * (x / 12.4));
      pts.push(new THREE.Vector3(x, y, z));
    }
    lines.push(pts);
    const n = 12;
    for (let i = 0; i < n; i++) {
      const x = -11.3 + (i + 0.5) * (22.6 / n);
      const y = attach - sag * (1 - (x / 12.4) * (x / 12.4)) - 0.62;
      const color = colors[(i + row * 3) % colors.length];
      const m = new THREE.Matrix4().makeTranslation(x, y, z)
        .multiply(new THREE.Matrix4().makeRotationY((rng() - 0.5) * 0.25))
        .multiply(new THREE.Matrix4().makeRotationZ((rng() - 0.5) * 0.12));
      parts.push({ geo: flagGeo, color, matrix: m });
    }
  });
  const flags = new THREE.Mesh(mergeColored(THREE, parts), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.3
  }));
  flags.name = 'picado-flags';
  group.add(flags);
  const lineMat = new THREE.LineBasicMaterial({ color: 0x2a1e25, transparent: true, opacity: 0.8 });
  for (const pts of lines) group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  scene.add(group);
  return group;
}

function createBanners(scene, THREE, env) {
  const parts = [];
  const colors = [0xff2e88, 0xff8a1f, 0x22d9d9, 0xffd23f, 0x8a5cff];
  const zs = [225, 199, 173, 148, 123, 97, 72, 48, 28];
  const poleGeo = new THREE.CylinderGeometry(0.055, 0.075, 5.6, 6);
  const capGeo = new THREE.SphereGeometry(0.16, 8, 6);
  const flagGeo = new THREE.PlaneGeometry(1.25, 2.9);
  const stripeGeo = new THREE.PlaneGeometry(1.25, 0.38);
  let idx = 0;
  for (const sx of [-1, 1]) {
    for (const z of zs) {
      if (sx < 0 && z === 199) continue; // keep the Volcano Ascent start clear
      const x = sx * 13.4;
      const base = env.heightAt(x, z);
      const color = colors[idx % colors.length];
      parts.push(tp(THREE, poleGeo, 0xe4dccf, [x, base + 2.8, z]));
      parts.push(tp(THREE, capGeo, 0xffc34d, [x, base + 5.66, z]));
      const fx = x - sx * 0.66; // banner reaches toward the road
      parts.push(tp(THREE, flagGeo, color, [fx, base + 4.0, z]));
      parts.push(tp(THREE, stripeGeo, 0xfff7e9, [fx, base + 3.38, z + 0.012]));
      // Arrow chevron cut-out at the bottom.
      parts.push(tp(THREE, stripeGeo, 0x1a1424, [fx, base + 2.54, z + 0.016], [0, 0, 0], [1, 0.85, 1]));
      idx++;
    }
  }
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05, side: THREE.DoubleSide, envMapIntensity: 0.35 });
  const mesh = new THREE.Mesh(mergeColored(THREE, parts), mat);
  mesh.name = 'road-banners';
  mesh.castShadow = false;
  scene.add(mesh);
}

function createConfetti(scene, THREE, rng) {
  const N = 230;
  const positions = new Float32Array(N * 3);
  const colors = new Float32Array(N * 3);
  const data = [];
  const palette = [0xff2e88, 0xff8a1f, 0xffd23f, 0x22d9e6, 0x9b5cff, 0xfff2dd, 0x4de08a];
  const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const d = {
      x: -6 + rng() * 88, z: 62 + rng() * 145, y: 7 + rng() * 24,
      speed: 0.8 + rng() * 1.6, sway: 0.6 + rng() * 1.6, phase: rng() * TAU, swaySpeed: 0.8 + rng() * 1.6
    };
    data.push(d);
    positions[i * 3] = d.x; positions[i * 3 + 1] = d.y; positions[i * 3 + 2] = d.z;
    col.set(palette[Math.floor(rng() * palette.length)]);
    colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const tex = canvasTexture(32, 32, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(7, 3, 18, 26);
  }, { THREE });
  const mat = new THREE.PointsMaterial({
    size: 0.46, map: tex, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false, sizeAttenuation: true, toneMapped: false
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  scene.add(pts);
  return {
    points: pts,
    update(dt, t) {
      for (let i = 0; i < N; i++) {
        const d = data[i];
        d.y -= d.speed * dt;
        if (d.y < 2.2) { d.y = 23 + rng() * 9; d.x = -6 + rng() * 88; d.z = 62 + rng() * 145; }
        positions[i * 3] = d.x + Math.sin(t * d.swaySpeed + d.phase) * d.sway;
        positions[i * 3 + 1] = d.y;
        positions[i * 3 + 2] = d.z + Math.cos(t * d.swaySpeed * 0.8 + d.phase) * d.sway * 0.6;
      }
      geo.attributes.position.needsUpdate = true;
    }
  };
}

export function createFestival(scene, THREE, env, colliders) {
  const rng = mulberry32(88021);
  const stage = createStage(scene, THREE, env, colliders, rng);
  const ferris = createFerrisWheel(scene, THREE, env, colliders);

  const tents = [
    [23, 170, 0xff2e88, 0xffc72e, 'TACOS'],
    [53, 179, 0x16c7c2, 0xfff0dc, 'HORIZON'],
    [82, 128, 0xff7a1a, 0x2a1630, 'CERVEZA'],
    [33, 104, 0xffc72e, 0x2a1630, 'MÚSICA'],
    [80, 194, 0xff3c8f, 0xfff0dc, 'RACING'],
    [101, 158, 0x7b4dff, 0xffd34d, 'TIENDA']
  ];
  for (const [x, z, c, a, label] of tents) makeTent(scene, THREE, env, colliders, x, z, c, a, label);

  createPapelPicado(scene, THREE, env, rng);
  createBanners(scene, THREE, env);
  const confetti = createConfetti(scene, THREE, rng);

  return {
    stage, ferris, confetti,
    update(dt, t) {
      stage.update(dt, t);
      ferris.update(dt);
      confetti.update(dt, t);
    }
  };
}
