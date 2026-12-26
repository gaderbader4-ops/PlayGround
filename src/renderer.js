// WebGL2 voxel renderer: sun shadow map -> HDR sky/terrain -> screen-space water -> bloom -> cinematic composite.
import * as S from './shaders.js';
import {
  mat4, mat4Perspective, mat4LookAt, mat4Multiply, mat4Ortho, mat4FromEuler, mat4Identity,
  clamp, lerp, smoothstep, vec3,
} from './math.js';
import { CH, WH } from './worldgen.js';
import { FACES, buildChunkGeometry as buildGeometry } from './mesher.js';
import { ATLAS_TILES, TILE_PX } from './atlas.js';
import { BLOCKS } from './blocks.js';

export const PRESETS = {
  fancy: { shadowSize: 2048, shadowHalf: 52, cloudOctaves: 5, bloomIterations: 2, fxaa: true, fireflies: 160, renderDist: 6 },
  balanced: { shadowSize: 1024, shadowHalf: 38, cloudOctaves: 4, bloomIterations: 2, fxaa: true, fireflies: 100, renderDist: 4 },
  performance: { shadowSize: 1024, shadowHalf: 28, cloudOctaves: 2, bloomIterations: 1, fxaa: false, fireflies: 55, renderDist: 3 },
};

const ATTRS = {
  terrain: [[0, 3, 0], [1, 3, 12], [2, 2, 24], [3, 1, 32], [4, 1, 36], [5, 1, 40]],
  water: [[0, 3, 0], [1, 1, 12]],
  particle: [[0, 3, 0], [1, 3, 12], [2, 3, 24]],
};

function compile(gl, type, src, name) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`Shader compile failed (${name}): ${log}`);
  }
  return sh;
}

