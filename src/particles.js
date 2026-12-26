import * as THREE from 'three';

// Lightweight CPU particle pool rendered as soft round points.
export class ParticlePool {
  constructor(scene, { max = 220, additive = false } = {}) {
    this.max = max;
    this.cursor = 0;
    this.particles = [];
    for (let i = 0; i < max; i++) {
      this.particles.push({
        alive: false,
        x: 0, y: 0, z: 0,
        vx: 0, vy: 0, vz: 0,
        life: 0, maxLife: 1,
        size: 1, endSize: 1,
        r: 1, g: 1, b: 1,
        alpha: 1,
        gravity: 0, drag: 0,
      });
    }
    this.positions = new Float32Array(max * 3);
    this.colors = new Float32Array(max * 3);
    this.sizes = new Float32Array(max);
    this.alphas = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alphas, 1));
    this.geometry = geo;
    this.material = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 500 } },
      vertexShader: /* glsl */ `
        attribute float size;
        attribute float alpha;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        uniform float uScale;
        void main() {
          vColor = color;
          vAlpha = alpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(size * uScale / max(1.0, -mv.z), 1.0, 220.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          float a = smoothstep(0.5, 0.08, d) * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 8 : 7;
    scene.add(this.points);
  }

  setScale(scale) {
    this.material.uniforms.uScale.value = scale;
  }

  spawn(opts) {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.max;
    p.alive = true;
    p.x = opts.x; p.y = opts.y; p.z = opts.z;
    p.vx = opts.vx || 0; p.vy = opts.vy || 0; p.vz = opts.vz || 0;
    p.maxLife = opts.life || 1;
    p.life = p.maxLife;
    p.size = opts.size || 1;
    p.endSize = opts.endSize ?? p.size * 1.8;
    const c = opts.color || { r: 1, g: 1, b: 1 };
    p.r = c.r; p.g = c.g; p.b = c.b;
    p.alpha = opts.alpha ?? 1;
    p.gravity = opts.gravity ?? 0;
    p.drag = opts.drag ?? 0;
  }

  update(dt) {
    const pos = this.positions;
    const col = this.colors;
    const sizes = this.sizes;
    const alphas = this.alphas;
    for (let i = 0; i < this.max; i++) {
      const p = this.particles[i];
      if (!p.alive) {
        alphas[i] = 0;
        sizes[i] = 0;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.alive = false;
        alphas[i] = 0;
        sizes[i] = 0;
        continue;
      }
      const t = 1 - p.life / p.maxLife;
      p.vy -= p.gravity * dt;
      const drag = Math.exp(-p.drag * dt);
      p.vx *= drag; p.vy *= drag; p.vz *= drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r; col[i * 3 + 1] = p.g; col[i * 3 + 2] = p.b;
      sizes[i] = p.size + (p.endSize - p.size) * t;
      alphas[i] = p.alpha * Math.sin(Math.min(1, t * 1.15) * Math.PI) ** 0.6;
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.attributes.size.needsUpdate = true;
    this.geometry.attributes.alpha.needsUpdate = true;
  }
}
