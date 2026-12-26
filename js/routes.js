// Road network + terrain height field. Kept free of rendering code so terrain,
// physics, AI and the minimap all share exactly the same geometry.
import { clamp, lerp, smoothstep, mod } from './utils.js';

export const WATER_Y = -1.0;
export const WORLD_BOUND = 560;
export const CP_PER_LAP = 8;
export const ROAD_HALF = 7.4;
export const ROAD_FLAT = 10.6;
export const LAKE = { x: 345, z: -140, sx: 85, sz: 78 };
export const VOLCANO = { x: -300, z: -565, r: 310, h: 195 };

// +X east, +Z south. The festival hub sits around (18, 165).
export const ROUTE_DEFS = {
  festival: {
    id: 'festival',
    closed: false,
    points: [
      [0, 250], [0, 195], [0, 135], [0, 80], [-8, 32], [-42, 0], [-90, -22],
      [-125, -65], [-128, -125], [-95, -175], [-40, -192], [20, -170],
      [75, -125], [125, -72], [165, -22], [212, 15], [285, 30], [365, 36],
      [440, 28], [492, 0], [524, -58], [536, -135], [526, -205], [490, -260],
      [432, -288], [370, -292]
    ]
  },
  laguna: {
    id: 'laguna',
    closed: true,
    points: [
      [175, -140], [177, -60], [200, 8], [262, 38], [345, 44], [430, 36],
      [495, 5], [530, -65], [538, -145], [520, -210], [475, -262], [410, -292],
      [330, -300], [255, -282], [200, -232], [178, -170]
    ]
  },
  volcano: {
    id: 'volcano',
    closed: false,
    points: [
      [-28, 196], [-40, 155], [-58, 112], [-90, 78], [-135, 55], [-185, 30],
      [-228, 0], [-262, -42], [-280, -100], [-262, -158], [-215, -188],
      [-172, -228], [-165, -285], [-200, -335], [-262, -352], [-322, -372],
      [-352, -410], [-352, -438]
    ]
  }
};

export function baseHeightRaw(x, z) {
  let h = 4.2
    + 3.2 * Math.sin(x * 0.006 + 1.3) * Math.cos(z * 0.0068 - 0.4)
    + 1.8 * Math.sin((x + z) * 0.0105 + 0.7)
    + 0.9 * Math.sin(x * 0.021 - z * 0.017);

  // Western ridge + low dunes between festival and volcano.
  const wx = (x + 340) / 105, wz = (z - 110) / 170;
  h += 11 * Math.exp(-0.5 * (wx * wx + wz * wz));
  const dx = (x - 20) / 190, dz = (z + 260) / 85;
  h += 7.5 * Math.exp(-0.5 * (dx * dx + dz * dz));

  // Volcano with a shallow crater, snow line handled by the terrain colours.
  const dv = Math.hypot(x - VOLCANO.x, z - VOLCANO.z);
  if (dv < VOLCANO.r) {
    const t = 1 - dv / VOLCANO.r;
    h += VOLCANO.h * Math.pow(t, 1.7) - 15 * Math.exp(-(dv * dv) / (2 * 25 * 25));
  }

  // Laguna basin.
  const lx = (x - LAKE.x) / LAKE.sx, lz = (z - LAKE.z) / LAKE.sz;
  h -= 16.5 * Math.exp(-0.5 * (lx * lx + lz * lz));

  // Flat festival plateau.
  const df = Math.hypot(x - 18, z - 165);
  if (df < 95) h = lerp(h, 3.6, 1 - smoothstep(52, 95, df));

  return h;
}