function makeProgram(gl, vsSrc, fsSrc, name) {
  const vs = compile(gl, gl.VERTEX_SHADER, vsSrc, name + '.vs');
  const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc, name + '.fs');
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs); gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link failed (${name}): ${gl.getProgramInfoLog(program)}`);
  }
  const u = {};
  const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(program, i);
    if (!info) continue;
    const key = info.name.replace(/\[0\]$/, '');
    u[key] = gl.getUniformLocation(program, info.name);
  }
  return { name, program, u };
}

function extractPlanes(m) {
  const row = (i) => [m[i], m[4 + i], m[8 + i], m[12 + i]];
  const r0 = row(0), r1 = row(1), r2 = row(2), r3 = row(3);
  const planes = [
    [r3[0] + r0[0], r3[1] + r0[1], r3[2] + r0[2], r3[3] + r0[3]],
    [r3[0] - r0[0], r3[1] - r0[1], r3[2] - r0[2], r3[3] - r0[3]],
    [r3[0] + r1[0], r3[1] + r1[1], r3[2] + r1[2], r3[3] + r1[3]],
    [r3[0] - r1[0], r3[1] - r1[1], r3[2] - r1[2], r3[3] - r1[3]],
    [r3[0] + r2[0], r3[1] + r2[1], r3[2] + r2[2], r3[3] + r2[3]],
    [r3[0] - r2[0], r3[1] - r2[1], r3[2] - r2[2], r3[3] - r2[3]],
  ];
  for (const p of planes) {
    const l = Math.hypot(p[0], p[1], p[2]) || 1;
    p[0] /= l; p[1] /= l; p[2] /= l; p[3] /= l;
  }
  return planes;
}

function boxInFrustum(planes, minX, minY, minZ, maxX, maxY, maxZ) {
  for (const p of planes) {
    const x = p[0] > 0 ? maxX : minX;
    const y = p[1] > 0 ? maxY : minY;
    const z = p[2] > 0 ? maxZ : minZ;
    if (p[0] * x + p[1] * y + p[2] * z + p[3] < 0) return false;
  }
  return true;
}

export class Renderer {
  constructor(canvas, atlasCanvas) {
    this.canvas = canvas;
    this.atlasCanvas = atlasCanvas;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 is not available on this device.');
    this.gl = gl;
    this.hdr = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    this.presetName = 'fancy';
    this.preset = PRESETS.fancy;
    this.width = 0; this.height = 0;
    this.fireflyBase = new Float32Array(160 * 4);
    for (let i = 0; i < 160; i++) this.respawnFirefly(i, [0, 40, 0], true);
    this.init();
  }

  init() {
    const gl = this.gl;
    const fs = S.FULLSCREEN_VS;
    this.programs = {
      sky: makeProgram(gl, fs, S.SKY_FS, 'sky'),
      depth: makeProgram(gl, S.DEPTH_VS, S.DEPTH_FS, 'depth'),
      terrain: makeProgram(gl, S.TERRAIN_VS, S.TERRAIN_FS, 'terrain'),
      water: makeProgram(gl, S.WATER_VS, S.WATER_FS, 'water'),
      copy: makeProgram(gl, fs, S.COPY_FS, 'copy'),
      bright: makeProgram(gl, fs, S.BRIGHT_FS, 'bright'),
      blur: makeProgram(gl, fs, S.BLUR_FS, 'blur'),
      composite: makeProgram(gl, fs, S.COMPOSITE_FS, 'composite'),
      hand: makeProgram(gl, S.HAND_VS, S.HAND_FS, 'hand'),
      particle: makeProgram(gl, S.PARTICLE_VS, S.PARTICLE_FS, 'particle'),
      line: makeProgram(gl, S.LINE_VS, S.LINE_FS, 'line'),
      firefly: makeProgram(gl, S.FIREFLY_VS, S.FIREFLY_FS, 'firefly'),
    };

    // Fullscreen triangle.
    this.fsVao = gl.createVertexArray();
    gl.bindVertexArray(this.fsVao);
    const fsBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // Block-selection wireframe cube.
    const e = 0.002, a = 0, b = 1;
    const cube = [];
    const corners = (x, y, z) => [x ? 1 + e : -e, y ? 1 + e : -e, z ? 1 + e : -e];
    for (const axis of [0, 1, 2]) {
      for (const s1 of [a, b]) for (const s2 of [a, b]) {
        const p = [0, 0, 0], q = [0, 0, 0];
        p[axis] = 0; q[axis] = 1;
        const other = [0, 1, 2].filter((i) => i !== axis);
        p[other[0]] = s1; q[other[0]] = s1; p[other[1]] = s2; q[other[1]] = s2;
        cube.push(...corners(...p), ...corners(...q));
      }
    }
    this.lineVao = gl.createVertexArray();
    gl.bindVertexArray(this.lineVao);
    const lineBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cube), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

    // Dynamic particle buffer (cubes: 36 verts * 9 floats).
    this.maxParticles = 220;
    this.particleData = new Float32Array(this.maxParticles * 36 * 9);
    this.particleVao = gl.createVertexArray();
    gl.bindVertexArray(this.particleVao);
    this.particleVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.particleVbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.particleData.byteLength, gl.DYNAMIC_DRAW);
    this.setupAttrs(ATTRS.particle, 9 * 4);

    // Fireflies (points: xyz + phase).
    this.fireflyVao = gl.createVertexArray();
    gl.bindVertexArray(this.fireflyVao);
    this.fireflyVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.fireflyVbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.fireflyBase.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);

    // Held block mesh.
    this.handVao = gl.createVertexArray();
    gl.bindVertexArray(this.handVao);
    this.handVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.handVbo);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 9 * 4, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 9 * 4, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 9 * 4, 24);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 9 * 4, 32);
    this.handBlockId = -1;
    gl.bindVertexArray(null);

    // Texture atlas.
    this.atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.atlasCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.frontFace(gl.CCW);

    this.setQuality('fancy');
    this.setSize(1280, 720);
  }

  setupAttrs(spec, strideBytes) {
    const gl = this.gl;
    for (const [loc, size, offset] of spec) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, strideBytes, offset);
    }
  }

  createTarget(w, h, withDepth) {
    const gl = this.gl;
    const internal = this.hdr ? gl.RGBA16F : gl.RGBA8;
    const type = this.hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, gl.RGBA, type, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    let depthTex = null;
    if (withDepth) {
      depthTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, depthTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
    }
    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) console.warn('Framebuffer incomplete', status, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { fbo, tex, depthTex, w, h };
  }

  destroyTarget(t) {
    if (!t) return;
    const gl = this.gl;
    gl.deleteFramebuffer(t.fbo);
    gl.deleteTexture(t.tex);
    if (t.depthTex) gl.deleteTexture(t.depthTex);
  }

  createShadowTarget(size) {
    const gl = this.gl;
    if (this.shadow) {
      gl.deleteFramebuffer(this.shadow.fbo);
      gl.deleteTexture(this.shadow.tex);
    }
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.shadow = { fbo, tex, size };
  }

  setQuality(name) {
    if (!PRESETS[name]) name = 'balanced';
    this.presetName = name;
    this.preset = PRESETS[name];
    if (!this.shadow || this.shadow.size !== this.preset.shadowSize) this.createShadowTarget(this.preset.shadowSize);
  }

  setSize(w, h) {
    w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h));
    if (w === this.width && h === this.height) return;
    this.width = w; this.height = h;
    this.canvas.width = w; this.canvas.height = h;
    for (const k of ['sceneRT', 'copyRT', 'bloomA', 'bloomB']) if (this[k]) this.destroyTarget(this[k]);
    this.sceneRT = this.createTarget(w, h, true);
    this.copyRT = this.createTarget(w, h, false);
    const bw = Math.max(1, w >> 1), bh = Math.max(1, h >> 1);
    this.bloomA = this.createTarget(bw, bh, false);
    this.bloomB = this.createTarget(bw, bh, false);
  }

  uploadMesh(chunk, key, data, stride, attrSpec) {
    const gl = this.gl;
    const old = chunk[key];
    if (old) {
      if (old.vao) gl.deleteVertexArray(old.vao);
      if (old.vbo) gl.deleteBuffer(old.vbo);
    }
    const count = data.length / stride;
    if (!count) { chunk[key] = { vao: null, vbo: null, count: 0 }; return; }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    this.setupAttrs(attrSpec, stride * 4);
    gl.bindVertexArray(null);
    chunk[key] = { vao, vbo, count };
  }

  syncChunk(world, chunk) {
    const geo = buildGeometry(world, chunk);
    this.uploadMesh(chunk, 'opaque', geo.opaque, 11, ATTRS.terrain);
    this.uploadMesh(chunk, 'water', geo.water, 4, ATTRS.water);
    chunk.meshDirty = false;
  }

  syncDirty(world, budget = 2) {
    let done = 0;
    for (const chunk of world.chunks.values()) {
      if (!chunk.meshDirty) continue;
      this.syncChunk(world, chunk);
      if (++done >= budget) break;
    }
    return done;
  }

  releaseChunk(chunk) {
    const gl = this.gl;
    for (const key of ['opaque', 'water']) {
      const m = chunk[key];
      if (m) { if (m.vao) gl.deleteVertexArray(m.vao); if (m.vbo) gl.deleteBuffer(m.vbo); }
      chunk[key] = null;
    }
    chunk.meshDirty = true;
  }

  respawnFirefly(i, cam, anywhere = false) {
    const a = Math.random() * Math.PI * 2;
    const r = anywhere ? Math.random() * 26 : 5 + Math.random() * 24;
    this.fireflyBase[i * 4] = cam[0] + Math.cos(a) * r;
    this.fireflyBase[i * 4 + 1] = cam[1] + Math.random() * 11 - 4.5;
    this.fireflyBase[i * 4 + 2] = cam[2] + Math.sin(a) * r;
    this.fireflyBase[i * 4 + 3] = Math.random() * 10;
  }

  updateHandMesh(blockId) {
    if (blockId === this.handBlockId) return;
    this.handBlockId = blockId;
    const gl = this.gl;
    const def = BLOCKS[blockId];
    const data = [];
    for (let fi = 0; fi < 6; fi++) {
      const f = FACES[fi];
      const tile = fi === 2 ? def.tiles.top : fi === 3 ? def.tiles.bottom : def.tiles.side;
      const u0 = (tile % ATLAS_TILES) / ATLAS_TILES, v0 = Math.floor(tile / ATLAS_TILES) / ATLAS_TILES;
      const u1 = u0 + 1 / ATLAS_TILES, v1 = v0 + 1 / ATLAS_TILES;
      const uvs = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const c = f.v[k];
        data.push(c[0], c[1], c[2], f.n[0], f.n[1], f.n[2], uvs[k][0], uvs[k][1], def.emit ? 1 : 0);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.handVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  }

  render(frame) {
    const gl = this.gl, env = frame.env, cam = frame.cam, world = frame.world, pr = this.preset;
    const w = this.width, h = this.height, aspect = w / h;
    const eye = cam.pos, near = 0.08, far = 420;
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw);
    const fwd = [-sy * cp, sp, -cy * cp];
    const right = [cy, 0, -sy];
    const up = vec3.cross(right, fwd);
    const view = mat4(), proj = mat4(), vp = mat4();
    mat4LookAt(view, eye, [eye[0] + fwd[0], eye[1] + fwd[1], eye[2] + fwd[2]], up);
    mat4Perspective(proj, cam.fov, aspect, near, far);
    mat4Multiply(vp, proj, view);
    const planes = extractPlanes(vp);

    // ---- Lighting / shadow matrices -------------------------------------
    const rd = frame.renderDist || pr.renderDist;
    let fogDensity = 1 / (rd * CH * 0.95);
    let fogColor = env.fogColor, sunFogColor = env.sunFogColor;
    if (frame.underwater) {
      fogDensity = 0.075; fogColor = env.underwaterFog; sunFogColor = env.underwaterFog;
    }
    const half = pr.shadowHalf;
    let fx = -sy, fz = -cy; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
    const sc = [eye[0] + fx * half * 0.32, eye[1] - 1.5, eye[2] + fz * half * 0.32];
    const ld = env.lightDir;
    const lightView = mat4(), lightProj = mat4(), lightVP = mat4();
    mat4LookAt(lightView, [sc[0] - ld[0] * 130, sc[1] - ld[1] * 130, sc[2] - ld[2] * 130], sc, Math.abs(ld[1]) > 0.985 ? [0, 0, 1] : [0, 1, 0]);
    mat4Ortho(lightProj, -half, half, -half, half, 1, 300);
    mat4Multiply(lightVP, lightProj, lightView);

    // ---- 1. Sun / moon shadow map ----------------------------------------
    const S = this.shadow.size;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.fbo);
    gl.viewport(0, 0, S, S);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
    gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
    const dp = this.programs.depth;
    gl.useProgram(dp.program);
    gl.uniformMatrix4fv(dp.u.uLightVP, false, lightVP);
    gl.uniform1f(dp.u.uTime, frame.time);
    const shadowR = half * 1.55 + 10;
    const shadowPlanes = extractPlanes(lightVP);
    for (const chunk of world.chunks.values()) {
      if (!chunk.opaque || !chunk.opaque.count) continue;
      const ox = chunk.cx * CH, oz = chunk.cz * CH;
      const dx = ox + 8 - sc[0], dz = oz + 8 - sc[2];
      if (dx * dx + dz * dz > shadowR * shadowR) continue;
      if (!boxInFrustum(shadowPlanes, ox, 0, oz, ox + CH, Math.min(WH, chunk.maxY + 1), oz + CH)) continue;
      gl.bindVertexArray(chunk.opaque.vao);
      gl.drawArrays(gl.TRIANGLES, 0, chunk.opaque.count);
    }

    // ---- 2. HDR sky + opaque terrain + break particles -------------------
    const scene = this.sceneRT;
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE);
    const sk = this.programs.sky;
    gl.useProgram(sk.program);
    gl.uniform3fv(sk.u.uCamFwd, fwd); gl.uniform3fv(sk.u.uCamRight, right); gl.uniform3fv(sk.u.uCamUp, up);
    gl.uniform1f(sk.u.uTanHalfFov, Math.tan(cam.fov / 2)); gl.uniform1f(sk.u.uAspect, aspect);
    gl.uniform1f(sk.u.uTime, frame.time); gl.uniform1f(sk.u.uCamY, eye[1]);
    gl.uniform2f(sk.u.uCamXZ, eye[0], eye[2]);
    gl.uniform2f(sk.u.uCloudOffset, frame.time * 0.0032, frame.time * 0.0012);
    gl.uniform1f(sk.u.uCloudHeight, 112); gl.uniform1f(sk.u.uCloudCover, 0.52);
    gl.uniform1i(sk.u.uCloudOctaves, pr.cloudOctaves);
    gl.uniform3fv(sk.u.uSunDir, env.sunDir); gl.uniform3fv(sk.u.uMoonDir, env.moonDir);
    gl.uniform3fv(sk.u.uZenith, env.zenith); gl.uniform3fv(sk.u.uHorizon, env.horizon);
    gl.uniform3fv(sk.u.uSunColor, env.sunColor); gl.uniform3fv(sk.u.uMoonColor, env.moonColor);
    gl.uniform3fv(sk.u.uCloudLit, env.cloudLit); gl.uniform3fv(sk.u.uCloudDark, env.cloudDark);
    gl.uniform1f(sk.u.uGolden, env.golden); gl.uniform1f(sk.u.uNight, env.night);
    gl.bindVertexArray(this.fsVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    const tp = this.programs.terrain;
    gl.useProgram(tp.program);
    gl.uniformMatrix4fv(tp.u.uViewProj, false, vp);
    gl.uniformMatrix4fv(tp.u.uLightVP, false, lightVP);
    gl.uniform1f(tp.u.uTime, frame.time);
    gl.uniform3fv(tp.u.uCamPos, eye);
    gl.uniform3fv(tp.u.uLightDir, env.lightDir);
    gl.uniform3fv(tp.u.uLightColor, env.lightColor);
    gl.uniform3fv(tp.u.uAmbientSky, env.ambientSky);
    gl.uniform3fv(tp.u.uAmbientGround, env.ambientGround);
    gl.uniform3fv(tp.u.uSunDir, env.sunDir);
    gl.uniform3fv(tp.u.uFogColor, fogColor);
    gl.uniform3fv(tp.u.uSunFogColor, sunFogColor);
    gl.uniform1f(tp.u.uShadowTexel, 1 / S);
    gl.uniform1f(tp.u.uShadowStrength, frame.underwater ? 0.55 : 0.86);
    gl.uniform1f(tp.u.uFogDensity, fogDensity);
    gl.uniform1f(tp.u.uGolden, env.golden);
    gl.uniform1f(tp.u.uEmitBoost, env.emitBoost);
    gl.uniform1f(tp.u.uUnderwater, frame.underwater ? 1 : 0);
    const lights = frame.lights || { positions: new Float32Array(32), colors: new Float32Array(24), count: 0 };
    gl.uniform4fv(tp.u.uLights, lights.positions);
    gl.uniform3fv(tp.u.uLightCols, lights.colors);
    gl.uniform1i(tp.u.uLightCount, lights.count);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
    gl.uniform1i(tp.u.uAtlas, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.shadow.tex);
    gl.uniform1i(tp.u.uShadowMap, 2);

    const visibleOpaque = [], visibleWater = [];
    for (const chunk of world.chunks.values()) {
      const ox = chunk.cx * CH, oz = chunk.cz * CH;
      const vis = boxInFrustum(planes, ox, 0, oz, ox + CH, Math.min(WH, chunk.maxY + 1), oz + CH);
      if (!vis) continue;
      if (chunk.opaque && chunk.opaque.count) visibleOpaque.push(chunk);
      if (chunk.water && chunk.water.count) visibleWater.push(chunk);
    }
    visibleOpaque.sort((a, b) => {
      const ax = a.cx * CH + 8 - eye[0], az = a.cz * CH + 8 - eye[2];
      const bx = b.cx * CH + 8 - eye[0], bz = b.cz * CH + 8 - eye[2];
      return ax * ax + az * az - bx * bx - bz * bz;
    });
    for (const chunk of visibleOpaque) {
      gl.bindVertexArray(chunk.opaque.vao);
      gl.drawArrays(gl.TRIANGLES, 0, chunk.opaque.count);
    }

    // Break particles (opaque, before water so they refract properly).
    const particles = frame.particles || [];
    if (particles.length) {
      this.buildParticleBuffer(particles);
      const pp = this.programs.particle;
      gl.useProgram(pp.program);
      gl.uniformMatrix4fv(pp.u.uViewProj, false, vp);
      gl.uniform3fv(pp.u.uLightDir, env.lightDir);
      gl.uniform3fv(pp.u.uLightColor, env.lightColor);
      gl.uniform3fv(pp.u.uAmbientSky, env.ambientSky);
      gl.uniform3fv(pp.u.uAmbientGround, env.ambientGround);
      gl.bindVertexArray(this.particleVao);
      gl.drawArrays(gl.TRIANGLES, 0, this.particleDrawCount);
    }

    // ---- 3. Copy opaque color + linear depth for refraction --------------
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.copyRT.fbo);
    gl.viewport(0, 0, w, h);
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    const cpp = this.programs.copy;
    gl.useProgram(cpp.program);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex);
    gl.uniform1i(cpp.u.uScene, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, scene.depthTex);
    gl.uniform1i(cpp.u.uDepth, 1);
    gl.uniform2f(cpp.u.uNearFar, near, far);
    gl.bindVertexArray(this.fsVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // ---- 4. Water: refraction + sky reflection + foam --------------------
    if (visibleWater.length) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fbo);
      gl.viewport(0, 0, w, h);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
      const wp = this.programs.water;
      gl.useProgram(wp.program);
      gl.uniformMatrix4fv(wp.u.uViewProj, false, vp);
      gl.uniform1f(wp.u.uTime, frame.time);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.copyRT.tex);
      gl.uniform1i(wp.u.uCopyTex, 0);
      gl.uniform2f(wp.u.uResolution, w, h);
      gl.uniform1f(wp.u.uFar, far);
      gl.uniform3fv(wp.u.uCamPos, eye);
      gl.uniform1f(wp.u.uCamUnderwater, frame.underwater ? 1 : 0);
      gl.uniform3fv(wp.u.uSunDir, env.sunDir); gl.uniform3fv(wp.u.uMoonDir, env.moonDir);
      gl.uniform3fv(wp.u.uSunColor, env.sunColor); gl.uniform3fv(wp.u.uMoonColor, env.moonColor);
      gl.uniform3fv(wp.u.uZenith, env.zenith); gl.uniform3fv(wp.u.uHorizon, env.horizon);
      gl.uniform1f(wp.u.uGolden, env.golden); gl.uniform1f(wp.u.uNight, env.night);
      gl.uniform3fv(wp.u.uDeepColor, env.deepColor);
      gl.uniform3fv(wp.u.uFogColor, fogColor); gl.uniform3fv(wp.u.uSunFogColor, sunFogColor);
      gl.uniform1f(wp.u.uFogDensity, fogDensity);
      for (const chunk of visibleWater) {
        gl.bindVertexArray(chunk.water.vao);
        gl.drawArrays(gl.TRIANGLES, 0, chunk.water.count);
      }
    }

    // ---- 5. Selection wireframe + held block ------------------------------
    // Water may have been skipped above, leaving copyRT bound; always draw overlays into the HDR scene.
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fbo);
    gl.viewport(0, 0, w, h);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    if (frame.target) {
      const lp = this.programs.line;
      gl.useProgram(lp.program);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
      const model = mat4();
      mat4Identity(model); model[12] = frame.target.x; model[13] = frame.target.y; model[14] = frame.target.z;
      const mvp = mat4(); mat4Multiply(mvp, vp, model);
      gl.uniformMatrix4fv(lp.u.uMVP, false, mvp);
      gl.uniform4f(lp.u.uColor, 0.015, 0.02, 0.025, 0.82);
      gl.bindVertexArray(this.lineVao);
      gl.drawArrays(gl.LINES, 0, 24);
    }
    if (frame.hand && frame.hand.blockId) {
      this.updateHandMesh(frame.hand.blockId);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      const hp = this.programs.hand;
      gl.useProgram(hp.program);
      const hd = frame.hand;
      const sw = Math.sin(clamp(hd.swing || 0, 0, 1) * Math.PI);
      const tanHalf = Math.tan(cam.fov / 2);
      const halfH = tanHalf * 1.05, halfW = halfH * aspect;
      const handScale = 0.34;
      const bob = hd.bobPhase || 0, bobAmp = hd.bobAmp || 0;
      const hx = halfW - handScale * 0.98 + Math.sin(bob) * 0.012 * bobAmp + sw * 0.05;
      const hy = -halfH + handScale * 0.46 + Math.abs(Math.cos(bob)) * 0.016 * bobAmp + sw * 0.085;
      const rot = mat4();
      mat4FromEuler(rot, 0.3 - sw * 0.8, -0.64 + sw * 0.32, 0.1 + sw * 0.3);
      gl.uniformMatrix4fv(hp.u.uProj, false, proj);
      gl.uniformMatrix4fv(hp.u.uHandRot, false, rot);
      gl.uniform3f(hp.u.uHandPos, hx, hy, -1.05);
      gl.uniform1f(hp.u.uHandScale, handScale);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
      gl.uniform1i(hp.u.uAtlas, 0);
      gl.uniform3fv(hp.u.uLightDir, env.lightDir);
      gl.uniform3fv(hp.u.uLightColor, env.lightColor);
      gl.uniform3fv(hp.u.uAmbientSky, env.ambientSky);
      gl.uniform3fv(hp.u.uAmbientGround, env.ambientGround);
      gl.uniform1f(hp.u.uEmitBoost, env.emitBoost);
      gl.bindVertexArray(this.handVao);
      gl.drawArrays(gl.TRIANGLES, 0, 36);
    }
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);

    // ---- 6. Fireflies at dusk / night --------------------------------------
    const fflyOpacity = smoothstep(0.1, 0.55, env.night) * (frame.fireflyOpacity ?? 1);
    if (fflyOpacity > 0.01) {
      for (let i = 0; i < 160; i++) {
        const dx = this.fireflyBase[i * 4] - eye[0], dy = this.fireflyBase[i * 4 + 1] - eye[1], dz = this.fireflyBase[i * 4 + 2] - eye[2];
        if (dx * dx + dz * dz > 30 * 30 || Math.abs(dy) > 13) this.respawnFirefly(i, eye, false);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.fireflyVbo);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.fireflyBase);
      gl.useProgram(this.programs.firefly.program);
      const fu = this.programs.firefly.u;
      gl.uniformMatrix4fv(fu.uViewProj, false, vp);
      gl.uniform1f(fu.uTime, frame.time);
      gl.uniform1f(fu.uPointScale, h * 0.1);
      gl.uniform1f(fu.uOpacity, fflyOpacity);
      gl.depthMask(false); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindVertexArray(this.fireflyVao);
      gl.drawArrays(gl.POINTS, 0, pr.fireflies);
      gl.disable(gl.BLEND); gl.depthMask(true);
    }

    // ---- 7. Bloom ------------------------------------------------------------
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    const bw = this.bloomA.w, bh = this.bloomA.h;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomA.fbo);
    gl.viewport(0, 0, bw, bh);
    const bp = this.programs.bright;
    gl.useProgram(bp.program);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex);
    gl.uniform1i(bp.u.uScene, 0);
    gl.uniform2f(bp.u.uTexel, 1 / w, 1 / h);
    gl.uniform1f(bp.u.uThreshold, 1.0);
    gl.uniform1f(bp.u.uKnee, 0.5);
    gl.bindVertexArray(this.fsVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    const blur = this.programs.blur;
    gl.useProgram(blur.program);
    gl.uniform1i(blur.u.uTex, 0);
    for (let i = 0; i < pr.bloomIterations; i++) {
      const radius = i === 0 ? 1.0 : 1.85;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomB.fbo);
      gl.viewport(0, 0, bw, bh);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.bloomA.tex);
      gl.uniform2f(blur.u.uDir, radius / bw, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bloomA.fbo);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.bloomB.tex);
      gl.uniform2f(blur.u.uDir, 0, radius / bh);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // ---- 8. Composite to canvas ---------------------------------------------
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    const comp = this.programs.composite;
    gl.useProgram(comp.program);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, scene.tex);
    gl.uniform1i(comp.u.uScene, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.bloomA.tex);
    gl.uniform1i(comp.u.uBloom, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, scene.depthTex);
    gl.uniform1i(comp.u.uDepth, 2);

    // Sun position on screen for screen-space god rays.
    const sxw = eye[0] + env.sunDir[0] * 100, syw = eye[1] + env.sunDir[1] * 100, szw = eye[2] + env.sunDir[2] * 100;
    const cx = vp[0] * sxw + vp[4] * syw + vp[8] * szw + vp[12];
    const cyy = vp[1] * sxw + vp[5] * syw + vp[9] * szw + vp[13];
    const cz = vp[2] * sxw + vp[6] * syw + vp[10] * szw + vp[14];
    const cw = vp[3] * sxw + vp[7] * syw + vp[11] * szw + vp[15];
    let sunX = 0.5, sunY = 0.5, sunVisible = 0;
    if (cw > 0.001) {
      const nx = cx / cw, ny = cyy / cw, nz = cz / cw;
      sunX = nx * 0.5 + 0.5; sunY = ny * 0.5 + 0.5;
      const facing = fwd[0] * env.sunDir[0] + fwd[1] * env.sunDir[1] + fwd[2] * env.sunDir[2];
      const edge = 1 - smoothstep(1.0, 1.45, Math.max(Math.abs(nx), Math.abs(ny)));
      if (facing > 0.05 && nz < 1.0 && env.sunDir[1] > -0.05) {
        sunVisible = edge * smoothstep(-0.05, 0.06, env.sunDir[1]) * (1 - env.night * 0.85);
      }
    }
    gl.uniform2f(comp.u.uTexel, 1 / w, 1 / h);
    gl.uniform2f(comp.u.uResolution, w, h);
    gl.uniform2f(comp.u.uSunScreen, sunX, sunY);
    gl.uniform2f(comp.u.uNearFar, near, far);
    gl.uniform1f(comp.u.uTime, frame.time);
    gl.uniform1f(comp.u.uExposure, env.exposure);
    gl.uniform1f(comp.u.uBloomStrength, env.bloomStrength);
    gl.uniform1f(comp.u.uGodStrength, env.godStrength * (frame.underwater ? 0.3 : 1));
    gl.uniform1f(comp.u.uSunVisible, sunVisible);
    gl.uniform1f(comp.u.uGolden, env.golden);
    gl.uniform1f(comp.u.uNight, env.night);
    gl.uniform1f(comp.u.uUnderwater, frame.underwater ? 1 : 0);
    gl.uniform1f(comp.u.uFxaa, pr.fxaa ? 1 : 0);
    gl.uniform3fv(comp.u.uUnderTint, env.underwaterTint);
    gl.bindVertexArray(this.fsVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }

  buildParticleBuffer(particles) {
    const gl = this.gl, arr = this.particleData, n = Math.min(particles.length, this.maxParticles);
    let o = 0;
    for (let i = 0; i < n; i++) {
      const p = particles[i], s = p.size, c = p.color, x = p.x, y = p.y, z = p.z;
      for (let fi = 0; fi < 6; fi++) {
        const f = FACES[fi];
        for (const k of [0, 1, 2, 0, 2, 3]) {
          const cv = f.v[k];
          arr[o++] = x + (cv[0] - 0.5) * s; arr[o++] = y + (cv[1] - 0.5) * s; arr[o++] = z + (cv[2] - 0.5) * s;
          arr[o++] = f.n[0]; arr[o++] = f.n[1]; arr[o++] = f.n[2];
          arr[o++] = c[0]; arr[o++] = c[1]; arr[o++] = c[2];
        }
      }
    }
    this.particleDrawCount = n * 36;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.particleVbo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, arr, 0, o);
  }
}
