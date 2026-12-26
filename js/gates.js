// Festival arch and race start gantries.
import { canvasTexture, TAU } from './utils.js';

export function drawFitText(ctx, text, cx, cy, maxW, size, fill, opts = {}) {
  const { weight = 900, italic = true, align = 'center', stroke = null, strokeW = 0 } = opts;
  let s = size;
  const setFont = () => {
    ctx.font = `${italic ? 'italic ' : ''}${weight} ${s}px ${opts.family || '"Barlow Condensed", "Arial Narrow", Arial, sans-serif'}`;
  };
  setFont();
  const w = ctx.measureText(text).width;
  if (w > maxW) { s *= maxW / w; setFont(); }
  ctx.save();
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (stroke) { ctx.lineWidth = strokeW; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.strokeText(text, cx, cy); }
  ctx.fillStyle = fill;
  ctx.fillText(text, cx, cy);
  ctx.restore();
  return s;
}

function signTexture(THREE, width, height, draw) {
  return canvasTexture(width, height, draw, { THREE, anisotropy: 8 });
}

function makeMainSignTexture(THREE) {
  return signTexture(THREE, 1024, 132, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#170f25');
    g.addColorStop(0.48, '#2a1035');
    g.addColorStop(1, '#4a0f33');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Dynamic diagonal slashes.
    ctx.save();
    ctx.globalAlpha = 0.85;
    const slash = (x, sw, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, 0); ctx.lineTo(x + sw, 0); ctx.lineTo(x + sw - 46, h); ctx.lineTo(x - 46, h); ctx.closePath(); ctx.fill();
    };
    slash(0, 26, '#ff2e88');
    slash(20, 10, '#ffb21f');
    slash(948, 24, '#ff6b1a');
    slash(982, 12, '#ff2e88');
    ctx.restore();

    ctx.save();
    ctx.font = 'italic 900 106px "Barlow Condensed", "Arial Narrow", Arial, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fff8ef';
    ctx.fillText('HORIZON', 74, 70);
    const hw = ctx.measureText('HORIZON').width;
    ctx.fillStyle = '#ffb21f';
    ctx.fillText('5', 74 + hw + 14, 70);
    ctx.restore();

    drawFitText(ctx, 'MÉXICO', 900, 50, 112, 52, '#fff8ef', { weight: 800 });
    drawFitText(ctx, 'FESTIVAL DRIVE', 900, 96, 120, 26, '#ffb21f', { weight: 700 });
  });
}

function makeGateSignTexture(THREE, title, sub, theme) {
  return signTexture(THREE, 1024, 112, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#16101f');
    g.addColorStop(0.5, '#24132e');
    g.addColorStop(1, '#16101f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = theme;
    ctx.fillRect(0, 0, 20, h);
    ctx.fillRect(w - 20, 0, 20, h);
    // Checkered end blocks.
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
      ctx.fillStyle = (i + j) % 2 ? '#f5efe5' : '#141117';
      ctx.fillRect(24 + i * 15, j * (h / 3), 15, h / 3);
      ctx.fillRect(w - 54 + i * 15, j * (h / 3), 15, h / 3);
    }
    drawFitText(ctx, sub, 512, 25, 430, 26, theme, { weight: 800 });
    drawFitText(ctx, title, 512, 70, 800, 72, '#fff8ef', { weight: 900 });
  });
}

function makeHazardTexture(THREE, colorA = '#ffb21f', colorB = '#191320') {
  return canvasTexture(128, 32, (ctx, w, h) => {
    ctx.fillStyle = colorB; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = colorA;
    for (let x = -32; x < w + 32; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 16, h); ctx.lineTo(x + 32, 0); ctx.lineTo(x + 16, 0); ctx.closePath(); ctx.fill();
    }
  }, { THREE, repeat: [4, 1] });
}

