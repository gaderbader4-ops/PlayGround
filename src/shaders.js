// GLSL ES 3.00 shader sources for the voxel engine.
export const FULLSCREEN_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

export const SKY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform vec3 uCamFwd, uCamRight, uCamUp;
uniform float uTanHalfFov, uAspect, uTime, uCamY, uCloudHeight, uCloudCover, uGolden, uNight;
uniform vec2 uCloudOffset, uCamXZ;
uniform int uCloudOctaves;
uniform vec3 uSunDir, uMoonDir, uZenith, uHorizon, uSunColor, uMoonColor, uCloudLit, uCloudDark;

float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash31(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p, int oct){
  float s = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for(int i = 0; i < 5; i++){ if(i >= oct) break; s += a * noise2(p); p = m * p + vec2(3.1, 1.7); a *= 0.5; }
  return s;
}
vec3 skyBase(vec3 d){
  float y = clamp(d.y, 0.0, 1.0);
  float h = pow(1.0 - y, 4.2);
  vec3 c = mix(uZenith, uHorizon, h);
  c = mix(c, uHorizon * 0.72, smoothstep(0.0, -0.22, d.y) * 0.8);
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunColor * uGolden * (pow(sd, 3.0) * 0.30 * (1.0 - y) + pow(sd, 22.0) * 0.24);
  return c;
}

void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uCamFwd + uCamRight * ndc.x * uAspect * uTanHalfFov + uCamUp * ndc.y * uTanHalfFov);
  vec3 col = skyBase(dir);

  // Stars + faint galactic band.
  if(uNight > 0.01 && dir.y > 0.0){
    vec3 sp = dir * 185.0;
    vec3 id = floor(sp); vec3 f = fract(sp) - 0.5;
    float h = hash31(id);
    float star = step(0.9865, h) * smoothstep(0.42, 0.04, length(f));
    float tw = 0.65 + 0.35 * sin(uTime * 2.2 + h * 120.0);
    vec3 tint = mix(vec3(0.72, 0.84, 1.0), vec3(1.0, 0.88, 0.72), hash31(id + 7.0));
    col += tint * star * tw * uNight * 2.6 * (0.45 + 0.55 * dir.y);
    vec3 bandAxis = normalize(vec3(0.35, 0.35, -0.87));
    float band = exp(-pow(dot(dir, bandAxis) * 3.0, 2.0));
    float mw = fbm(vec2(atan(dir.z, dir.x) * 3.5, dir.y * 9.0 - atan(dir.z, dir.x) * 1.2) + 4.0, 4);
    col += vec3(0.055, 0.075, 0.16) * band * smoothstep(0.32, 0.82, mw) * uNight * 1.2 * smoothstep(0.0, 0.25, dir.y);
  }

  // Sun.
  float sd = max(dot(dir, uSunDir), 0.0);
  float sunVis = smoothstep(-0.14, 0.04, uSunDir.y);
  col += uSunColor * (pow(sd, 200.0) * 0.85 + pow(sd, 22.0) * 0.14) * (0.2 + 0.8 * sunVis);
  float disc = smoothstep(0.99955, 0.99986, sd);
  col = mix(col, uSunColor * 9.0 + vec3(2.6, 1.6, 0.7) * uGolden, disc * smoothstep(-0.04, 0.01, uSunDir.y));

  // Moon with mottled craters.
  float md = max(dot(dir, uMoonDir), 0.0);
  float moonVis = smoothstep(0.25, 0.75, uNight);
  vec3 mp = normalize(uMoonDir);
  vec3 mup = abs(mp.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 mtx = normalize(cross(mup, mp));
  vec3 mty = cross(mp, mtx);
  vec2 muv = vec2(dot(dir, mtx), dot(dir, mty)) / (md + 0.0001);
  float cr = noise2(muv * 42.0 + 3.0) * 0.62 + noise2(muv * 95.0) * 0.38;
  vec3 moonCol = uMoonColor * mix(0.55, 1.0, cr) * 3.1;
  float mdisc = smoothstep(0.99925, 0.99965, md);
  col = mix(col, moonCol, mdisc * moonVis);
  col += uMoonColor * (pow(md, 140.0) * 0.28 + pow(md, 14.0) * 0.05) * moonVis;

  // Layered fbm clouds on a high plane.
  if(dir.y > 0.006){
    float t = (uCloudHeight - uCamY) / dir.y;
    if(t > 0.0){
      vec2 cp = (uCamXZ + dir.xz * t) * 0.0085 + uCloudOffset;
      float n = fbm(cp, uCloudOctaves);
      float detail = fbm(cp * 3.4 + vec2(uTime * 0.012, 0.0), max(2, uCloudOctaves - 2));
      n = n * 0.82 + detail * 0.18;
      float cov = smoothstep(1.0 - uCloudCover, 1.0 - uCloudCover + 0.25, n);
      float shade = smoothstep(0.18, 0.78, n * 0.72 + detail * 0.28);
      vec3 lit = mix(uCloudDark, uCloudLit, clamp(shade + pow(sd, 4.0) * 0.55, 0.0, 1.0));
      lit += uSunColor * uGolden * pow(sd, 10.0) * (1.0 - shade) * 0.75;
      float fade = smoothstep(0.008, 0.10, dir.y) * exp(-t * 0.0014);
      col = mix(col, lit, cov * fade * 0.94);
    }
  }
  outColor = vec4(max(col, 0.0), 1.0);
}`;

export const DEPTH_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=4) in float aSway;
uniform mat4 uLightVP;
uniform float uTime;
void main(){
  vec3 p = aPos;
  if(aSway > 0.0){
    p.x += sin(uTime * 1.7 + aPos.x * 0.6 + aPos.z * 0.35) * 0.085 * aSway;
    p.z += cos(uTime * 1.3 + aPos.z * 0.55 + aPos.x * 0.25) * 0.065 * aSway;
  }
  gl_Position = uLightVP * vec4(p, 1.0);
}`;
export const DEPTH_FS = `#version 300 es
precision highp float;
void main(){}`;

