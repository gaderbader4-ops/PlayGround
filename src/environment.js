// Time-of-day -> sky palette, sun/moon vectors and all lighting uniforms.
import { smoothstep, clamp, lerp, mix3, hexToLinear, vec3 } from './math.js';

const L = (hex) => hexToLinear(hex);
const NIGHT_ZENITH = L('#030713'), NIGHT_HORIZON = L('#0d2146');
const DAY_ZENITH = L('#1e62d6'), DAY_HORIZON = L('#a6d5ff');
const GOLD_ZENITH = L('#27479a'), GOLD_HORIZON = L('#ff9b52');

const NIGHT_CLOUD_LIT = [0.035, 0.06, 0.13], NIGHT_CLOUD_DARK = [0.01, 0.02, 0.05];
const DAY_CLOUD_LIT = [1.05, 1.03, 1.0], DAY_CLOUD_DARK = [0.33, 0.44, 0.62];
const GOLD_CLOUD_LIT = [1.45, 0.76, 0.4], GOLD_CLOUD_DARK = [0.3, 0.22, 0.31];

export function computeEnvironment(hour) {
  hour = ((hour % 24) + 24) % 24;
  const angle = ((hour - 6) / 12) * Math.PI;
  const sunY = Math.sin(angle) * 0.92;
  const horiz = Math.sqrt(Math.max(0, 1 - sunY * sunY));
  const az = Math.PI + (hour - 12) * 0.07;
  const sunDir = vec3.norm([Math.cos(az) * horiz, sunY, Math.sin(az) * horiz]);
  const moonDir = [-sunDir[0], -sunDir[1], -sunDir[2]];
  const e = sunDir[1];

  const day = smoothstep(-0.14, 0.2, e);
  const night = 1 - smoothstep(-0.14, 0.08, e);
  const golden = smoothstep(-0.14, 0.03, e) * (1 - smoothstep(0.13, 0.46, e));

  const zenith = mix3(mix3(NIGHT_ZENITH, DAY_ZENITH, day), GOLD_ZENITH, golden * 0.74);
  const horizon = mix3(mix3(NIGHT_HORIZON, DAY_HORIZON, day), GOLD_HORIZON, golden * 0.88);

  const sunColor = mix3(L('#fff3da'), L('#ff9b4f'), golden);
  const moonColor = L('#a9c2ff');

  const ambDaySky = [0.4, 0.52, 0.76], ambDayGround = [0.2, 0.17, 0.13];
  const ambGoldSky = [0.56, 0.36, 0.25], ambGoldGround = [0.26, 0.15, 0.11];
  const ambNightSky = [0.06, 0.09, 0.17], ambNightGround = [0.022, 0.026, 0.048];
  const ambientSky = mix3(mix3(ambNightSky, ambDaySky, day), ambGoldSky, golden * 0.58);
  const ambientGround = mix3(mix3(ambNightGround, ambDayGround, day), ambGoldGround, golden * 0.55);

  const sunLightDay = [1.0, 0.94, 0.82].map((v) => v * 3.2);
  const sunLightGold = [1.0, 0.53, 0.25].map((v) => v * 2.9);
  const sunLight = mix3(sunLightDay, sunLightGold, golden);
  const moonLight = [0.32, 0.45, 0.86].map((v) => v * 0.8);
  const sunPower = smoothstep(-0.015, 0.11, e);
  const moonPower = 1 - smoothstep(-0.13, 0.015, e);
  const lightColor = [
    sunLight[0] * sunPower + moonLight[0] * moonPower,
    sunLight[1] * sunPower + moonLight[1] * moonPower,
    sunLight[2] * sunPower + moonLight[2] * moonPower,
  ];
  const lightDir = e > 0 ? sunDir : moonDir;

  const cloudLit = mix3(mix3(NIGHT_CLOUD_LIT, DAY_CLOUD_LIT, day), GOLD_CLOUD_LIT, golden * 0.9);
  const cloudDark = mix3(mix3(NIGHT_CLOUD_DARK, DAY_CLOUD_DARK, day), GOLD_CLOUD_DARK, golden * 0.85);

  const fogColor = [
    horizon[0] * lerp(0.95, 0.86, golden),
    horizon[1] * lerp(0.98, 0.88, golden),
    horizon[2] * lerp(1.0, 0.94, golden),
  ];
  const sunFogColor = mix3(fogColor, [1.45, 0.74, 0.34], clamp(golden * 0.72 + day * 0.08, 0, 0.85));
  const deepColor = [
    lerp(0.008, 0.022, day) + golden * 0.018,
    lerp(0.03, 0.105, day) + golden * 0.014,
    lerp(0.048, 0.14, day),
  ];

  return {
    hour, sunDir, moonDir, lightDir, lightColor, ambientSky, ambientGround,
    zenith, horizon, fogColor, sunFogColor, deepColor, sunColor, moonColor,
    cloudLit, cloudDark, golden, night, day, lightColorRaw: sunLight,
    exposure: 1.08 + night * 0.34 - golden * 0.04,
    bloomStrength: 0.62 + golden * 0.16 + night * 0.2,
    godStrength: 0.5 + golden * 0.5,
    emitBoost: 2.3 + night * 0.85,
    saturation: 1.12,
    underwaterFog: [0.016, 0.095, 0.13],
    underwaterTint: [0.03, 0.17, 0.22],
  };
}

export function formatClock(hour) {
  const h = ((hour % 24) + 24) % 24;
  let hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
  const suffix = hh >= 12 ? 'م' : 'ص';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function periodName(hour) {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 5 && h < 7) return 'الفجر';
  if (h >= 7 && h < 12) return 'الصباح';
  if (h >= 12 && h < 15.5) return 'الظهيرة';
  if (h >= 15.5 && h < 18.6) return 'الغروب';
  if (h >= 18.6 && h < 20.5) return 'الشفق';
  return 'الليل';
}