export function createArch(scene, THREE, env, colliders) {
  const group = new THREE.Group();
  group.name = 'festival-arch';
  const z = 108;
  const baseY = env.heightAt(0, z);
  group.position.set(0, baseY, z);

  const dark = new THREE.MeshStandardMaterial({ color: 0x24152c, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.7 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xc2135d, emissive: 0xff2e88, emissiveIntensity: 1.6, metalness: 0.3, roughness: 0.35 });
  const orange = new THREE.MeshBasicMaterial({ color: 0xffa31f, toneMapped: false });
  const cyan = new THREE.MeshBasicMaterial({ color: 0x2be6df, toneMapped: false });
  const hazard = new THREE.MeshStandardMaterial({ map: makeHazardTexture(THREE), roughness: 0.6, metalness: 0.2 });

  const postH = 8.0, halfSpan = 10.3;
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.92, postH, 0.92), dark);
    post.position.set(sx * halfSpan, postH / 2, 0);
    post.castShadow = true;
    group.add(post);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.55, 1.8), dark);
    plinth.position.set(sx * halfSpan, 0.275, 0);
    plinth.castShadow = true;
    group.add(plinth);
    const plinthStripe = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.2, 1.86), pink);
    plinthStripe.position.set(sx * halfSpan, 0.48, 0);
    group.add(plinthStripe);
    // Light strips on both faces.
    for (const sz of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.14, postH - 1.1, 0.06), sx > 0 ? orange : pink);
      strip.position.set(sx * (halfSpan - 0.3), postH / 2 + 0.15, sz * 0.48);
      group.add(strip);
    }
    // Hanging lantern bulbs on the outer edge.
    for (let k = 0; k < 3; k++) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), k % 2 ? cyan : orange);
      bulb.position.set(sx * (halfSpan + 0.66), 2.4 + k * 1.9, 0.15);
      group.add(bulb);
    }
    colliders.push({ x: sx * halfSpan, z, r: 1.15 });
  }

  const beam = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 2.4, 2.7, 1.05), dark);
  beam.position.set(0, postH + 0.9, 0);
  beam.castShadow = true;
  group.add(beam);

  // Hazard chevrons along the top cap.
  const cap = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 2.5, 0.22, 1.12), hazard);
  cap.position.set(0, postH + 2.32, 0);
  group.add(cap);

  const signMat = new THREE.MeshBasicMaterial({ map: makeMainSignTexture(THREE), toneMapped: false });
  for (const sz of [1, -1]) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(19.6, 2.5), signMat);
    sign.position.set(0, postH + 0.9, sz * 0.535);
    if (sz < 0) sign.rotation.y = Math.PI;
    group.add(sign);
  }

  // Curved row of marquee bulbs above the sign.
  for (let i = 0; i < 17; i++) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), i % 2 ? orange : pink);
    bulb.position.set(-9.6 + i * 1.2, postH + 2.5, 0.35);
    group.add(bulb);
  }

  // Side flags on top of each post.
  const flagGeo = new THREE.PlaneGeometry(1.5, 0.85);
  for (const sx of [-1, 1]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.2, 6), dark);
    pole.position.set(sx * (halfSpan + 0.55), postH + 1.0, 0);
    group.add(pole);
    const fm = new THREE.MeshBasicMaterial({ color: sx < 0 ? 0x2be6df : 0xff2e88, side: THREE.DoubleSide, toneMapped: false });
    const flag = new THREE.Mesh(flagGeo, fm);
    flag.position.set(sx * (halfSpan + 0.55) + sx * 0.8, postH + 1.7, 0);
    group.add(flag);
  }

  scene.add(group);
  return { group, signMat };
}

export function createStartGantries(scene, THREE, env, routeSystem, colliders) {
  const group = new THREE.Group();
  group.name = 'start-gantries';
  const dark = new THREE.MeshStandardMaterial({ color: 0x1d1828, metalness: 0.6, roughness: 0.4, envMapIntensity: 0.7 });
  const hazard = new THREE.MeshStandardMaterial({ map: makeHazardTexture(THREE), roughness: 0.6, metalness: 0.2 });

  const defs = {
    festival: { title: 'FESTIVAL SPRINT', sub: 'HORIZON MÉXICO · SPRINT', color: 0xff7a1a, theme: '#ff7a1a' },
    laguna: { title: 'LAGUNA CIRCUIT', sub: 'HORIZON MÉXICO · CIRCUIT', color: 0x22d9d2, theme: '#22d9d2' },
    volcano: { title: 'VOLCANO ASCENT', sub: 'HORIZON MÉXICO · HILLCLIMB', color: 0xff3c8f, theme: '#ff3c8f' }
  };
  const gantries = {};

  for (const [id, def] of Object.entries(defs)) {
    const route = routeSystem.routes[id];
    const s = 26;
    const pose = route.sampleAt(s);
    const g = new THREE.Group();
    const signTex = makeGateSignTexture(THREE, def.title, def.sub, def.theme);
    const signMat = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false });
    const accent = new THREE.MeshBasicMaterial({ color: def.color, toneMapped: false });
    const postH = 7.2, halfSpan = 9.9;
    for (const sx of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.62, postH, 0.62), dark);
      post.position.set(sx * halfSpan, postH / 2, 0);
      post.castShadow = true;
      g.add(post);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.09, postH - 1.0, 0.66), accent);
      strip.position.set(sx * (halfSpan - 0.24), postH / 2 + 0.1, 0);
      g.add(strip);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.34, 1.35), dark);
      base.position.set(sx * halfSpan, 0.17, 0);
      g.add(base);
      // World collider under each post. Local X maps to the road's right vector.
      g.updateMatrixWorld(true);
      const wx = pose.x + pose.nx * sx * halfSpan + pose.tx * 0;
      const wz = pose.z + pose.nz * sx * halfSpan;
      colliders.push({ x: wx, z: wz, r: 0.85 });
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 1.3, 1.9, 0.78), dark);
    beam.position.set(0, postH + 0.62, 0);
    beam.castShadow = true;
    g.add(beam);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2 + 1.36, 0.16, 0.84), hazard);
    cap.position.set(0, postH + 1.62, 0);
    g.add(cap);
    for (const sz of [1, -1]) {
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(18.4, 2.0), signMat);
      sign.position.set(0, postH + 0.62, sz * 0.4);
      if (sz < 0) sign.rotation.y = Math.PI;
      g.add(sign);
    }
    // Small timing-light pod on the beam.
    const pod = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 0.28), dark);
    pod.position.set(0, postH - 0.24, 0.36);
    g.add(pod);
    for (let i = -1; i <= 1; i++) {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0x521820, toneMapped: false }));
      lamp.position.set(i * 0.36, postH - 0.24, 0.52);
      lamp.userData.startLamp = true;
      g.add(lamp);
    }

    g.position.set(pose.x, pose.y, pose.z);
    // Local +Z faces approaching drivers (-tangent).
    g.rotation.y = Math.atan2(-pose.tx, -pose.tz);
    group.add(g);
    gantries[id] = { group: g, pose, at: s };
  }
  scene.add(group);
  return gantries;
}
