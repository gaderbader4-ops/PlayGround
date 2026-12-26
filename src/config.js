// Shared constants, math helpers and tuning for Horizon Rush.

export const ROAD_Y = 0.16;
export const ROAD_HALF = 8.0;
export const SHOULDER_HALF = 11.6;
export const WORLD_RADIUS = 372;
export const FESTIVAL = { x: 0, z: 70, radius: 56 };
export const SHOWCASE = { x: 18, z: 72 };
export const TOWN = { x: 102, z: 22 };

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const damp = (current, target, lambda, dt) =>
  lerp(current, target, 1 - Math.exp(-lambda * dt));

export function angleDelta(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatTime(seconds, showHundredths = true) {
  if (!isFinite(seconds) || seconds < 0) seconds = 0;
  // Round once up front so float noise (e.g. 18.02 * 100 = 1801.999…) never
  // drops a hundredth, and carry overflow into seconds/minutes correctly.
  const totalCs = Math.round(seconds * 100);
  const m = Math.floor(totalCs / 6000);
  const s = Math.floor((totalCs % 6000) / 100);
  const cs = totalCs % 100;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}${
    showHundredths ? '.' + String(cs).padStart(2, '0') : ''
  }`;
}

export function formatTimeShort(seconds) {
  if (!isFinite(seconds) || seconds <= 0) return '--:--';
  const rounded = Math.round(seconds * 100) / 100;
  const m = Math.floor(rounded / 60);
  const s = (rounded % 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

// Closed festival circuit. Start/finish is at the first point, heading east (+X).
export const ROUTE_POINTS = [
  [-45, 148],
  [35, 156],
  [105, 132],
  [165, 88],
  [198, 20],
  [190, -55],
  [145, -112],
  [75, -146],
  [0, -150],
  [-75, -132],
  [-140, -92],
  [-182, -30],
  [-192, 40],
  [-165, 100],
  [-110, 136],
];

export const FESTIVAL_HEIGHT = 3.2;

// Analytic terrain: gentle rolling hills, a flat festival meadow, a volcano and
// a ring of mountains that hides the edge of the world.
export function terrainHeight(x, z) {
  let h =
    2.1 * Math.sin(x * 0.011) * Math.cos(z * 0.013) +
    1.45 * Math.sin((x + z) * 0.017) +
    0.65 * Math.cos(x * 0.031 - z * 0.023) +
    0.35 * Math.sin(x * 0.07 + z * 0.05);

  // Flat festival meadow.
  const dF = Math.hypot(x - FESTIVAL.x, z - FESTIVAL.z);
  const f = 1 - smoothstep(FESTIVAL.radius, FESTIVAL.radius + 42, dF);
  h = lerp(h, FESTIVAL_HEIGHT, f);

  // Outer mountain ring.
  const r = Math.hypot(x, z);
  const m = smoothstep(292, 520, r);
  const ang = Math.atan2(z, x);
  h +=
    m *
    (30 +
      17 * Math.sin(ang * 5 + 1.3) +
      9 * Math.sin(x * 0.021 + z * 0.017) +
      6 * Math.sin(ang * 11 + 0.4));

  // Volcano to the north-west.
  const dv = Math.hypot(x + 235, z + 392);
  const v = clamp(1 - dv / 178, 0, 1);
  if (v > 0) {
    const crater = smoothstep(0, 16, dv);
    h += Math.pow(v, 1.45) * 104 * (0.72 + 0.28 * crater);
  }

  // A second, softer peak to the east.
  const de = Math.hypot(x - 360, z + 250);
  const e = clamp(1 - de / 190, 0, 1);
  if (e > 0) h += Math.pow(e, 1.6) * 62;

  return h;
}

export const CAR_CATALOG = [
  {
    id: 'falcon',
    name: 'فالكون GT',
    latin: 'FALCON GT',
    tag: 'متوازنة',
    desc: 'كوبيه شارع خفيفة تجمع بين تسارع قوي وثبات ممتاز على الأسفلت.',
    topSpeed: 61,
    accel: 15.6,
    brake: 31,
    grip: 8.9,
    handling: 1.0,
    offroad: 0.56,
    nitroBoost: 1.55,
    ride: 0.0,
    wheelScale: 1.0,
    spoiler: 'mid',
    roofRack: false,
    stripes: true,
    stats: { speed: 78, accel: 76, handling: 84, offroad: 46 },
    colors: ['#e11d2e', '#ffb703', '#f4f1ea', '#7c3aed'],
    neon: '#ff3b4e',
  },
  {
    id: 'baja',
    name: 'باجا ستورم',
    latin: 'BAJA STORM',
    tag: 'طرق وعرة',
    desc: 'شاحنة رالي مرتفعة لا تخاف من الرمل والحصى، ومثالية للاستكشاف.',
    topSpeed: 56,
    accel: 14.9,
    brake: 29,
    grip: 8.2,
    handling: 0.92,
    offroad: 0.86,
    nitroBoost: 1.5,
    ride: 0.2,
    wheelScale: 1.18,
    spoiler: 'none',
    roofRack: true,
    stripes: false,
    stats: { speed: 68, accel: 72, handling: 74, offroad: 96 },
    colors: ['#ff7a1a', '#2f9e44', '#e9c46a', '#495057'],
    neon: '#ffb703',
  },
  {
    id: 'volt',
    name: 'فولت R',
    latin: 'VOLT R',
    tag: 'سرعة قصوى',
    desc: 'وحش حلبة بمحرك عنيف وجناح خلفي ضخم، يكتسح الخطوط المستقيمة.',
    topSpeed: 68,
    accel: 17.3,
    brake: 31.5,
    grip: 7.9,
    handling: 0.96,
    offroad: 0.45,
    nitroBoost: 1.65,
    ride: -0.03,
    wheelScale: 1.0,
    spoiler: 'big',
    roofRack: false,
    stripes: true,
    stats: { speed: 97, accel: 91, handling: 78, offroad: 34 },
    colors: ['#00c2ff', '#f72585', '#f8f9fa', '#7209b7'],
    neon: '#00e5ff',
  },
];

export const RIVALS = [
  { name: 'ليلى', car: 'falcon', color: '#b6ff3b', skill: 0.985, lane: -2.2, latAccel: 24.5 },
  { name: 'كارلوس', car: 'volt', color: '#8b5cf6', skill: 0.975, lane: 2.1, latAccel: 24.0 },
  { name: 'ماتيو', car: 'baja', color: '#f8f9fa', skill: 0.955, lane: -1.8, latAccel: 23.0 },
  { name: 'نورا', car: 'falcon', color: '#ff4d8d', skill: 0.94, lane: 2.4, latAccel: 23.5 },
  { name: 'دييغو', car: 'volt', color: '#ffb703', skill: 0.925, lane: -2.4, latAccel: 23.0 },
];

export const STORAGE_KEY = 'horizon-rush-save-v1';
