import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  FESTIVAL,
  FESTIVAL_HEIGHT,
  TOWN,
  SHOWCASE,
  terrainHeight,
  smoothstep,
  clamp,
  lerp,
  mulberry32,
} from './config.js';
import { getGlowTexture, buildCar } from './carModel.js';

const SUN_DIR = new THREE.Vector3(-0.46, 0.23, -0.86).normalize();

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function makeStageScreenTexture() {
  return makeCanvas(1024, 384, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#2b0b52');
    grad.addColorStop(0.45, '#7a1b6e');
    grad.addColorStop(0.78, '#ff5a2a');
    grad.addColorStop(1, '#ffb703');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // Sun rays.
    g.save();
    g.translate(w * 0.5, h * 0.62);
    for (let i = 0; i < 18; i++) {
      g.rotate((Math.PI * 2) / 18);
      g.fillStyle = `rgba(255,220,140,${i % 2 === 0 ? 0.16 : 0.07})`;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-40, -600);
      g.lineTo(40, -600);
      g.closePath();
      g.fill();
    }
    g.restore();
    // Horizon stripes.
    g.fillStyle = 'rgba(20,8,40,0.55)';
    g.fillRect(0, h * 0.72, w, h * 0.28);
    // Equalizer bars.
    for (let i = 0; i < 34; i++) {
      const bh = 18 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 70;
      g.fillStyle = i % 2 === 0 ? 'rgba(0,229,255,0.55)' : 'rgba(255,122,26,0.6)';
      g.fillRect(40 + i * 28, h * 0.72 - bh, 16, bh);
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '900 124px "Racing Sans One", "Arial Black", sans-serif';
    g.shadowColor = 'rgba(0,0,0,0.45)';
    g.shadowBlur = 18;
    g.fillText('HORIZON RUSH', w / 2, h * 0.37);
    g.shadowBlur = 0;
    g.fillStyle = '#ffe08a';
    g.font = '900 62px Cairo, Arial, sans-serif';
    g.fillText('أفق السرعة • مهرجان الطرق المفتوحة', w / 2, h * 0.62);
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.font = '700 28px Cairo, Arial, sans-serif';
    g.fillText('LIVE  •  FESTIVAL 2026  •  RADIO HORIZON 98.5', w / 2, h * 0.88);
  });
}

function makePlazaTexture() {
  return makeCanvas(512, 512, (g, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    const grad = g.createRadialGradient(cx, cy, 10, cx, cy, 256);
    grad.addColorStop(0, '#e7b587');
    grad.addColorStop(0.55, '#cf9465');
    grad.addColorStop(1, '#b2764d');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    // Sunburst paving.
    g.save();
    g.translate(cx, cy);
    for (let i = 0; i < 24; i++) {
      g.rotate((Math.PI * 2) / 24);
      g.fillStyle = i % 2 === 0 ? 'rgba(255,235,205,0.22)' : 'rgba(95,50,30,0.12)';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(-22, -256);
      g.lineTo(22, -256);
      g.closePath();
      g.fill();
    }
    g.restore();
    // Concentric rings.
    for (const [r, lw, col] of [
      [250, 10, 'rgba(255,225,180,0.55)'],
      [196, 5, 'rgba(90,45,25,0.3)'],
      [120, 8, 'rgba(255,225,180,0.5)'],
      [58, 6, 'rgba(90,45,25,0.35)'],
    ]) {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.stroke();
    }
    // Compass star in the middle.
    g.save();
    g.translate(cx, cy);
    g.fillStyle = 'rgba(255,240,210,0.75)';
    for (let i = 0; i < 8; i++) {
      g.rotate(Math.PI / 4);
      g.beginPath();
      g.moveTo(0, -48);
      g.lineTo(9, -9);
      g.lineTo(0, 0);
      g.lineTo(-9, -9);
      g.closePath();
      g.fill();
    }
    g.restore();
  });
}

function makeBillboardTexture(title, sub, c1, c2, accent) {
  return makeCanvas(768, 320, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = accent;
    g.lineWidth = 14;
    g.strokeRect(14, 14, w - 28, h - 28);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '900 92px "Racing Sans One", "Arial Black", sans-serif';
    g.shadowColor = 'rgba(0,0,0,0.35)';
    g.shadowBlur = 12;
    g.fillText(title, w / 2, h * 0.4);
    g.shadowBlur = 0;
    g.fillStyle = accent;
    g.font = '900 52px Cairo, Arial, sans-serif';
    g.fillText(sub, w / 2, h * 0.74);
  });
}

function makeXpTexture() {
  return makeCanvas(256, 256, (g, w, h) => {
    const grad = g.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#7c3aed');
    grad.addColorStop(0.55, '#c026d3');
    grad.addColorStop(1, '#06b6d4');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 12;
    g.strokeRect(12, 12, w - 24, h - 24);
    g.strokeStyle = 'rgba(255,255,255,0.45)';
    g.lineWidth = 4;
    g.strokeRect(28, 28, w - 56, h - 56);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '900 120px "Racing Sans One", "Arial Black", sans-serif';
    g.fillText('XP', w / 2, h * 0.47);
    g.font = '900 28px Cairo, Arial, sans-serif';
    g.fillText('HORIZON', w / 2, h * 0.8);
  });
}