export const TERRAIN_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUV;
layout(location=3) in float aAO;
layout(location=4) in float aSway;
layout(location=5) in float aEmit;
uniform mat4 uViewProj, uLightVP;
uniform float uTime;
out vec3 vWorld, vNormal;
out vec2 vUV;
out float vAO, vEmit, vFogDepth;
out vec4 vShadow;
void main(){
  vec3 p = aPos;
  if(aSway > 0.0){
    p.x += sin(uTime * 1.7 + aPos.x * 0.6 + aPos.z * 0.35) * 0.085 * aSway;
    p.z += cos(uTime * 1.3 + aPos.z * 0.55 + aPos.x * 0.25) * 0.065 * aSway;
    p.y += sin(uTime * 2.1 + aPos.x * 0.5) * 0.018 * aSway;
  }
  vWorld = p; vNormal = aNormal; vUV = aUV; vAO = aAO; vEmit = aEmit;
  vec4 vp = uViewProj * vec4(p, 1.0);
  gl_Position = vp;
  vFogDepth = vp.w;
  vShadow = uLightVP * vec4(p + aNormal * 0.045, 1.0);
}`;

export const TERRAIN_FS = `#version 300 es
precision highp float;
in vec3 vWorld, vNormal;
in vec2 vUV;
in float vAO, vEmit, vFogDepth;
in vec4 vShadow;
out vec4 outColor;
uniform sampler2D uAtlas, uShadowMap;
uniform vec3 uCamPos, uLightDir, uLightColor, uAmbientSky, uAmbientGround, uSunDir, uFogColor, uSunFogColor;
uniform vec4 uLights[8];
uniform vec3 uLightCols[8];
uniform int uLightCount;
uniform float uShadowTexel, uShadowStrength, uFogDensity, uGolden, uTime, uEmitBoost;
uniform float uUnderwater;

