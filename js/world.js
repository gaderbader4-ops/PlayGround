// Assembles the whole open world and exposes a small runtime API to gameplay.
import { buildRouteSystem, WATER_Y, WORLD_BOUND, ROAD_HALF, LAKE, CP_PER_LAP, ROUTE_DEFS } from './routes.js';
import { createEnvironment } from './environment.js';
import { createFestival } from './festival.js';
import { createArch, createStartGantries } from './gates.js';
import { createVegetation } from './vegetation.js';

export { WATER_Y, WORLD_BOUND, ROAD_HALF, LAKE, CP_PER_LAP, ROUTE_DEFS };

export function buildWorld(scene, renderer, THREE, opts = {}) {
  const routeSystem = buildRouteSystem(THREE);
  const env = { ...routeSystem, anisotropy: 4 };
  const colliders = [];

  const environment = createEnvironment(scene, renderer, THREE, env, routeSystem, { mobile: !!opts.mobile });
  const arch = createArch(scene, THREE, env, colliders);
  const gantries = createStartGantries(scene, THREE, env, routeSystem, colliders);
  const festival = createFestival(scene, THREE, env, colliders);
  const vegetation = createVegetation(scene, THREE, env, routeSystem);

  // Reveal start lamps reference for the countdown.
  const startLamps = {};
  for (const [id, g] of Object.entries(gantries)) {
    const lamps = [];
    g.group.traverse(o => { if (o.userData && o.userData.startLamp) lamps.push(o); });
    startLamps[id] = lamps;
  }

  function setStartLamps(id, lit) {
    const lamps = startLamps[id] || [];
    lamps.forEach((lamp, i) => {
      const on = i < lit;
      lamp.material.color.set(on ? (lit >= 3 ? 0x4dff88 : 0xff3b3b) : 0x521820);
    });
  }

  return {
    ...env,
    cpPerLap: CP_PER_LAP,
    waterY: WATER_Y,
    colliders,
    environment,
    festival,
    arch,
    gantries,
    startLamps,
    setStartLamps,
    update(dt, t, focus) {
      environment.update(dt, t, focus);
      festival.update(dt, t);
    }
  };
}