function makeChevronTexture(dir) {
  return makeCanvas(256, 128, (g, w, h) => {
    g.fillStyle = '#ffcf33';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#17181d';
    g.lineWidth = 10;
    g.strokeRect(5, 5, w - 10, h - 10);
    g.lineWidth = 18;
    g.lineJoin = 'miter';
    for (let i = 0; i < 3; i++) {
      const x = 52 + i * 64;
      g.beginPath();
      if (dir > 0) {
        g.moveTo(x - 18, 24);
        g.lineTo(x + 18, h / 2);
        g.lineTo(x - 18, h - 24);
      } else {
        g.moveTo(x + 18, 24);
        g.lineTo(x - 18, h / 2);
        g.lineTo(x + 18, h - 24);
      }
      g.stroke();
    }
  });
}

function makeFlagTexture(color, label = '') {
  return makeCanvas(128, 80, (g, w, h) => {
    g.fillStyle = color;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w * 0.42, 0);
    g.lineTo(0, h);
    g.closePath();
    g.fill();
    if (label) {
      g.fillStyle = '#15161c';
      g.font = '900 28px "Racing Sans One", Arial, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(label, w * 0.64, h * 0.52);
    }
  });
}

function makePalmCrownGeometry() {
  const leaves = [];
  for (let k = 0; k < 7; k++) {
    const leaf = new THREE.ConeGeometry(0.58, 3.9, 4);
    leaf.translate(0, 1.95, 0);
    leaf.rotateX(Math.PI / 2 + 0.32);
    leaf.rotateY((k / 7) * Math.PI * 2);
    leaf.translate(0, 6.45, 0);
    leaves.push(leaf);
  }
  return mergeGeometries(leaves);
}

function makeCactusGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.36, 0.42, 3.4, 7);
  trunk.translate(0, 1.7, 0);
  parts.push(trunk);
  const armL = new THREE.CylinderGeometry(0.2, 0.22, 1.5, 6);
  armL.translate(-0.78, 2.35, 0);
  parts.push(armL);
  const connL = new THREE.CylinderGeometry(0.18, 0.18, 0.72, 6);
  connL.rotateZ(Math.PI / 2);
  connL.translate(-0.46, 1.72, 0);
  parts.push(connL);
  const armR = new THREE.CylinderGeometry(0.19, 0.21, 1.25, 6);
  armR.translate(0.72, 2.65, 0);
  parts.push(armR);
  const connR = new THREE.CylinderGeometry(0.17, 0.17, 0.62, 6);
  connR.rotateZ(Math.PI / 2);
  connR.translate(0.42, 2.12, 0);
  parts.push(connR);
  return mergeGeometries(parts);
}

function makePineFoliageGeometry() {
  const parts = [];
  const c1 = new THREE.ConeGeometry(2.3, 3.3, 7);
  c1.translate(0, 4.2, 0);
  parts.push(c1);
  const c2 = new THREE.ConeGeometry(1.75, 2.9, 7);
  c2.translate(0, 6.0, 0);
  parts.push(c2);
  const c3 = new THREE.ConeGeometry(1.2, 2.5, 7);
  c3.translate(0, 7.7, 0);
  parts.push(c3);
  return mergeGeometries(parts);
}

export class World {
  constructor(scene, renderer, track, collectedIds = []) {
    this.scene = scene;
    this.renderer = renderer;
    this.track = track;
    this.collectedIds = new Set(collectedIds);
    this.time = 0;
    this.flags = [];
    this.balloons = [];
    this.clouds = [];
    this.gondolas = [];
    this.collectibles = [];

    this.buildSkyAndLights();
    this.buildTerrain();
    this.buildMountains();
    this.buildClouds();
    this.buildFestival();
    this.buildTown();
    this.buildBillboards();
    this.buildChevrons();
    this.buildVegetation();
    this.buildCollectibles();
  }