float shadowFactor(){
  vec3 proj = vShadow.xyz / vShadow.w * 0.5 + 0.5;
  if(proj.x < 0.002 || proj.x > 0.998 || proj.y < 0.002 || proj.y > 0.998 || proj.z > 0.999) return 1.0;
  float ndl = max(dot(normalize(vNormal), uLightDir), 0.0);
  float bias = max(0.0013 * (1.0 - ndl), 0.0004);
  float s = 0.0;
  for(int x = -1; x <= 1; x++){
    for(int y = -1; y <= 1; y++){
      float d = texture(uShadowMap, proj.xy + vec2(float(x), float(y)) * uShadowTexel * 1.25).r;
      s += (proj.z - bias <= d) ? 1.0 : 0.0;
    }
  }
  return mix(1.0, s / 9.0, uShadowStrength);
}

void main(){
  vec4 tex = texture(uAtlas, vUV);
  if(tex.a < 0.32) discard;
  vec3 base = pow(tex.rgb, vec3(2.2));
  vec3 N = normalize(vNormal);
  float ao = vAO;

  float ndl = max(dot(N, uLightDir), 0.0);
  float sh = (vEmit > 0.5 || ndl <= 0.0) ? 1.0 : shadowFactor();
  vec3 amb = mix(uAmbientGround, uAmbientSky, N.y * 0.5 + 0.5);
  vec3 lit = base * (amb * ao + uLightColor * ndl * sh * (0.66 + 0.34 * ao));
  // Subtle cool fill from the sky on shadowed faces so voxels stay readable.
  lit += base * uAmbientSky * 0.10 * (1.0 - ndl) * ao;

  // Local warm / cyan light pools from glowstone and crystal clusters.
  for(int i = 0; i < 8; i++){
    if(i >= uLightCount) break;
    vec3 L = uLights[i].xyz - vWorld;
    float dist = length(L);
    float range = uLights[i].w;
    float att = clamp(1.0 - dist / range, 0.0, 1.0);
    att = att * att * (3.0 - 2.0 * att);
    vec3 Ld = L / max(dist, 0.001);
    float nl = max(dot(N, Ld), 0.0) * 0.8 + 0.2;
    lit += base * uLightCols[i] * att * nl;
  }

  if(vEmit > 0.5) {
    lit = base * (uEmitBoost + 0.22 * ao) + base * uAmbientSky * 0.15;
  }

  float dist = length(vWorld - uCamPos);
  vec3 vd = (vWorld - uCamPos) / max(dist, 0.001);
  vec3 fogCol = mix(uFogColor, uSunFogColor, pow(max(dot(vd, uSunDir), 0.0), 5.0) * (0.35 + 0.65 * uGolden));
  float fog = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
  lit = mix(lit, fogCol, fog);
  outColor = vec4(lit, 1.0);
}`;

const WAVE_GLSL = `
float waveH(vec2 p, float t){
  return sin(p.x * 0.42 + t * 1.25) * 0.5 + sin(p.y * 0.55 + t * 0.95) * 0.32
       + sin((p.x + p.y) * 0.82 + t * 1.75) * 0.22 + sin((p.x - p.y * 0.6) * 1.45 - t * 2.1) * 0.08;
}`;

export const WATER_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in float aWave;
uniform mat4 uViewProj;
uniform float uTime;
out vec3 vWorld;
out float vLinearDepth, vFlag;
${WAVE_GLSL}
void main(){
  vec3 p = aPos;
  p.y += waveH(p.xz, uTime) * 0.055;
  vWorld = p; vFlag = aWave;
  vec4 vp = uViewProj * vec4(p, 1.0);
  gl_Position = vp;
  vLinearDepth = vp.w;
}`;