export function buildRouteSystem(THREE) {
  const CELL = 32;
  const grid = new Map();
  const routes = {};
  const allSamples = [];

  const key = (cx, cz) => cx + ',' + cz;

  function register(sample) {
    const k = key(Math.floor(sample.x / CELL), Math.floor(sample.z / CELL));
    let arr = grid.get(k);
    if (!arr) grid.set(k, (arr = []));
    arr.push(sample);
  }

  function makeRoute(def) {
    const pts = def.points.map(([x, z]) => new THREE.Vector3(x, 0, z));
    const curve = new THREE.CatmullRomCurve3(pts, !!def.closed, 'centripetal', 0.5);
    curve.arcLengthDivisions = 1000;
    const length = curve.getLength();
    const segs = Math.max(48, Math.round(length / 3));
    const step = length / segs;
    const samples = [];
    const count = def.closed ? segs : segs + 1;

    for (let i = 0; i < count; i++) {
      const u = i / segs;
      const p = curve.getPointAt(def.closed && i === segs ? 0 : u);
      const t = curve.getTangentAt(def.closed && i === segs ? 0 : u);
      const tl = Math.hypot(t.x, t.z) || 1;
      const sample = {
        x: p.x, z: p.z, y: baseHeightRaw(p.x, p.z),
        tx: t.x / tl, tz: t.z / tl,
        nx: -t.z / tl, nz: t.x / tl,
        s: i * step, index: i, routeId: def.id
      };
      samples.push(sample);
      register(sample);
      allSamples.push(sample);
    }

    const route = {
      id: def.id, closed: !!def.closed, points: def.points, curve, length, step,
      samples, count: samples.length,
      sampleAt(s) {
        let f;
        if (this.closed) {
          s = mod(s, this.length);
          f = s / this.step;
          const i0 = Math.floor(f) % this.count;
          const i1 = (i0 + 1) % this.count;
          const t = f - Math.floor(f);
          const a = this.samples[i0], b = this.samples[i1];
          let tx = lerp(a.tx, b.tx, t), tz = lerp(a.tz, b.tz, t);
          const tl = Math.hypot(tx, tz) || 1;
          tx /= tl; tz /= tl;
          return {
            x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t),
            tx, tz, nx: -tz, nz: tx, s
          };
        }
        s = clamp(s, 0, this.length);
        f = s / this.step;
        let i0 = Math.floor(f);
        let i1, t;
        if (i0 >= this.count - 1) { i0 = this.count - 1; i1 = i0; t = 0; }
        else { i1 = i0 + 1; t = f - i0; }
        const a = this.samples[i0], b = this.samples[i1];
        let tx = lerp(a.tx, b.tx, t), tz = lerp(a.tz, b.tz, t);
        const tl = Math.hypot(tx, tz) || 1;
        tx /= tl; tz /= tl;
        return {
          x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t),
          tx, tz, nx: -tz, nz: tx, s
        };
      },
      // World position at distance s, shifted sideways (+ = right of travel).
      poseAt(s, lateral = 0) {
        const p = this.sampleAt(s);
        return { x: p.x + p.nx * lateral, z: p.z + p.nz * lateral, y: p.y, tx: p.tx, tz: p.tz, nx: p.nx, nz: p.nz, s: p.s };
      }
    };
    routes[def.id] = route;
  }

  Object.values(ROUTE_DEFS).forEach(makeRoute);

  // Nearest road sample within roughly one grid cell. Returns null when far from any road.
  function nearestRoad(x, z) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let best = null, bestD2 = Infinity;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const arr = grid.get(key(cx + dx, cz + dz));
        if (!arr) continue;
        for (let i = 0; i < arr.length; i++) {
          const s = arr[i];
          const ddx = x - s.x, ddz = z - s.z;
          const d2 = ddx * ddx + ddz * ddz;
          if (d2 < bestD2) { bestD2 = d2; best = s; }
        }
      }
    }
    if (!best) return null;
    const dist = Math.sqrt(bestD2);
    return {
      x: best.x, z: best.z, y: best.y, dist, tx: best.tx, tz: best.tz,
      nx: best.nx, nz: best.nz, s: best.s, index: best.index, routeId: best.routeId
    };
  }

  // Brute force nearest road sample anywhere (used for respawn / rescue only).
  function nearestRoadFar(x, z, routeId = null) {
    let best = null, bestD2 = Infinity;
    for (let i = 0; i < allSamples.length; i++) {
      const s = allSamples[i];
      if (routeId && s.routeId !== routeId) continue;
      const ddx = x - s.x, ddz = z - s.z;
      const d2 = ddx * ddx + ddz * ddz;
      if (d2 < bestD2) { bestD2 = d2; best = s; }
    }
    if (!best) return null;
    return {
      x: best.x, z: best.z, y: best.y, dist: Math.sqrt(bestD2), tx: best.tx, tz: best.tz,
      nx: best.nx, nz: best.nz, s: best.s, index: best.index, routeId: best.routeId
    };
  }

  // Terrain height blended toward the road bed so roads sit flush in the landscape.
  function heightAt(x, z) {
    let h = baseHeightRaw(x, z);
    const nr = nearestRoad(x, z);
    if (nr && nr.dist < 24) {
      const w = 1 - smoothstep(ROAD_FLAT, 24, nr.dist);
      h = lerp(h, nr.y, w);
    }
    return h;
  }

  function yawOfTangent(tx, tz) {
    return Math.atan2(tx, tz); // forward = (sin yaw, cos yaw)
  }

  return { routes, allSamples, nearestRoad, nearestRoadFar, heightAt, yawOfTangent, CELL };
}