  buildSkyAndLights() {
    const scene = this.scene;
    scene.fog = new THREE.Fog(0xf0b184, 190, 800);

    this.skyUniforms = {
      topColor: { value: new THREE.Color('#1c4d9e') },
      midColor: { value: new THREE.Color('#6f8fd0') },
      horizonColor: { value: new THREE.Color('#ffb36b') },
      bottomColor: { value: new THREE.Color('#f6c08a') },
      sunColor: { value: new THREE.Color('#fff0c8') },
      sunDirection: { value: SUN_DIR.clone() },
    };
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPosition;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPosition = wp.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        uniform vec3 bottomColor;
        uniform vec3 sunColor;
        uniform vec3 sunDirection;
        varying vec3 vWorldPosition;
        void main() {
          vec3 dir = normalize(vWorldPosition - cameraPosition);
          float h = dir.y;
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
          col = mix(col, topColor, smoothstep(0.18, 0.72, h));
          col = mix(col, bottomColor, smoothstep(0.0, -0.18, h));
          float sd = max(dot(dir, normalize(sunDirection)), 0.0);
          col += sunColor * pow(sd, 900.0) * 4.0;
          col += sunColor * pow(sd, 26.0) * 0.55;
          col += vec3(1.0, 0.55, 0.3) * pow(sd, 5.0) * 0.18;
          // Soft stylised cloud bands near the horizon.
          float band = sin(dir.x * 11.0 + dir.z * 5.0 + sin(dir.z * 9.0) * 1.5);
          float cloud = smoothstep(0.72, 0.98, band) * smoothstep(0.02, 0.12, h) * (1.0 - smoothstep(0.16, 0.34, h));
          col = mix(col, vec3(1.0, 0.86, 0.76), cloud * 0.35);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(950, 32, 18), skyMat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    scene.add(this.sky);

    // Sun glow sprite.
    const sunSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: getGlowTexture(),
        color: 0xffd9a0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.85,
        fog: false,
      })
    );
    sunSprite.scale.set(340, 340, 1);
    this.sunSprite = sunSprite;
    scene.add(sunSprite);

    // Lights.
    this.hemi = new THREE.HemisphereLight(0xa9c8ff, 0xb07a4a, 1.0);
    scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffd2a1, 2.9);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 260;
    this.sun.shadow.camera.left = -42;
    this.sun.shadow.camera.right = 42;
    this.sun.shadow.camera.top = 42;
    this.sun.shadow.camera.bottom = -42;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.035;
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.sun.position.copy(SUN_DIR).multiplyScalar(120);
    this.sun.target.position.set(0, 0, 0);

    // Procedural environment map for car paint reflections.
    const envTex = makeCanvas(512, 256, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1d4a9c');
      grad.addColorStop(0.42, '#7b9bda');
      grad.addColorStop(0.52, '#ffc27a');
      grad.addColorStop(0.6, '#e69a63');
      grad.addColorStop(1, '#4d3527');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const sun = g.createRadialGradient(w * 0.24, h * 0.44, 2, w * 0.24, h * 0.44, 70);
      sun.addColorStop(0, 'rgba(255,250,230,1)');
      sun.addColorStop(0.25, 'rgba(255,220,160,0.9)');
      sun.addColorStop(1, 'rgba(255,200,140,0)');
      g.fillStyle = sun;
      g.fillRect(0, 0, w, h);
      // A couple of bright horizon strips for nice highlights.
      g.fillStyle = 'rgba(255,240,220,0.35)';
      g.fillRect(0, h * 0.5, w, 4);
    });
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envMap = pmrem.fromEquirectangular(envTex).texture;
    scene.environment = this.envMap;
    scene.environmentIntensity = 0.62;
    envTex.dispose();
    pmrem.dispose();
  }

  buildTerrain() {
    const size = 1000;
    const seg = 150;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const sand = new THREE.Color('#c98f56');
    const dryGrass = new THREE.Color('#9c9a55');
    const redSoil = new THREE.Color('#b5633f');
    const green = new THREE.Color('#6f8f4a');
    const rock = new THREE.Color('#7d6a5e');
    const snow = new THREE.Color('#f4efe6');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const n1 = 0.5 + 0.5 * Math.sin(x * 0.021 + 1.7) * Math.cos(z * 0.019 - 0.6);
      const n2 = 0.5 + 0.5 * Math.sin(x * 0.047 - z * 0.033 + 2.1);
      tmp.copy(sand).lerp(dryGrass, smoothstep(0.3, 0.78, n1) * 0.72);
      tmp.lerp(redSoil, smoothstep(0.52, 0.92, n2) * 0.58);
      const dF = Math.hypot(x - FESTIVAL.x, z - FESTIVAL.z);
      tmp.lerp(green, (1 - smoothstep(42, 130, dF)) * 0.4);
      if (h > 13) tmp.lerp(rock, smoothstep(13, 34, h) * 0.85);
      if (h > 46) tmp.lerp(snow, smoothstep(46, 74, h) * 0.92);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 1,
      metalness: 0,
    });
    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    this.scene.add(terrain);
    this.terrain = terrain;
  }

  buildMountains() {
    const rng = mulberry32(99);
    const colors = ['#7a5a66', '#8a6468', '#6d5568', '#80606a', '#735a6e'];
    const defs = [
      [-560, -380, 190, 170],
      [-330, -620, 170, 150],
      [-40, -680, 210, 185],
      [280, -640, 180, 155],
      [560, -420, 200, 165],
      [680, -80, 170, 140],
      [640, 300, 180, 145],
      [-650, -80, 180, 150],
      [-620, 300, 170, 135],
      [120, -760, 150, 125],
    ];
    for (const [x, z, r, h] of defs) {
      const col = colors[Math.floor(rng() * colors.length)];
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 1, flatShading: true });
      const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6 + Math.floor(rng() * 2)), mat);
      m.position.set(x, h / 2 - 8, z);
      m.rotation.y = rng() * Math.PI;
      this.scene.add(m);
      if (h > 140) {
        const capMat = new THREE.MeshStandardMaterial({ color: '#f1e7de', roughness: 0.95, flatShading: true });
        const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.24, h * 0.24, 6), capMat);
        cap.position.set(x, h - 8 - h * 0.12 + 1, z);
        cap.rotation.y = m.rotation.y;
        this.scene.add(cap);
      }
    }
  }

  buildClouds() {
    const rng = mulberry32(404);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe2c8,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      fog: false,
    });
    const geo = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < 11; i++) {
      const g = new THREE.Group();
      const parts = 3 + Math.floor(rng() * 3);
      for (let k = 0; k < parts; k++) {
        const m = new THREE.Mesh(geo, mat);
        m.position.set((k - parts / 2) * 16 + rng() * 8, rng() * 4, rng() * 10);
        m.scale.set(16 + rng() * 16, 4 + rng() * 3.5, 9 + rng() * 8);
        g.add(m);
      }
      const ang = rng() * Math.PI * 2;
      const rad = 260 + rng() * 380;
      g.position.set(Math.cos(ang) * rad, 95 + rng() * 75, Math.sin(ang) * rad);
      g.userData.speed = 0.8 + rng() * 1.4;
      this.scene.add(g);
      this.clouds.push(g);
    }
  }

  buildFestival() {
    const scene = this.scene;
    const FH = FESTIVAL_HEIGHT;
    const fx = FESTIVAL.x;
    const fz = FESTIVAL.z;

    // Plaza floor.
    const plazaTex = makePlazaTexture();
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(43, 64),
      new THREE.MeshStandardMaterial({ map: plazaTex, roughness: 0.92, metalness: 0.02 })
    );
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(fx, FH + 0.045, fz);
    plaza.receiveShadow = true;
    scene.add(plaza);

    const metal = new THREE.MeshStandardMaterial({ color: 0x1b1d26, metalness: 0.72, roughness: 0.36 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x111218, roughness: 0.55, metalness: 0.35 });

    // --- Main stage ---------------------------------------------------------
    const stage = new THREE.Group();
    stage.position.set(18, FH, 46);
    const platform = new THREE.Mesh(new THREE.BoxGeometry(31, 1.3, 13), dark);
    platform.position.set(0, 0.65, 0);
    platform.receiveShadow = true;
    platform.castShadow = true;
    stage.add(platform);
    for (let i = 0; i < 3; i++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(12 - i * 1.6, 0.32, 1.0), dark);
      step.position.set(0, 0.16 + i * 0.32, 6.8 + (2 - i) * 0.9);
      stage.add(step);
    }
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(31, 10.5, 1.2), metal);
    backWall.position.set(0, 6.2, -6.2);
    backWall.castShadow = true;
    stage.add(backWall);
    for (const side of [-1, 1]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.0, 12.2, 1.0), metal);
      tower.position.set(side * 15.2, 6.1, -5.4);
      tower.castShadow = true;
      stage.add(tower);
      const speaker = new THREE.Mesh(new THREE.BoxGeometry(2.6, 5.0, 2.2), dark);
      speaker.position.set(side * 12.8, 3.8, -4.6);
      speaker.castShadow = true;
      stage.add(speaker);
      for (let k = 0; k < 3; k++) {
        const cone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.55, 0.55, 0.16, 14),
          new THREE.MeshStandardMaterial({ color: 0x2a2c36, roughness: 0.5, metalness: 0.4 })
        );
        cone.rotation.x = Math.PI / 2;
        cone.position.set(side * 12.8, 2.3 + k * 1.35, -3.45);
        stage.add(cone);
      }
    }
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(31.4, 1.1, 1.1), metal);
    topBeam.position.set(0, 12.2, -5.4);
    stage.add(topBeam);
    // LED screen.
    const screenTex = makeStageScreenTexture();
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(21, 7.9),
      new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false })
    );
    screen.position.set(0, 7.1, -5.55);
    stage.add(screen);
    // Screen frame.
    for (const [w, h, x, y] of [
      [22.2, 0.35, 0, 11.15],
      [22.2, 0.35, 0, 3.05],
      [0.35, 8.4, -11.1, 7.1],
      [0.35, 8.4, 11.1, 7.1],
    ]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.3), dark);
      bar.position.set(x, y, -5.45);
      stage.add(bar);
    }
    // Stage lights along the top.
    const lightColors = [0x00e5ff, 0xff7a1a, 0xff3b8d, 0xb6ff3b, 0xffe066];
    for (let i = 0; i < 11; i++) {
      const c = lightColors[i % lightColors.length];
      const bulb = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.28, 0.4),
        new THREE.MeshBasicMaterial({ color: c, toneMapped: false })
      );
      bulb.position.set(-13 + i * 2.6, 11.55, -4.75);
      stage.add(bulb);
    }
    // Light beams.
    const beamMatCyan = new THREE.MeshBasicMaterial({
      color: 0x4fe8ff,
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const beamMatOrange = new THREE.MeshBasicMaterial({
      color: 0xffa24a,
      transparent: true,
      opacity: 0.11,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    for (const [x, mat, tilt] of [
      [-12, beamMatCyan, -0.35],
      [12, beamMatOrange, 0.35],
      [-5, beamMatOrange, -0.15],
      [5, beamMatCyan, 0.15],
    ]) {
      const beam = new THREE.Mesh(new THREE.ConeGeometry(3.6, 22, 18, 1, true), mat);
      beam.position.set(x, 10.5, 2.5);
      beam.rotation.x = -0.95;
      beam.rotation.z = tilt;
      stage.add(beam);
    }
    scene.add(stage);

    // --- Showcase turntable -------------------------------------------------
    const turntable = new THREE.Mesh(
      new THREE.CylinderGeometry(5.3, 5.6, 0.18, 48),
      new THREE.MeshStandardMaterial({ color: 0x171922, metalness: 0.65, roughness: 0.28 })
    );
    turntable.position.set(SHOWCASE.x, FH + 0.09, SHOWCASE.z);
    turntable.receiveShadow = true;
    scene.add(turntable);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(5.32, 0.075, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x35e6ff, toneMapped: false })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(SHOWCASE.x, FH + 0.2, SHOWCASE.z);
    scene.add(ring);
    this.turntableRing = ring;

    // --- Ferris wheel -------------------------------------------------------
    const wheelGroup = new THREE.Group();
    const wheelX = -38;
    const wheelZ = 50;
    const hubY = FH + 19;
    wheelGroup.position.set(wheelX, hubY, wheelZ);
    const whiteMetal = new THREE.MeshStandardMaterial({ color: 0xf1ede6, metalness: 0.5, roughness: 0.35 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(15, 0.36, 8, 48), whiteMetal);
    wheelGroup.add(rim);
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.16, 6, 40), whiteMetal);
    wheelGroup.add(rim2);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 15, 6), whiteMetal);
      spoke.rotation.z = a;
      spoke.position.set(-Math.sin(a) * 7.5, Math.cos(a) * 7.5, 0);
      wheelGroup.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 1.4, 16), metal);
    hub.rotation.x = Math.PI / 2;
    wheelGroup.add(hub);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe6a8, toneMapped: false });
    const bulbGeo = new THREE.SphereGeometry(0.18, 6, 6);
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const b = new THREE.Mesh(bulbGeo, bulbMat);
      b.position.set(Math.cos(a) * 15.55, Math.sin(a) * 15.55, 0.25);
      wheelGroup.add(b);
    }
    const gondolaColors = [0xff7a1a, 0x00c2ff, 0xff3b8d, 0xb6ff3b, 0xffd166, 0x9b5de5];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const g = new THREE.Group();
      g.position.set(Math.cos(a) * 15, Math.sin(a) * 15, 0.9);
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 1.7, 2.1),
        new THREE.MeshStandardMaterial({ color: gondolaColors[k % gondolaColors.length], roughness: 0.5, metalness: 0.25 })
      );
      body.position.y = -1.5;
      g.add(body);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.9, 4), whiteMetal);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = -0.25;
      g.add(roof);
      const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.0, 5), metal);
      hanger.position.y = 0.1;
      g.add(hanger);
      wheelGroup.add(g);
      this.gondolas.push(g);
    }
    scene.add(wheelGroup);
    this.ferrisWheel = wheelGroup;
    // A-frame supports.
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.46, 20.4, 8), whiteMetal);
      leg.position.set(wheelX + side * 3.5, FH + 9.5, wheelZ);
      leg.rotation.z = side * 0.353;
      leg.castShadow = true;
      scene.add(leg);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 0.35), whiteMetal);
    cross.position.set(wheelX, FH + 5.2, wheelZ);
    scene.add(cross);

    // --- Tents --------------------------------------------------------------
    const tentDefs = [
      [52, 58, 0xff7a1a],
      [62, 74, 0x00c2ff],
      [-10, 88, 0xffd166],
    ];
    for (const [x, z, color] of tentDefs) {
      const tent = new THREE.Group();
      tent.position.set(x, FH, z);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(4.6, 3.3, 4),
        new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0.05 })
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 4.6;
      roof.castShadow = true;
      tent.add(roof);
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(6.6, 0.35, 6.6),
        new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.7 })
      );
      trim.position.y = 2.95;
      tent.add(trim);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.0, 6), metal);
          leg.position.set(sx * 3.1, 1.5, sz * 3.1);
          tent.add(leg);
        }
      }
      const table = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.9, 1.4), dark);
      table.position.set(0, 0.45, 0);
      tent.add(table);
      scene.add(tent);
    }

    // --- Flags around the plaza --------------------------------------------
    const flagColors = ['#ff7a1a', '#00c2ff', '#ff3b8d', '#b6ff3b', '#ffd166', '#9b5de5'];
    const flagLabels = ['HR', '26', 'HR', 'GO', 'HR', '26'];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.25;
      const x = fx + Math.cos(a) * 40.5;
      const z = fz + Math.sin(a) * 40.5;
      if (z < 54 && x > -2 && x < 38) continue; // keep the stage front clear
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 7.2, 6), metal);
      pole.position.set(x, FH + 3.6, z);
      scene.add(pole);
      const tex = makeFlagTexture(flagColors[i % flagColors.length], flagLabels[i % flagLabels.length]);
      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.5),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })
      );
      flag.position.set(x + 1.35, FH + 6.2, z);
      flag.userData.phase = i * 0.7;
      flag.userData.baseX = x + 1.35;
      scene.add(flag);
      this.flags.push(flag);
    }

    // --- String lights ------------------------------------------------------
    const lightPoles = [
      [48, 62],
      [-12, 62],
    ];
    for (const [px, pz] of lightPoles) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 9.5, 6), metal);
      pole.position.set(px, FH + 4.75, pz);
      scene.add(pole);
    }
    const stringDefs = [
      [new THREE.Vector3(18 - 14.5, FH + 11.6, 41.5), new THREE.Vector3(48, FH + 9.3, 62)],
      [new THREE.Vector3(18 + 14.5, FH + 11.6, 41.5), new THREE.Vector3(-12, FH + 9.3, 62)],
    ];
    for (const [a, b] of stringDefs) {
      const pts = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const p = a.clone().lerp(b, t);
        p.y -= Math.sin(t * Math.PI) * 2.2;
        pts.push(p);
        if (i > 0 && i < 16) {
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 6, 6), bulbMat);
          bulb.position.copy(p);
          scene.add(bulb);
        }
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      scene.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x2a2a30 })));
    }

    // --- Parked display cars ------------------------------------------------
    const parked = [
      { carId: 'falcon', color: '#ffb703', x: 45, z: 82, rot: -0.6 },
      { carId: 'volt', color: '#9b5de5', x: 51, z: 86, rot: -0.6 },
    ];
    for (const p of parked) {
      const c = buildCar({ carId: p.carId, color: p.color });
      c.root.position.set(p.x, FH + 0.03, p.z);
      c.root.rotation.y = p.rot;
      c.setHeadlights(false);
      scene.add(c.root);
    }

    // --- Hot air balloons ---------------------------------------------------
    const balloonDefs = [
      { x: 78, y: 58, z: -72, color: '#ff7a1a', accent: '#ffd166', scale: 1.25 },
      { x: -135, y: 74, z: -155, color: '#00c2ff', accent: '#ff3b8d', scale: 1.1 },
      { x: 155, y: 50, z: -35, color: '#b6ff3b', accent: '#7c3aed', scale: 0.95 },
    ];
    for (const d of balloonDefs) {
      const g = new THREE.Group();
      const env = new THREE.Mesh(
        new THREE.SphereGeometry(5, 18, 14),
        new THREE.MeshStandardMaterial({ color: d.color, roughness: 0.62, metalness: 0.05 })
      );
      env.scale.set(1, 1.25, 1);
      g.add(env);
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(4.85, 0.42, 8, 24),
        new THREE.MeshStandardMaterial({ color: d.accent, roughness: 0.55 })
      );
      band.rotation.x = Math.PI / 2;
      band.position.y = -0.4;
      g.add(band);
      const band2 = band.clone();
      band2.position.y = 2.2;
      band2.scale.setScalar(0.82);
      g.add(band2);
      const basket = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 1.3, 1.7),
        new THREE.MeshStandardMaterial({ color: 0x6b4428, roughness: 0.9 })
      );
      basket.position.y = -8.2;
      g.add(basket);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.6, 4), dark);
          rope.position.set(sx * 0.65, -6.5, sz * 0.65);
          rope.rotation.z = sx * 0.14;
          rope.rotation.x = sz * -0.14;
          g.add(rope);
        }
      }
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: getGlowTexture(),
          color: 0xffb347,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
          opacity: 0.8,
        })
      );
      glow.scale.set(4, 4, 1);
      glow.position.y = -6.8;
      g.add(glow);
      g.position.set(d.x, d.y, d.z);
      g.scale.setScalar(d.scale);
      g.userData = { baseY: d.y, phase: Math.random() * 6, baseX: d.x, baseZ: d.z };
      scene.add(g);
      this.balloons.push(g);
    }
  }

  buildTown() {
    const scene = this.scene;
    const palette = ['#e9c46a', '#f4a261', '#e76f51', '#2a9d8f', '#f1faee', '#ffb4a2', '#84a98c', '#f6bd60'];
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xb5482f, roughness: 0.85 });
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x5a3520, roughness: 0.8 });
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xffd27a,
      emissive: 0xffb347,
      emissiveIntensity: 1.4,
      roughness: 0.4,
    });
    const rng = mulberry32(303);
    const houses = [
      [-16, -6, 7, 5, 6],
      [0, -11, 8, 6, 6.5],
      [16, -6, 7, 4.6, 6],
      [-19, 10, 6.5, 5.2, 6],
      [19, 10, 7, 4.8, 6.5],
      [-8, 17, 6, 4.2, 5.5],
      [8, 17, 6.5, 5.4, 5.5],
      [-29, 1, 6, 4.4, 5.5],
      [29, 1, 6, 4.8, 5.5],
    ];
    houses.forEach(([ox, oz, w, h, d], idx) => {
      const x = TOWN.x + ox;
      const z = TOWN.z + oz;
      const y = terrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = Math.atan2(TOWN.x - x, TOWN.z - z) + (rng() - 0.5) * 0.25;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: palette[idx % palette.length], roughness: 0.88 })
      );
      body.position.y = h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.74, 2.7, 4), roofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = h + 1.35;
      roof.castShadow = true;
      g.add(roof);
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.25, 0.12), doorMat);
      door.position.set(0, 1.12, d / 2 + 0.04);
      g.add(door);
      for (const sx of [-1, 1]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.1), winMat);
        win.position.set(sx * w * 0.29, h * 0.62, d / 2 + 0.04);
        g.add(win);
      }
      // Small awning over the door.
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.12, 1.0),
        new THREE.MeshStandardMaterial({ color: idx % 2 ? '#2a9d8f' : '#e76f51', roughness: 0.7 })
      );
      awning.position.set(0, 2.55, d / 2 + 0.5);
      awning.rotation.x = 0.18;
      g.add(awning);
      scene.add(g);
    });

    // Church tower on the north side of town.
    const cx = TOWN.x;
    const cz = TOWN.z - 24;
    const cy = terrainHeight(cx, cz);
    const tower = new THREE.Group();
    tower.position.set(cx, cy, cz);
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 13, 5.2),
      new THREE.MeshStandardMaterial({ color: '#f1e3c6', roughness: 0.9 })
    );
    base.position.y = 6.5;
    base.castShadow = true;
    tower.add(base);
    const dome = new THREE.Mesh(new THREE.ConeGeometry(4.1, 4.6, 4), roofMat);
    dome.rotation.y = Math.PI / 4;
    dome.position.y = 15.3;
    tower.add(dome);
    const clock = new THREE.Mesh(
      new THREE.CylinderGeometry(1.25, 1.25, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe0a0, emissiveIntensity: 0.8 })
    );
    clock.rotation.x = Math.PI / 2;
    clock.position.set(0, 10.2, 2.66);
    tower.add(clock);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.2, 0.16), doorMat);
    door.position.set(0, 1.6, 2.66);
    tower.add(door);
    scene.add(tower);

    // Cobbled plaza.
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(7.5, 32),
      new THREE.MeshStandardMaterial({ color: 0xc9a27c, roughness: 0.95 })
    );
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(TOWN.x, terrainHeight(TOWN.x, TOWN.z) + 0.06, TOWN.z);
    scene.add(plaza);
  }

  buildBillboards() {
    const defs = [
      [0.135, 1, 'HORIZON RUSH', 'المهرجان يبدأ الآن', '#3b0a64', '#ff5a2a', '#ffd166'],
      [0.4, -1, 'RADIO HORIZON', '98.5 • أفضل مزيج موسيقي', '#062c4a', '#0ea5e9', '#ff5fa2'],
      [0.66, 1, 'VOLCÁN TOURS', 'اكتشف قمة البركان', '#7a1f0a', '#f59e0b', '#fff3c4'],
      [0.88, -1, 'VISITA MÉXICO', 'أهلاً بك في أرض المهرجان', '#0f5132', '#2a9d8f', '#ffe066'],
    ];
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a2c34, metalness: 0.6, roughness: 0.45 });
    for (const [frac, side, title, sub, c1, c2, accent] of defs) {
      const s = this.track.sampleAt(this.track.length * frac);
      const lat = side * 16.5;
      const x = s.x + s.nx * lat;
      const z = s.z + s.nz * lat;
      const y = terrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);
      // Face the road.
      const fx = -side * s.nx;
      const fz = -side * s.nz;
      g.rotation.y = Math.atan2(fx, fz);
      for (const px of [-3.6, 3.6]) {
        const pole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6.6, 0.3), poleMat);
        pole.position.set(px, 3.3, 0);
        g.add(pole);
      }
      const board = new THREE.Mesh(
        new THREE.PlaneGeometry(10.4, 4.3),
        new THREE.MeshBasicMaterial({ map: makeBillboardTexture(title, sub, c1, c2, accent), toneMapped: false })
      );
      board.position.set(0, 7.2, 0.18);
      g.add(board);
      const back = new THREE.Mesh(new THREE.BoxGeometry(10.6, 4.5, 0.25), poleMat);
      back.position.set(0, 7.2, 0);
      g.add(back);
      this.scene.add(g);
    }
  }

  buildChevrons() {
    const samples = this.track.samples;
    const N = this.track.N;
    const picked = [];
    for (let i = 0; i < N; i += 8) {
      const c = Math.abs(samples[i].curvature);
      if (c < 0.011) continue;
      if (picked.some((p) => Math.min(Math.abs(p - i), N - Math.abs(p - i)) < 34)) continue;
      picked.push(i);
    }
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2a2c34, metalness: 0.5, roughness: 0.5 });
    for (const i of picked.slice(0, 12)) {
      const s = samples[i];
      const dir = s.curvature > 0 ? 1 : -1;
      const lat = -dir * (8.0 + 3.2);
      const x = s.x + s.nx * lat;
      const z = s.z + s.nz * lat;
      const y = terrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);
      // Face oncoming traffic.
      g.rotation.y = Math.atan2(-s.tx, -s.tz);
      for (const px of [-1.1, 1.1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.6, 6), poleMat);
        pole.position.set(px, 1.3, 0);
        g.add(pole);
      }
      const board = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 1.7),
        new THREE.MeshBasicMaterial({ map: makeChevronTexture(dir), toneMapped: false, side: THREE.DoubleSide })
      );
      board.position.set(0, 2.9, 0.06);
      g.add(board);
      this.scene.add(g);
    }
  }

  scatter(count, opts) {
    const rng = mulberry32(opts.seed);
    const out = [];
    let tries = 0;
    const maxTries = count * 60;
    while (out.length < count && tries < maxTries) {
      tries++;
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng()) * opts.radius;
      const x = (opts.cx || 0) + Math.cos(a) * r;
      const z = (opts.cz || 0) + Math.sin(a) * r;
      const dr = this.track.distanceToRoad(x, z);
      if (dr < opts.minRoad) continue;
      if (opts.maxRoad && dr > opts.maxRoad) continue;
      if (Math.hypot(x - FESTIVAL.x, z - FESTIVAL.z) < 46) continue;
      if (Math.hypot(x - TOWN.x, z - TOWN.z) < 36) continue;
      const h = terrainHeight(x, z);
      if (h > opts.maxH) continue;
      if (opts.minH && h < opts.minH) continue;
      const hx = terrainHeight(x + 2.5, z) - h;
      const hz = terrainHeight(x, z + 2.5) - h;
      if (Math.hypot(hx, hz) > opts.maxSlope) continue;
      out.push({
        x,
        z,
        y: h,
        rot: rng() * Math.PI * 2,
        scale: lerp(opts.minScale, opts.maxScale, rng()),
        tint: rng(),
      });
    }
    return out;
  }

  makeInstanced(geometry, material, items, opts = {}) {
    const mesh = new THREE.InstancedMesh(geometry, material, items.length);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      dummy.position.set(it.x, it.y + (opts.yOffset || 0), it.z);
      dummy.rotation.set(0, it.rot, 0);
      const s = it.scale;
      dummy.scale.set(s * (opts.sx || 1), s * (opts.sy || 1), s * (opts.sz || 1));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (opts.colorA && opts.colorB) {
        color.copy(opts.colorA).lerp(opts.colorB, it.tint);
        mesh.setColorAt(i, color);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    return mesh;
  }

  buildVegetation() {
    const palmItems = this.scatter(64, {
      seed: 11, radius: 325, minRoad: 13.5, maxRoad: 62, maxH: 26, maxSlope: 0.35, minScale: 0.85, maxScale: 1.35,
    });
    const palmTrunkMat = new THREE.MeshStandardMaterial({ color: 0x8a5a3b, roughness: 0.95 });
    const palmCrownMat = new THREE.MeshStandardMaterial({ color: 0x3f8f4f, roughness: 0.85, flatShading: true });
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.4, 6.5, 6);
    trunkGeo.translate(0, 3.25, 0);
    const crownGeo = makePalmCrownGeometry();
    this.makeInstanced(trunkGeo, palmTrunkMat, palmItems);
    this.makeInstanced(crownGeo, palmCrownMat, palmItems);

    const cactusItems = this.scatter(95, {
      seed: 23, radius: 320, minRoad: 13.5, maxH: 32, maxSlope: 0.4, minScale: 0.7, maxScale: 1.45,
    });
    const cactusMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });
    this.makeInstanced(makeCactusGeometry(), cactusMat, cactusItems, {
      colorA: new THREE.Color('#3f7d4a'),
      colorB: new THREE.Color('#6a9a4f'),
    });

    const rockItems = this.scatter(150, {
      seed: 37, radius: 345, minRoad: 12.5, maxH: 62, maxSlope: 0.7, minScale: 0.55, maxScale: 2.1,
    });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    this.makeInstanced(new THREE.DodecahedronGeometry(1, 0), rockMat, rockItems, {
      colorA: new THREE.Color('#7d6a5e'),
      colorB: new THREE.Color('#b08a70'),
      sy: 0.72,
    });

    const bushItems = this.scatter(170, {
      seed: 53, radius: 330, minRoad: 12.5, maxH: 30, maxSlope: 0.4, minScale: 0.7, maxScale: 1.7,
    });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
    this.makeInstanced(new THREE.IcosahedronGeometry(1, 0), bushMat, bushItems, {
      colorA: new THREE.Color('#7d8f4e'),
      colorB: new THREE.Color('#b09a55'),
      sy: 0.62,
    });

    const pineItems = this.scatter(95, {
      seed: 71, radius: 350, minRoad: 16, maxH: 44, minH: 3, maxSlope: 0.5, minScale: 0.8, maxScale: 1.55,
    });
    const pineTrunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a35, roughness: 0.95 });
    const pineLeafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true });
    const pineTrunkGeo = new THREE.CylinderGeometry(0.3, 0.46, 3.6, 6);
    pineTrunkGeo.translate(0, 1.8, 0);
    this.makeInstanced(pineTrunkGeo, pineTrunkMat, pineItems);
    this.makeInstanced(makePineFoliageGeometry(), pineLeafMat, pineItems, {
      colorA: new THREE.Color('#2f5d45'),
      colorB: new THREE.Color('#5c7a45'),
    });
  }

  buildCollectibles() {
    const fracs = [0.055, 0.12, 0.19, 0.27, 0.35, 0.43, 0.51, 0.59, 0.67, 0.75, 0.83, 0.91];
    const tex = makeXpTexture();
    const geo = new THREE.PlaneGeometry(2.5, 2.5);
    for (let i = 0; i < fracs.length; i++) {
      const s = this.track.sampleAt(this.track.length * fracs[i]);
      const lat = (i % 2 === 0 ? 1 : -1) * 9.9;
      const x = s.x + s.nx * lat;
      const z = s.z + s.nz * lat;
      const baseY = terrainHeight(x, z) + 2.3;
      const g = new THREE.Group();
      g.position.set(x, baseY, z);
      const board = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false, transparent: true })
      );
      g.add(board);
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: getGlowTexture(),
          color: 0xb56bff,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          transparent: true,
          opacity: 0.75,
        })
      );
      glow.scale.set(5.2, 5.2, 1);
      glow.position.z = -0.1;
      g.add(glow);
      const id = `xp-${i}`;
      const collected = this.collectedIds.has(id);
      g.visible = !collected;
      this.scene.add(g);
      this.collectibles.push({ id, group: g, x, z, baseY, phase: i * 0.8, collected });
    }
  }

  update(dt, time, camera, focus) {
    this.time = time;
    // Sky follows the camera so the horizon stays put.
    this.sky.position.copy(camera.position);
    this.sunSprite.position.copy(camera.position).addScaledVector(SUN_DIR, 840);

    // Sun shadow frustum follows the action.
    if (focus) {
      this.sun.target.position.set(focus.x, focus.y, focus.z);
      this.sun.position.copy(this.sun.target.position).addScaledVector(SUN_DIR, 120);
      this.sun.target.updateMatrixWorld();
    }

    // Ferris wheel.
    if (this.ferrisWheel) {
      this.ferrisWheel.rotation.z += dt * 0.16;
      for (const g of this.gondolas) g.rotation.z = -this.ferrisWheel.rotation.z;
    }
    if (this.turntableRing) {
      this.turntableRing.material.color.setHSL(0.53 + Math.sin(time * 0.8) * 0.05, 0.9, 0.6);
    }
    // Flags.
    for (const f of this.flags) {
      f.rotation.y = Math.sin(time * 2.2 + f.userData.phase) * 0.22;
      f.position.x = f.userData.baseX + Math.sin(time * 1.7 + f.userData.phase) * 0.12;
    }
    // Balloons.
    for (const b of this.balloons) {
      const u = b.userData;
      b.position.y = u.baseY + Math.sin(time * 0.35 + u.phase) * 2.2;
      b.position.x = u.baseX + Math.sin(time * 0.12 + u.phase) * 4.5;
      b.position.z = u.baseZ + Math.cos(time * 0.1 + u.phase) * 3.5;
    }
    // Clouds.
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 720) c.position.x = -720;
    }
    // Collectibles.
    for (const c of this.collectibles) {
      if (c.collected) continue;
      c.group.position.y = c.baseY + Math.sin(time * 2.2 + c.phase) * 0.28;
      c.group.rotation.y = time * 1.35 + c.phase;
    }
  }
}