export const WATER_FS = `#version 300 es
precision highp float;
in vec3 vWorld;
in float vLinearDepth, vFlag;
out vec4 outColor;
uniform sampler2D uCopyTex;
uniform vec2 uResolution;
uniform float uFar, uTime, uFogDensity, uGolden, uNight, uCamUnderwater;
uniform vec3 uCamPos, uSunDir, uMoonDir, uSunColor, uMoonColor, uZenith, uHorizon, uFogColor, uSunFogColor, uDeepColor;
${WAVE_GLSL}
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1,0)), f.x), mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x), f.y);
}
vec3 skyGradient(vec3 d){
  float y = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uZenith, uHorizon, pow(1.0 - y, 4.2));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunColor * uGolden * (pow(sd, 3.0) * 0.30 * (1.0 - y) + pow(sd, 22.0) * 0.22);
  return c;
}
void main(){
  vec2 suv = gl_FragCoord.xy / uResolution;
  vec3 V = normalize(uCamPos - vWorld);
  float e = 0.16;
  float h0 = waveH(vWorld.xz, uTime);
  float hx = waveH(vWorld.xz + vec2(e, 0.0), uTime);
  float hz = waveH(vWorld.xz + vec2(0.0, e), uTime);
  vec3 N = normalize(vec3(-(hx - h0) / e * 0.085, 1.0, -(hz - h0) / e * 0.085));
  N.x += sin(vWorld.x * 1.9 + vWorld.z * 1.3 + uTime * 2.2) * 0.05 + sin(vWorld.x * 4.1 - vWorld.z * 2.3 + uTime * 3.1) * 0.022;
  N.z += cos(vWorld.z * 1.7 - vWorld.x * 1.1 + uTime * 1.9) * 0.05 + sin(vWorld.z * 4.3 + vWorld.x * 2.1 + uTime * 2.7) * 0.022;
  if(!gl_FrontFacing) N = -N;
  N = normalize(N);

  vec4 copy = texture(uCopyTex, suv);
  float opaqueZ = copy.a * uFar;
  float thickness = max(opaqueZ - vLinearDepth, 0.0);

  // Screen-space refraction of the opaque scene, absorbed by water depth.
  vec2 ruv = suv + N.xz * (0.03 + 0.035 * clamp(thickness * 0.4, 0.0, 1.0));
  ruv = clamp(ruv, vec2(0.002), vec2(0.998));
  vec4 rc = texture(uCopyTex, ruv);
  if(rc.a * uFar < vLinearDepth - 0.2) rc = copy;
  vec3 refr = rc.rgb;
  float t = clamp(thickness, 0.0, 60.0);
  vec3 trans = exp(-t * vec3(0.34, 0.095, 0.06));
  vec3 scatter = uDeepColor * (1.0 - exp(-t * 0.16));
  refr = refr * trans + scatter;

  // Reflection: analytic sky + crisp sun / moon glints.
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.003;
  R = normalize(R);
  vec3 refl = skyGradient(R);
  float sr = max(dot(R, uSunDir), 0.0);
  float sunUp = smoothstep(-0.06, 0.06, uSunDir.y);
  refl += uSunColor * (pow(sr, 420.0) * 11.0 + pow(sr, 48.0) * 0.55) * sunUp;
  float mr = max(dot(R, uMoonDir), 0.0);
  refl += uMoonColor * (pow(mr, 260.0) * 3.2 + pow(mr, 28.0) * 0.16) * uNight;

  float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);
  fres = clamp(fres * 1.08, 0.0, 0.97);
  vec3 col = mix(refr, refl, fres);
  col += uSunColor * pow(sr, 700.0) * 8.0 * sunUp;

  // Animated foam where water meets shore.
  float foamN = noise2(vWorld.xz * 2.3 + vec2(uTime * 0.22, -uTime * 0.18)) * 0.62
              + noise2(vWorld.xz * 5.2 - vec2(uTime * 0.3, uTime * 0.12)) * 0.38;
  float foamBand = smoothstep(0.62, 0.03, thickness) * smoothstep(0.38, 0.7, foamN + 0.18);
  foamBand *= smoothstep(0.2, 0.8, vFlag + 0.35);
  vec3 foamCol = mix(vec3(0.22, 0.34, 0.42), vec3(1.05, 1.08, 1.1), 0.35 + 0.65 * smoothstep(-0.1, 0.3, uSunDir.y));
  col = mix(col, foamCol, clamp(foamBand, 0.0, 1.0) * 0.78);

  float dist = length(vWorld - uCamPos);
  vec3 vd = (vWorld - uCamPos) / max(dist, 0.001);
  vec3 fogCol = mix(uFogColor, uSunFogColor, pow(max(dot(vd, uSunDir), 0.0), 5.0) * (0.35 + 0.65 * uGolden));
  float fog = clamp(1.0 - exp(-pow(dist * uFogDensity, 2.0)), 0.0, 1.0);
  col = mix(col, fogCol, fog);

  if(uCamUnderwater > 0.5){
    // Seen from below: Snell's window + deep teal body.
    float rim = 1.0 - smoothstep(0.15, 0.72, abs(dot(N, V)));
    col = mix(col * 0.72 + uDeepColor * 0.35, uDeepColor * 0.75, rim * 0.55);
    col += uSunColor * pow(sr, 140.0) * 0.6 * sunUp;
  }
  outColor = vec4(max(col, 0.0), 1.0);
}`;

export const COPY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uScene, uDepth;
uniform vec2 uNearFar;
float linDepth(float d){
  float n = uNearFar.x, f = uNearFar.y;
  float z = d * 2.0 - 1.0;
  return (2.0 * n * f) / (f + n - z * (f - n));
}
void main(){
  vec3 c = texture(uScene, vUv).rgb;
  float depth = texture(uDepth, vUv).r;
  outColor = vec4(c, linDepth(depth) / uNearFar.y);
}`;

export const BRIGHT_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uScene;
uniform vec2 uTexel;
uniform float uThreshold, uKnee;
void main(){
  vec3 c = 0.25 * (
    texture(uScene, vUv + uTexel * vec2(-0.5, -0.5)).rgb +
    texture(uScene, vUv + uTexel * vec2(0.5, -0.5)).rgb +
    texture(uScene, vUv + uTexel * vec2(-0.5, 0.5)).rgb +
    texture(uScene, vUv + uTexel * vec2(0.5, 0.5)).rgb);
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp((br - uThreshold + uKnee) / (2.0 * uKnee + 0.0001), 0.0, 1.0);
  soft = soft * soft * uKnee;
  float contrib = max(soft, br - uThreshold) / max(br, 0.0001);
  c = min(c * contrib, vec3(12.0));
  outColor = vec4(c, 1.0);
}`;

export const BLUR_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uDir;
void main(){
  vec3 c = texture(uTex, vUv).rgb * 0.227027;
  c += (texture(uTex, vUv + uDir * 1.384615).rgb + texture(uTex, vUv - uDir * 1.384615).rgb) * 0.316216;
  c += (texture(uTex, vUv + uDir * 3.230769).rgb + texture(uTex, vUv - uDir * 3.230769).rgb) * 0.070270;
  outColor = vec4(c, 1.0);
}`;

export const COMPOSITE_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uScene, uBloom, uDepth;
uniform vec2 uTexel, uResolution, uSunScreen, uNearFar;
uniform float uTime, uExposure, uBloomStrength, uGodStrength, uSunVisible, uGolden, uNight, uUnderwater, uFxaa;
uniform vec3 uUnderTint;
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 aces(vec3 x){
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main(){
  vec2 uv = vUv;
  if(uUnderwater > 0.5){
    uv += vec2(sin(uv.y * 32.0 + uTime * 2.4), cos(uv.x * 26.0 + uTime * 2.0)) * 0.0032;
  }
  vec3 rgbM = texture(uScene, uv).rgb;
  vec3 col = rgbM;
  if(uFxaa > 0.5){
    vec3 nw = texture(uScene, uv + vec2(-1.0, -1.0) * uTexel).rgb;
    vec3 ne = texture(uScene, uv + vec2( 1.0, -1.0) * uTexel).rgb;
    vec3 sw = texture(uScene, uv + vec2(-1.0,  1.0) * uTexel).rgb;
    vec3 se = texture(uScene, uv + vec2( 1.0,  1.0) * uTexel).rgb;
    float lM = luma(rgbM), lNW = luma(nw), lNE = luma(ne), lSW = luma(sw), lSE = luma(se);
    float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    if(lMax - lMin > max(0.035, lMax * 0.18)){
      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
      float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
      float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
      dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * uTexel;
      vec3 rA = 0.5 * (texture(uScene, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture(uScene, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
      vec3 rB = rA * 0.5 + 0.25 * (texture(uScene, uv + dir * -0.5).rgb + texture(uScene, uv + dir * 0.5).rgb);
      float lB = luma(rB);
      col = (lB < lMin || lB > lMax) ? rA : rB;
    }
  }

  // Soft bloom.
  vec3 bloom = texture(uBloom, uv).rgb;
  col += bloom * uBloomStrength;

  // Screen-space god rays fanning out from the sun.
  if(uSunVisible > 0.01 && uGodStrength > 0.001){
    vec2 delta = (uSunScreen - uv) / 14.0;
    vec2 p = uv;
    float w = 1.0, wsum = 0.0;
    vec3 rays = vec3(0.0);
    for(int i = 0; i < 14; i++){
      p += delta;
      float inside = step(0.0, p.x) * step(p.x, 1.0) * step(0.0, p.y) * step(p.y, 1.0);
      rays += texture(uBloom, clamp(p, 0.0, 1.0)).rgb * w * inside;
      wsum += w; w *= 0.9;
    }
    rays /= max(wsum, 0.001);
    float aspect = uResolution.x / uResolution.y;
    float dSun = length((uv - uSunScreen) * vec2(aspect, 1.0));
    float skyAtSun = step(0.9999, texture(uDepth, clamp(uSunScreen, 0.0, 1.0)).r);
    rays *= smoothstep(1.5, 0.12, dSun) * uSunVisible * uGodStrength * skyAtSun;
    rays *= mix(vec3(1.0), vec3(1.45, 0.95, 0.62), uGolden);
    col += rays;
  }

  if(uUnderwater > 0.5){
    float l = luma(col);
    col = mix(col * vec3(0.42, 0.78, 0.92), uUnderTint * (0.35 + l * 0.5), 0.45);
  }

  col *= uExposure;
  col = aces(col);

  // Filmic grade: saturation, gentle contrast, split-toned shadows/highlights.
  float l = luma(col);
  col = mix(vec3(l), col, 1.12);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));
  float l2 = luma(col);
  col += (1.0 - smoothstep(0.0, 0.5, l2)) * vec3(-0.012, 0.002, 0.022);
  col += smoothstep(0.45, 1.0, l2) * vec3(0.022, 0.010, -0.012);
  col = mix(col, col * vec3(1.0, 0.985, 0.95), uGolden * 0.35);

  // Vignette + fine film grain.
  vec2 q = vUv - 0.5;
  float vig = smoothstep(0.92, 0.28, length(q * vec2(1.04, 1.0)));
  col *= mix(0.68, 1.0, vig);
  if(uUnderwater > 0.5) col *= mix(0.62, 1.0, smoothstep(0.75, 0.2, length(q)));
  float grain = (hash(vUv * uResolution + fract(uTime) * 37.0) - 0.5) * 0.022;
  col += grain * (0.35 + 0.65 * (1.0 - l2));
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

export const HAND_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec2 aUV;
layout(location=3) in float aEmit;
uniform mat4 uProj, uHandRot;
uniform vec3 uHandPos;
uniform float uHandScale;
out vec3 vNormal;
out vec2 vUV;
out float vEmit;
void main(){
  vec3 p = (uHandRot * vec4((aPos - 0.5) * uHandScale, 1.0)).xyz + uHandPos;
  gl_Position = uProj * vec4(p, 1.0);
  vNormal = mat3(uHandRot) * aNormal;
  vUV = aUV; vEmit = aEmit;
}`;
export const HAND_FS = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vUV;
in float vEmit;
out vec4 outColor;
uniform sampler2D uAtlas;
uniform vec3 uLightDir, uLightColor, uAmbientSky, uAmbientGround;
uniform float uEmitBoost;
void main(){
  vec4 tex = texture(uAtlas, vUV);
  if(tex.a < 0.3) discard;
  vec3 base = pow(tex.rgb, vec3(2.2));
  vec3 N = normalize(vNormal);
  vec3 L = normalize(vec3(-0.35, 0.8, 0.45));
  float ndl = max(dot(N, L), 0.0);
  vec3 amb = mix(uAmbientGround, uAmbientSky, N.y * 0.5 + 0.5);
  vec3 col = base * (amb * 1.15 + uLightColor * ndl * 0.82);
  if(vEmit > 0.5) col = base * (uEmitBoost + 0.35);
  outColor = vec4(col, 1.0);
}`;

export const PARTICLE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 aColor;
uniform mat4 uViewProj;
out vec3 vNormal;
out vec3 vColor;
void main(){
  gl_Position = uViewProj * vec4(aPos, 1.0);
  vNormal = aNormal; vColor = aColor;
}`;
export const PARTICLE_FS = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vColor;
out vec4 outColor;
uniform vec3 uLightDir, uLightColor, uAmbientSky, uAmbientGround;
void main(){
  vec3 N = normalize(vNormal);
  vec3 amb = mix(uAmbientGround, uAmbientSky, N.y * 0.5 + 0.5);
  float ndl = max(dot(N, uLightDir), 0.0);
  vec3 col = vColor * (amb * 0.9 + uLightColor * ndl * 0.55);
  outColor = vec4(col, 1.0);
}`;

export const LINE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
uniform mat4 uMVP;
void main(){ gl_Position = uMVP * vec4(aPos, 1.0); }`;
export const LINE_FS = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec4 uColor;
void main(){ outColor = uColor; }`;

export const FIREFLY_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 aData;
uniform mat4 uViewProj;
uniform float uTime, uPointScale;
out float vAlpha;
void main(){
  vec3 p = aData.xyz;
  p.x += sin(uTime * 0.62 + aData.w * 31.0) * 1.3 + sin(uTime * 0.23 + aData.w * 11.0) * 2.0;
  p.z += cos(uTime * 0.51 + aData.w * 23.0) * 1.3 + cos(uTime * 0.19 + aData.w * 7.0) * 2.0;
  p.y += sin(uTime * 1.05 + aData.w * 17.0) * 0.55;
  vec4 vp = uViewProj * vec4(p, 1.0);
  gl_Position = vp;
  float d = max(vp.w, 0.5);
  gl_PointSize = clamp(uPointScale / d, 1.5, 20.0);
  vAlpha = (0.55 + 0.45 * sin(uTime * 2.6 + aData.w * 41.0)) * smoothstep(42.0, 9.0, d);
}`;
export const FIREFLY_FS = `#version 300 es
precision highp float;
in float vAlpha;
out vec4 outColor;
uniform float uOpacity;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float glow = exp(-d * d * 15.0) * smoothstep(0.5, 0.34, d);
  outColor = vec4(vec3(1.9, 1.45, 0.48) * glow * vAlpha * uOpacity, 1.0);
}`;
