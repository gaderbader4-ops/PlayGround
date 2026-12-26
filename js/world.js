/* ==========================================================================
   VICE 6 — World: static city data, collisions & environment rendering
   ========================================================================== */

export const CFG = {
  CELL: 600, ROAD_HALF: 64, BLOCK_HALF: 236, LOT_HALF: 214, GRID: 8,
  WORLD_W: 5300, WORLD_H: 4800,
  BEACH_START: 4564, OCEAN_START: 4910, PIER_Y: 3300, PIER_HALF: 54,
  SAFE_MIN_X: 54, SAFE_MIN_Y: 54, SAFE_MAX_Y: 4746,
};

export const R = (i) => 300 + 600 * i;   // road-grid line index 0..7
export const C = (i) => 600 + 600 * i;   // block center index 0..6

export const DISTRICTS = {
  north:    { id: 'north',    name: 'نجمة الشمال',   en: 'NORTH STAR',     color: '#7ad7ff' },
  downtown: { id: 'downtown', name: 'وسط المدينة',   en: 'DOWNTOWN',       color: '#38e8ff' },
  havana:   { id: 'havana',   name: 'ليتل هافانا',   en: 'LITTLE HAVANA',  color: '#ffb35c' },
  ocean:    { id: 'ocean',    name: 'أوشن درايف',    en: 'OCEAN DRIVE',    color: '#ff7fb8' },
  venice:   { id: 'venice',   name: 'شاطئ فينيسيا',  en: 'VENICE BEACH',   color: '#ffd166' },
  harbor:   { id: 'harbor',   name: 'الميناء',       en: 'THE DOCKS',      color: '#8ef0d0' },
  palm:     { id: 'palm',     name: 'بالم جروف',     en: 'PALM GROVE',     color: '#c7a6ff' },
};

export function districtAt(x, y) {
  const c = Math.max(0, Math.min(6, Math.floor((x - 300) / 600)));
  const r = Math.max(0, Math.min(6, Math.floor((y - 300) / 600)));
  if (c >= 5) return r >= 4 ? DISTRICTS.venice : DISTRICTS.ocean;
  if (r <= 1) return DISTRICTS.north;
  if (r >= 4) return c <= 1 ? DISTRICTS.harbor : DISTRICTS.palm;
  if (c <= 1) return DISTRICTS.downtown;
  return DISTRICTS.havana;
}

/* Interactive points of interest (world coordinates). */
export const POI = {
  safehouse: { id: 'safehouse', kind: 'safehouse', name: 'فيلا روز', sub: 'المخبأ الآمن', x: 1130, y: 3132, r: 88, color: '#4dffb8' },
  garage:    { id: 'garage',    kind: 'garage',    name: 'ورشة كروم', sub: 'رشّ وإصلاح', x: 1800, y: 1352, r: 116, color: '#38e8ff' },
  hospital:  { id: 'hospital',  kind: 'hospital',  name: 'مستشفى سانت لوسي', sub: 'علاج', x: 1800, y: 1936, r: 86, color: '#ff5d73' },
  ammo:      { id: 'ammo',      kind: 'ammo',      name: 'أميونيشن فيس', sub: 'أسلحة وذخيرة', x: 2400, y: 3128, r: 88, color: '#ffb84d' },
  burger:    { id: 'burger',    kind: 'burger',    name: 'برغر تايد', sub: 'طعام سريع', x: 3000, y: 3130, r: 82, color: '#ffd166' },
  police:    { id: 'police',    kind: 'police',    name: 'مركز شرطة فينيسيا', sub: 'VCPD', x: 3000, y: 2540, r: 84, color: '#5b9bff' },
  club:      { id: 'club',      kind: 'club',      name: 'نادي نيون', sub: 'أمواج بعد منتصف الليل', x: 3560, y: 2540, r: 92, color: '#ff4fb0' },
  hotel:     { id: 'hotel',     kind: 'hotel',     name: 'فندق أوسيان', sub: 'استلام السيارات', x: 3545, y: 3140, r: 92, color: '#ff7fb8' },
  harbor:    { id: 'harbor',    kind: 'harbor',    name: 'مستودع الميناء 9', sub: 'نقطة تسليم', x: 600, y: 3740, r: 120, color: '#8ef0d0' },
  yard:      { id: 'yard',      kind: 'yard',      name: 'ساحة الحاويات', sub: 'أرض العصابات', x: 1200, y: 3706, r: 150, color: '#ff6b6b' },
  havanaLot: { id: 'havanaLot', kind: 'lot',       name: 'موقف هافانا', sub: 'سيارات مهملة', x: 1800, y: 2588, r: 64, color: '#ffd166' },
};

const GRID = [
  ['residential', 'commercial', 'downtown', 'downtown', 'commercial', 'hotel', 'resort'],
  ['residential', 'parking', 'garage', 'downtown', 'commercial', 'hotel', 'park'],
  ['commercial', 'downtown', 'hospital', 'downtown', 'commercial', 'hotel', 'plaza'],
  ['commercial', 'parking', 'parking', 'park', 'police', 'club', 'hotel'],
  ['residential', 'safehouse', 'commercial', 'ammo', 'burger', 'hotel', 'resort'],
  ['harbor', 'yard', 'industrial', 'residential', 'residential', 'hotel', 'park'],
  ['industrial', 'industrial', 'residential', 'residential', 'residential', 'residential', 'residential'],
];

const POI_KEYS = new Set(['safehouse', 'garage', 'hospital', 'ammo', 'burger', 'police', 'club', 'harbor', 'yard']);
const SHOP_SIGNS = [
  ['LUNA', '#ff5cb8'], ['CAFE OLE', '#ffd166'], ['SUNSET', '#38e8ff'], ['TIKI TACOS', '#ff8a3d'],
  ['RADIO 86', '#a78bfa'], ['LA PALMA', '#4dffb8'], ['ARCADE', '#ff4d6d'], ['VINYL', '#ffe08a'],
];
const HOTEL_SIGNS = [['OCEAN', '#ff7fb8'], ['CORAL', '#ffb35c'], ['MARLIN', '#38e8ff'], ['SOLANA', '#ffd166'], ['CABANA', '#c7a6ff']];
const HOUSE_ROOFS = [
  ['#c95b62', '#a9444d'], ['#d7a04a', '#b17f33'], ['#3f9a94', '#2f7b76'], ['#8862c9', '#6c4aa6'],
  ['#d17c5a', '#ae6043'], ['#5a86bd', '#456b9b'], ['#b8658b', '#965072'],
];

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function addObstacle(world, x, y, w, h, kind, tag = '') {
  world.obstacles.push({ x, y, w, h, kind, tag });
}
function addBuilding(world, b, o) {
  const spec = Object.assign({
    seed: Math.floor(world.rnd() * 1e9), block: b, neon: '', sign: '', signColor: '#ff7fb8',
    trim: 'rgba(255,255,255,.14)', style: 'shop',
  }, o);
  b.buildings.push(spec); world.buildings.push(spec);
  addObstacle(world, spec.x, spec.y, spec.w, spec.h, 'building', b.type);
  return spec;
}
function addPalm(world, x, y, scale = 1, variant = 0, collide = true, color = '#2f8f66') {
  world.props.palms.push({ x, y, scale, variant, color, seed: world.rnd() * 6.28 });
  if (collide) addObstacle(world, x - 9 * scale, y - 9 * scale, 18 * scale, 18 * scale, 'tree', 'palm');
}
function addLamp(world, x, y, color = '#ffd58a') {
  world.props.lamps.push({ x, y, color });
}
function addCrate(world, x, y, w, h, color = '#9b7650', collide = true) {
  world.props.crates.push({ x, y, w, h, color });
  if (collide) addObstacle(world, x, y, w, h, 'crate', 'crate');
}
function addContainer(world, x, y, w, h, color) {
  world.props.containers.push({ x, y, w, h, color });
  addObstacle(world, x, y, w, h, 'container', 'container');
}
function addUmbrella(world, x, y, color, angle = 0, towelColor = '#ffd166') {
  world.props.umbrellas.push({ x, y, color, angle, towelColor });
}
function addBench(world, x, y, angle = 0) { world.props.benches.push({ x, y, angle }); }

function parkingLot(b, cx, cy) {
  const slips = [];
  for (const row of [-1, 1]) {
    for (const dx of [-130, 0, 130]) {
      slips.push({ x: cx + dx, y: cy + row * 126 + (row > 0 ? 2 : -6), angle: row < 0 ? -Math.PI / 2 : Math.PI / 2 });
    }
  }
  // 0..2 north row, 3..5 south row. Index 5 is reserved for the Havana van.
  b.parkingSlots = slips;
}

function makeBlock(world, c, r, rawType) {
  const rnd = world.rnd;
  const cx = C(c), cy = C(r);
  const isOceanHotel = rawType === 'hotel' && c === 5 && r === 4;
  const type = rawType;
  const district = districtAt(cx, cy);
  const b = {
    c, r, cx, cy, x: cx - CFG.BLOCK_HALF, y: cy - CFG.BLOCK_HALF, w: CFG.BLOCK_HALF * 2, h: CFG.BLOCK_HALF * 2,
    type, rawType, district, isPoi: POI_KEYS.has(type) || isOceanHotel, isOceanHotel, name: '', variant: '',
    buildings: [], pool: null, parkingSlots: null,
  };
  if (isOceanHotel) { b.isPoi = true; b.name = POI.hotel.name; }
  if (POI[type]) b.name = POI[type].name;

  switch (type) {
    case 'residential': {
      b.variant = 'homes';
      const centers = [[cx - 108, cy - 108], [cx + 108, cy - 108], [cx - 108, cy + 108], [cx + 108, cy + 108]];
      const order = [0, 1, 2, 3].sort(() => rnd() - 0.5);
      centers.forEach(([hx, hy], i) => {
        const roof = HOUSE_ROOFS[(order[i] + c + r) % HOUSE_ROOFS.length];
        addBuilding(world, b, {
          x: hx - 72, y: hy - 60, w: 144, h: 120, style: 'house',
          base: '#d7c6b2', roof: roof[0], roof2: roof[1], ridge: rnd() > 0.5 ? 'h' : 'v',
          marker: (i === 0 ? 'coral' : i === 1 ? 'yellow' : i === 2 ? 'teal' : 'cream'), accent: '#bca992',
        });
      });
      addPalm(world, cx - 198, cy - 198, 0.85, (c + r) % 2, true);
      addPalm(world, cx + 198, cy - 198, 0.8, (c + r + 1) % 2, true);
      addPalm(world, cx + 198, cy + 198, 0.9, 0, true);
      break;
    }
    case 'downtown': {
      const neon = ['#38e8ff', '#ff4fb0', '#a78bfa', '#59f7c4'][Math.floor(rnd() * 4)];
      const A = { x: cx - 202, y: cy - 203, w: 186, h: 304, style: 'tower', base: '#30384f', roof: '#414c6b', neon, label: ['AETOS', 'VICE BANK', 'HALCYON', 'NEXUS', 'ORBITAL'][Math.floor(rnd() * 5)] };
      const B = { x: cx + 18, y: cy - 198, w: 184, h: 250, style: 'tower', base: '#353046', roof: '#4a4266', neon: ['#ff8a3d', '#ff4fb0', '#38e8ff'][Math.floor(rnd() * 3)], label: ['LUMEN', 'ALTUS', 'KITE', 'ZENITH'][Math.floor(rnd() * 4)] };
      addBuilding(world, b, A); addBuilding(world, b, B);
      addPalm(world, cx - 190, cy + 192, 0.82, 1, true);
      addPalm(world, cx + 190, cy + 192, 0.9, 0, true);
      break;
    }
    case 'commercial': {
      const s1 = SHOP_SIGNS[Math.floor(rnd() * SHOP_SIGNS.length)];
      const s2 = SHOP_SIGNS[Math.floor(rnd() * SHOP_SIGNS.length)];
      addBuilding(world, b, {
        x: cx - 203, y: cy - 202, w: 180, h: 244, style: 'shop', base: ['#d98b6c', '#d8b06a', '#75a7b5', '#c97892', '#8b9bd1'][Math.floor(rnd() * 5)],
        roof: ['#6a4a44', '#6d6047', '#3f5b66', '#664257', '#47527a'][Math.floor(rnd() * 5)], sign: s1[0], signColor: s1[1], awning: ['#ff5c8a', '#ffd166', '#38e8ff', '#ff8a3d'][Math.floor(rnd() * 4)],
      });
      addBuilding(world, b, {
        x: cx + 24, y: cy - 202, w: 180, h: 214, style: 'shop', base: ['#7fb0a2', '#d18f86', '#c5a06b', '#8d93c9'][Math.floor(rnd() * 4)],
        roof: ['#395b54', '#654340', '#5a4a36', '#41466e'][Math.floor(rnd() * 4)], sign: s2[0], signColor: s2[1], awning: ['#ff8a3d', '#38e8ff', '#ff5c8a', '#a78bfa'][Math.floor(rnd() * 4)],
      });
      addPalm(world, cx - 194, cy + 190, 0.78, 0, true);
      addPalm(world, cx + 14, cy + 165, 0.82, 1, true);
      break;
    }
    case 'hotel': {
      if (isOceanHotel) {
        b.variant = 'oceanHotel';
        addBuilding(world, b, {
          x: cx - 200, y: cy - 203, w: 400, h: 220, style: 'hotel', base: '#e3b07b', roof: '#7d4c4f', neon: '#ff6aa8', sign: 'OCEAN', signColor: '#ffd0e3',
        });
        addPalm(world, cx - 196, cy + 52, 0.9, 0, true);
        addPalm(world, cx + 196, cy + 52, 0.9, 1, true);
        addUmbrella(world, cx - 160, cy + 120, '#ff4f8c', 0.2, '#ffd166');
        addUmbrella(world, cx + 160, cy + 175, '#38e8ff', -0.3, '#ff7fb8');
      } else {
        const sg = HOTEL_SIGNS[Math.floor(rnd() * HOTEL_SIGNS.length)];
        const bg = [['#dca77b', '#6e4a54'], ['#d69a9f', '#5a3e58'], ['#7fb0b8', '#355260'], ['#d8c08d', '#5c5342']][Math.floor(rnd() * 4)];
        addBuilding(world, b, {
          x: cx - 198, y: cy - 203, w: 246, h: 250, style: 'hotel', base: bg[0], roof: bg[1], neon: sg[1], sign: sg[0], signColor: sg[1],
        });
        b.pool = { x: cx + 62, y: cy - 122, w: 134, h: 132 };
        addObstacle(world, cx + 62, cy - 122, 134, 132, 'pool', 'pool');
        addPalm(world, cx + 84, cy + 64, 0.9, 0, true);
        addPalm(world, cx + 182, cy + 72, 0.84, 1, true);
        addUmbrella(world, cx + 128, cy + 170, '#ffd166', 0.3, '#38e8ff');
      }
      break;
    }
    case 'resort': {
      addBuilding(world, b, {
        x: cx - 200, y: cy - 203, w: 220, h: 258, style: 'hotel', base: '#dfa586', roof: '#5b3d59', neon: '#ff7fb8', sign: r <= 2 ? 'CORAL' : 'CABANA', signColor: '#ffe1ee',
      });
      b.pool = { x: cx + 42, y: cy - 100, w: 152, h: 164 };
      addObstacle(world, cx + 42, cy - 100, 152, 164, 'pool', 'pool');
      addPalm(world, cx + 62, cy + 86, 0.95, 0, true);
      addPalm(world, cx + 186, cy + 86, 0.9, 1, true);
      addUmbrella(world, cx + 122, cy - 150, '#ff7fb8', 0.5, '#ffd166');
      break;
    }
    case 'park': {
      const central = c === 3 && r === 3;
      b.variant = central ? 'central' : 'palmPark';
      if (central) {
        addObstacle(world, cx - 50, cy - 50, 100, 100, 'fountain', 'fountain');
        const pts = [[-162, -162], [162, -162], [-162, 162], [162, 162], [-158, -68], [158, -68], [-158, 68], [158, 68], [-68, -168], [68, 168]];
        pts.forEach(([dx, dy], i) => addPalm(world, cx + dx, cy + dy, 0.9 + (i % 3) * 0.08, i % 2, true));
        addBench(world, cx - 86, cy, Math.PI / 2); addBench(world, cx + 86, cy, Math.PI / 2);
        addBench(world, cx, cy - 86, 0); addBench(world, cx, cy + 86, 0);
      } else {
        const pts = [[-152, -148], [150, -156], [-160, 60], [158, 72], [-14, -160], [14, 152], [-60, 166], [178, -52]];
        pts.forEach(([dx, dy], i) => addPalm(world, cx + dx, cy + dy, 0.95 + (i % 3) * 0.1, (i + c) % 2, true));
        addBench(world, cx - 82, cy + 8, 0); addBench(world, cx + 82, cy - 8, Math.PI);
      }
      break;
    }
    case 'plaza': {
      b.variant = 'sunsetPlaza';
      addBuilding(world, b, {
        x: cx - 58, y: cy - 202, w: 116, h: 74, style: 'shop', base: '#d7a06f', roof: '#5e4363', sign: 'SUNSET', signColor: '#ffd166', awning: '#38e8ff',
      });
      [[-170, -140], [170, -140], [-172, 166], [172, 166]].forEach(([dx, dy], i) => addPalm(world, cx + dx, cy + dy, 0.95, i % 2, true));
      addBench(world, cx - 92, cy + 150, Math.PI); addBench(world, cx + 92, cy + 150, Math.PI);
      addUmbrella(world, cx - 145, cy + 58, '#ff4f8c', 0.4, '#ffd166');
      addUmbrella(world, cx + 145, cy + 58, '#38e8ff', -0.4, '#ff7fb8');
      break;
    }
    case 'parking': {
      b.variant = 'parking';
      parkingLot(b, cx, cy);
      break;
    }
    case 'yard': {
      b.variant = 'yard';
      addContainer(world, cx - 205, cy - 203, 170, 62, '#2a9ea0');
      addContainer(world, cx + 35, cy - 203, 170, 62, '#cd644f');
      addContainer(world, cx - 205, cy - 125, 62, 152, '#d29a3d');
      addContainer(world, cx + 143, cy - 125, 62, 152, '#7658bd');
      addCrate(world, cx - 112, cy - 76, 36, 36, '#9b7650');
      addCrate(world, cx + 76, cy - 84, 42, 40, '#b58a5d');
      break;
    }
    case 'industrial': {
      addBuilding(world, b, { x: cx - 203, y: cy - 203, w: 282, h: 236, style: 'warehouse', base: '#66707f', roof: '#7d8797', neon: '#ffb35c', sign: ['DOCKSIDE', 'TITAN', 'CARGO 9', 'IRONWORKS'][Math.floor(rnd() * 4)], signColor: '#ffcf86' });
      addBuilding(world, b, { x: cx + 94, y: cy - 195, w: 110, h: 150, style: 'warehouse', base: '#6d6270', roof: '#857486', neon: '#38e8ff', sign: 'UNIT 4', signColor: '#9fe9ff' });
      addCrate(world, cx - 182, cy + 172, 42, 36, '#9b7650');
      addCrate(world, cx - 136, cy + 180, 30, 28, '#b58a5d');
      addPalm(world, cx + 176, cy + 180, 0.78, 0, true);
      break;
    }
    case 'harbor': {
      b.variant = 'harbor';
      addBuilding(world, b, {
        x: cx - 201, y: cy - 203, w: 402, h: 238, style: 'warehouse', base: '#5c6977', roof: '#788595', neon: '#ffb35c', sign: 'PORT 9', signColor: '#ffd48a', big: true,
      });
      addCrate(world, cx - 202, cy + 72, 48, 44, '#9b7650');
      addCrate(world, cx + 150, cy + 64, 46, 46, '#4e8f99');
      break;
    }
    case 'safehouse': {
      b.variant = 'villa';
      addBuilding(world, b, {
        x: cx - 190, y: cy - 203, w: 380, h: 215, style: 'villa', base: '#e6cfae', roof: '#b9584c', roof2: '#96433b', neon: '#ff6aa8', sign: 'CASA ROSA', signColor: '#ffe3ec',
      });
      addPalm(world, cx - 197, cy + 58, 0.88, 0, true);
      addPalm(world, cx + 197, cy + 185, 0.82, 1, true);
      addUmbrella(world, cx - 164, cy + 108, '#ffd166', 0.2, '#4dffb8');
      break;
    }
    case 'ammo': {
      b.variant = 'ammo';
      addBuilding(world, b, {
        x: cx - 195, y: cy - 203, w: 390, h: 224, style: 'ammo', base: '#6f4f42', roof: '#3b3037', neon: '#ffb84d', sign: 'AMMU-NATION', signColor: '#ffcc70',
      });
      addCrate(world, cx - 197, cy + 140, 36, 36, '#8e6c46');
      addCrate(world, cx + 163, cy + 160, 36, 34, '#6f8b58');
      break;
    }
    case 'burger': {
      b.variant = 'diner';
      addBuilding(world, b, {
        x: cx - 190, y: cy - 203, w: 380, h: 214, style: 'diner', base: '#e26a7a', roof: '#f1e0c8', neon: '#ffd166', sign: 'BURGER TIDE', signColor: '#fff0b8', accent: '#38e8ff',
      });
      addUmbrella(world, cx - 166, cy + 128, '#38e8ff', 0.2, '#ffd166');
      addUmbrella(world, cx + 166, cy + 128, '#ff5c8a', -0.2, '#ffd166');
      break;
    }
    case 'police': {
      b.variant = 'police';
      addBuilding(world, b, {
        x: cx - 200, y: cy - 203, w: 400, h: 226, style: 'police', base: '#40557a', roof: '#2f4164', neon: '#58a6ff', sign: 'VCPD', signColor: '#cfe4ff',
      });
      addPalm(world, cx - 196, cy + 54, 0.8, 0, true);
      addPalm(world, cx + 196, cy + 54, 0.8, 1, true);
      break;
    }
    case 'club': {
      b.variant = 'club';
      addBuilding(world, b, {
        x: cx - 195, y: cy - 203, w: 292, h: 214, style: 'club', base: '#2b2344', roof: '#1d1833', neon: '#ff3fa4', sign: 'NEON', signColor: '#ff8ad0', accent: '#38e8ff',
      });
      b.pool = null;
      addPalm(world, cx + 178, cy - 170, 0.84, 0, true);
      addBench(world, cx + 170, cy + 150, Math.PI / 2);
      break;
    }
    case 'garage': {
      b.variant = 'garage';
      addBuilding(world, b, {
        x: cx - 203, y: cy - 203, w: 406, h: 230, style: 'garage', base: '#566170', roof: '#79828f', neon: '#38e8ff', sign: 'CHROME', signColor: '#a9f4ff',
      });
      addCrate(world, cx - 200, cy + 150, 26, 56, '#4b5563');
      addCrate(world, cx + 174, cy + 150, 26, 56, '#b33b55');
      break;
    }
    case 'hospital': {
      b.variant = 'hospital';
      addBuilding(world, b, {
        x: cx - 195, y: cy - 203, w: 390, h: 220, style: 'hospital', base: '#e4e8ee', roof: '#c7d0dc', neon: '#ff5d73', sign: 'ST. LUCY', signColor: '#ffffff',
      });
      addPalm(world, cx - 197, cy + 60, 0.8, 0, true);
      addPalm(world, cx + 197, cy + 60, 0.8, 1, true);
      break;
    }
    default: {
      addBuilding(world, b, { x: cx - 180, y: cy - 180, w: 360, h: 250, style: 'shop', base: '#b07a6e', roof: '#5f4c58', sign: 'VICE', signColor: '#ff8ad0' });
    }
  }

  // Street lamps on two corners of every block.
  const lampColor = district.id === 'havana' || district.id === 'palm' ? '#ffcf86' : district.id === 'ocean' || district.id === 'venice' ? '#ff9dcc' : district.id === 'harbor' ? '#a7f3e2' : '#bfe9ff';
  addLamp(world, b.x + 12, b.y + 12, lampColor);
  addLamp(world, b.x + b.w - 12, b.y + b.h - 12, lampColor);
  return b;
}

export function createWorld() {
  const world = {
    obstacles: [], buildings: [], blocks: [], parkingLots: [],
    props: { palms: [], lamps: [], umbrellas: [], benches: [], containers: [], crates: [], huts: [] },
    rnd: mulberry32(865612),
  };
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      const b = makeBlock(world, c, r, GRID[r][c]);
      world.blocks.push(b);
      if (b.parkingSlots) world.parkingLots.push({ c, r, cx: b.cx, cy: b.cy, slots: b.parkingSlots });
    }
  }
  // Border park strips — palms, benches and jogging path (kept clear of roads except the outer ring).
  const rnd = mulberry32(424242);
  world.rnd = rnd;
  for (let x = 470; x <= 4050; x += 520) {
    addPalm(world, x, 112 + (rnd() - 0.5) * 18, 0.95 + rnd() * 0.2, Math.floor(rnd() * 2), true);
    addPalm(world, x + 240, 4688 + (rnd() - 0.5) * 16, 0.95 + rnd() * 0.2, Math.floor(rnd() * 2), true);
  }
  for (let y = 520; y <= 4250; y += 520) {
    addPalm(world, 114 + (rnd() - 0.5) * 16, y, 0.95 + rnd() * 0.2, Math.floor(rnd() * 2), true);
  }
  addBench(world, 760, 158, 0); addBench(world, 1960, 158, 0); addBench(world, 3160, 158, 0);
  addBench(world, 1160, 4642, Math.PI); addBench(world, 2560, 4642, Math.PI); addBench(world, 3860, 4642, Math.PI);

  // Beach palms, umbrellas and lifeguard huts.
  const beachYs = [520, 980, 1460, 1900, 2380, 2860, 3820, 4260, 4610];
  beachYs.forEach((y, i) => {
    addPalm(world, 4612 + (i % 2) * 18, y, 0.96 + (i % 3) * 0.1, i % 2, true, i % 2 ? '#2c8a64' : '#35986f');
    addPalm(world, 4796 - (i % 2) * 28, y + 150, 1.02 + (i % 2) * 0.12, (i + 1) % 2, true, '#2f9270');
  });
  const bColors = ['#ff4f8c', '#38e8ff', '#ffd166', '#a78bfa', '#ff8a3d', '#4dffb8'];
  const uYs = [750, 1220, 1700, 2180, 2640, 3580, 4010, 4420];
  uYs.forEach((y, i) => {
    addUmbrella(world, 4680 + (i % 2) * 58, y, bColors[i % bColors.length], (i % 4) * 0.4, bColors[(i + 2) % bColors.length]);
    if (i % 2 === 0) addUmbrella(world, 4738, y + 150, bColors[(i + 3) % bColors.length], -0.3, bColors[(i + 1) % bColors.length]);
  });
  world.props.huts.push({ x: 4790, y: 1548, w: 48, h: 42, color: '#ff6f91' }, { x: 4786, y: 4030, w: 48, h: 42, color: '#3ec6d6' });
  addObstacle(world, 4790, 1548, 48, 42, 'hut', 'hut');
  addObstacle(world, 4786, 4030, 48, 42, 'hut', 'hut');

  // Pier benches.
  addBench(world, 5010, 3272, 0); addBench(world, 5010, 3328, Math.PI); addBench(world, 5180, 3272, 0);
  world.pier = { x0: CFG.BEACH_START + 6, x1: 5286, y: CFG.PIER_Y, half: CFG.PIER_HALF, deckX: 5178 };
  return world;
}

/* ==========================================================================
   Render helpers
   ========================================================================== */
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function inView(v, x, y, m = 0) { return x >= v.x0 - m && x <= v.x1 + m && y >= v.y0 - m && y <= v.y1 + m; }
function rectInView(v, x, y, w, h, m = 0) { return x + w >= v.x0 - m && x <= v.x1 + m && y + h >= v.y0 - m && y <= v.y1 + m; }
function blockInView(b, v, m = 40) { return b.x + b.w >= v.x0 - m && b.x <= v.x1 + m && b.y + b.h >= v.y0 - m && b.y <= v.y1 + m; }
function shade(hex, k) {
  const h = (hex || '#8a7f78').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (k >= 0) { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
  else { r *= 1 + k; g *= 1 + k; b *= 1 + k; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function hexA(hex, a) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/* ==========================================================================
   GROUND LAYER — ocean, beach, roads, markings, block paving, pools
   ========================================================================== */
export function drawGround(ctx, w, v, t) {
  const { BEACH_START, OCEAN_START, WORLD_W, WORLD_H, PIER_Y, PIER_HALF } = CFG;

  // ---- Ocean ----
  if (v.x1 > OCEAN_START - 30) {
    const ox = Math.max(OCEAN_START - 20, v.x0);
    const oy = Math.max(0, v.y0), oh = Math.min(WORLD_H, v.y1) - oy;
    if (oy < WORLD_H && oh > 0 && v.x1 > ox) {
      const g = ctx.createLinearGradient(OCEAN_START, 0, WORLD_W, 0);
      g.addColorStop(0, '#1f83a9'); g.addColorStop(0.35, '#12618f'); g.addColorStop(1, '#0a3566');
      ctx.fillStyle = g; ctx.fillRect(ox, oy, v.x1 - ox + 20, oh);
      ctx.save(); ctx.beginPath(); ctx.rect(ox, oy, v.x1 - ox + 20, oh); ctx.clip();
      ctx.lineWidth = 2.2;
      for (let row = Math.floor(oy / 56) * 56 - 56; row < v.y1 + 60; row += 56) {
        ctx.strokeStyle = 'rgba(180,240,255,.12)';
        ctx.beginPath();
        for (let x = ox - 20; x < v.x1 + 80; x += 96) {
          const yy = row + Math.sin((x * 0.012) + t * 0.75 + row * 0.05) * 6;
          if (x === ox - 20) ctx.moveTo(x, yy);
          ctx.quadraticCurveTo(x + 24, yy - 9, x + 48, yy);
          ctx.quadraticCurveTo(x + 72, yy + 9, x + 96, yy);
        }
        ctx.stroke();
      }
      // sun glitter streaks
      for (let i = 0; i < 26; i++) {
        const gx = OCEAN_START + 40 + ((i * 197) % 330);
        const gy = (i * 733 + 300) % WORLD_H;
        if (gy < v.y0 - 40 || gy > v.y1 + 40) continue;
        const len = 26 + ((i * 53) % 46) + Math.sin(t * 1.5 + i) * 8;
        ctx.strokeStyle = `rgba(255,236,190,${0.14 + 0.1 * Math.sin(t * 1.2 + i * 2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(gx - len / 2, gy); ctx.lineTo(gx + len / 2, gy); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // ---- Beach sand ----
  if (v.x1 > BEACH_START - 10) {
    const bx0 = Math.max(BEACH_START, v.x0), bx1 = Math.min(OCEAN_START + 14, v.x1);
    const by0 = Math.max(0, v.y0), by1 = Math.min(WORLD_H, v.y1);
    if (bx1 > bx0 && by1 > by0) {
      const g = ctx.createLinearGradient(BEACH_START, 0, OCEAN_START, 0);
      g.addColorStop(0, '#c8a069'); g.addColorStop(0.25, '#e0bd84'); g.addColorStop(0.9, '#efd59e'); g.addColorStop(1, '#d6ba86');
      ctx.fillStyle = g; ctx.fillRect(bx0, by0, bx1 - bx0, by1 - by0);
      // sand ripples
      ctx.strokeStyle = 'rgba(120,84,45,.16)'; ctx.lineWidth = 2;
      for (let row = Math.floor(by0 / 74) * 74; row < by1 + 74; row += 74) {
        ctx.beginPath();
        for (let x = bx0; x < bx1 + 30; x += 44) {
          const yy = row + Math.sin(x * 0.035 + row) * 5;
          if (x === bx0) ctx.moveTo(x, yy); else ctx.quadraticCurveTo(x - 22, yy - 8, x, yy);
        }
        ctx.stroke();
      }
      // wet shoreline band
      const wg = ctx.createLinearGradient(OCEAN_START - 52, 0, OCEAN_START + 10, 0);
      wg.addColorStop(0, 'rgba(90,130,140,0)'); wg.addColorStop(1, 'rgba(40,90,105,.5)');
      ctx.fillStyle = wg; ctx.fillRect(Math.max(OCEAN_START - 52, bx0), by0, Math.min(OCEAN_START + 10, bx1) - Math.max(OCEAN_START - 52, bx0), by1 - by0);
      // animated foam line
      const fx = OCEAN_START - 6 + Math.sin(t * 0.9) * 7;
      ctx.strokeStyle = 'rgba(255,255,255,.72)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let y = Math.floor(by0 / 80) * 80 - 80; y <= by1 + 80; y += 40) {
        const x = fx + Math.sin(y * 0.021 + t * 1.25) * 8 + Math.sin(y * 0.006 - t * 0.5) * 12;
        if (y === Math.floor(by0 / 80) * 80 - 80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let y = Math.floor(by0 / 80) * 80 - 80; y <= by1 + 80; y += 40) {
        const x = fx - 28 + Math.sin(y * 0.017 + t * 1.0 + 1.3) * 12;
        if (y === Math.floor(by0 / 80) * 80 - 80) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  // ---- Border park lawns ----
  if (v.y0 < 236) { ctx.fillStyle = '#2d6249'; ctx.fillRect(0, 0, BEACH_START, 236); drawLawnStripes(ctx, 0, 0, BEACH_START, 236); }
  if (v.y1 > 4564) { ctx.fillStyle = '#2d6249'; ctx.fillRect(0, 4564, BEACH_START, 236); drawLawnStripes(ctx, 0, 4564, BEACH_START, 236); }
  if (v.x0 < 236) { ctx.fillStyle = '#2d6249'; ctx.fillRect(0, 236, 236, 4328); drawLawnStripes(ctx, 0, 236, 236, 4328); }
  // border jogging path
  ctx.strokeStyle = '#c7ad8c'; ctx.lineWidth = 20; ctx.setLineDash([]);
  if (v.y0 < 236) { ctx.beginPath(); ctx.moveTo(236, 126); ctx.lineTo(BEACH_START, 126); ctx.stroke(); }
  if (v.y1 > 4564) { ctx.beginPath(); ctx.moveTo(236, 4674); ctx.lineTo(BEACH_START, 4674); ctx.stroke(); }
  if (v.x0 < 236) { ctx.beginPath(); ctx.moveTo(126, 236); ctx.lineTo(126, 4564); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1.5; ctx.setLineDash([16, 18]);
  if (v.y0 < 236) { ctx.beginPath(); ctx.moveTo(236, 126); ctx.lineTo(BEACH_START, 126); ctx.stroke(); }
  if (v.y1 > 4564) { ctx.beginPath(); ctx.moveTo(236, 4674); ctx.lineTo(BEACH_START, 4674); ctx.stroke(); }
  if (v.x0 < 236) { ctx.beginPath(); ctx.moveTo(126, 236); ctx.lineTo(126, 4564); ctx.stroke(); }
  ctx.setLineDash([]);

  // ---- City asphalt ----
  ctx.fillStyle = '#222633';
  ctx.fillRect(236, 236, BEACH_START - 236, 4328);

  // ---- Lane markings ----
  drawRoadMarkings(ctx, v);

  // ---- Crosswalks at intersections ----
  const RH = CFG.ROAD_HALF;
  for (let i = 0; i < 8; i++) {
    const ix = R(i);
    for (let j = 0; j < 8; j++) {
      const iy = R(j);
      if (!inView(v, ix, iy, 150)) continue;
      drawCrosswalk(ctx, ix, iy, RH);
    }
  }

  // ---- Pier deck ----
  if (v.x1 > BEACH_START && rectInView(v, BEACH_START, PIER_Y - PIER_HALF - 10, 740, PIER_HALF * 2 + 20, 0)) {
    drawPier(ctx, w, t);
  }

  // ---- Blocks ----
  for (const b of w.blocks) {
    if (!blockInView(b, v, 20)) continue;
    drawBlockGround(ctx, b, t);
  }
}

function drawLawnStripes(ctx, x, y, w, h) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.035)';
  for (let i = -h; i < w + h; i += 84) ctx.fillRect(x + i, y, 42, h + 0);
  if (w > h) { ctx.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < w; i += 168) ctx.fillRect(x + i, y, 84, h); }
  else { ctx.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < h; i += 168) ctx.fillRect(x, y + i, w, 84); }
  ctx.restore();
}

function drawRoadMarkings(ctx, v) {
  const { ROAD_HALF: RH, BEACH_START } = CFG;
  const lo = 236, hi = BEACH_START; // 4564
  ctx.lineCap = 'butt';
  // Vertical roads
  for (let i = 0; i < 8; i++) {
    const x = R(i);
    if (x < v.x0 - 80 || x > v.x1 + 80) continue;
    for (let k = 0; k < 7; k++) {
      const y0 = R(k) + RH + 18, y1 = R(k + 1) - RH - 18;
      if (y1 < v.y0 || y0 > v.y1) continue;
      drawLaneSegment(ctx, x, y0, x, y1, true, v);
    }
  }
  // Horizontal roads
  for (let j = 0; j < 8; j++) {
    const y = R(j);
    if (y < v.y0 - 80 || y > v.y1 + 80) continue;
    for (let k = 0; k < 7; k++) {
      const x0 = R(k) + RH + 18, x1 = R(k + 1) - RH - 18;
      if (x1 < v.x0 || x0 > v.x1) continue;
      drawLaneSegment(ctx, x0, y, x1, y, false, v);
    }
  }
  // Outer road stubs at map border edges (to the beach / border strips)
  ctx.strokeStyle = 'rgba(230,190,80,.55)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(R(0) - 3, lo); ctx.lineTo(R(0) - 3, R(0) - RH - 14); ctx.moveTo(R(0) + 3, lo); ctx.lineTo(R(0) + 3, R(0) - RH - 14); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const x = R(i);
    ctx.beginPath(); ctx.moveTo(x - 3, lo); ctx.lineTo(x - 3, R(0) - RH); ctx.moveTo(x + 3, lo); ctx.lineTo(x + 3, R(0) - RH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 3, R(7) + RH); ctx.lineTo(x - 3, hi); ctx.moveTo(x + 3, R(7) + RH); ctx.lineTo(x + 3, hi); ctx.stroke();
  }
  for (let j = 0; j < 8; j++) {
    const y = R(j);
    ctx.beginPath(); ctx.moveTo(lo, y - 3); ctx.lineTo(R(0) - RH, y - 3); ctx.moveTo(lo, y + 3); ctx.lineTo(R(0) - RH, y + 3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(R(7) + RH, y - 3); ctx.lineTo(hi, y - 3); ctx.moveTo(R(7) + RH, y + 3); ctx.lineTo(hi, y + 3); ctx.stroke();
  }
}

function drawLaneSegment(ctx, x0, y0, x1, y1, vertical, v) {
  const len = vertical ? y1 - y0 : x1 - x0;
  if (len <= 0) return;
  // center double yellow
  ctx.strokeStyle = 'rgba(236,194,86,.78)'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  if (vertical) { ctx.moveTo(x0 - 3.2, y0); ctx.lineTo(x1 - 3.2, y1); ctx.moveTo(x0 + 3.2, y0); ctx.lineTo(x1 + 3.2, y1); }
  else { ctx.moveTo(x0, y0 - 3.2); ctx.lineTo(x1, y1 - 3.2); ctx.moveTo(x0, y0 + 3.2); ctx.lineTo(x1, y1 + 3.2); }
  ctx.stroke();
  // dashed lane lines
  ctx.strokeStyle = 'rgba(215,224,240,.42)'; ctx.lineWidth = 2.4; ctx.setLineDash([24, 26]);
  ctx.lineCap = 'butt';
  ctx.beginPath();
  if (vertical) { ctx.moveTo(x0 - 32, y0); ctx.lineTo(x1 - 32, y1); ctx.moveTo(x0 + 32, y0); ctx.lineTo(x1 + 32, y1); }
  else { ctx.moveTo(x0, y0 - 32); ctx.lineTo(x1, y1 - 32); ctx.moveTo(x0, y0 + 32); ctx.lineTo(x1, y1 + 32); }
  ctx.stroke();
  ctx.setLineDash([]);
  // edge lines
  ctx.strokeStyle = 'rgba(210,220,236,.25)'; ctx.lineWidth = 2;
  ctx.beginPath();
  if (vertical) { ctx.moveTo(x0 - 58, y0); ctx.lineTo(x1 - 58, y1); ctx.moveTo(x0 + 58, y0); ctx.lineTo(x1 + 58, y1); }
  else { ctx.moveTo(x0, y0 - 58); ctx.lineTo(x1, y1 - 58); ctx.moveTo(x0, y0 + 58); ctx.lineTo(x1, y1 + 58); }
  ctx.stroke();
}

function drawCrosswalk(ctx, ix, iy, RH) {
  ctx.fillStyle = 'rgba(226,232,242,.58)';
  const off = RH + 13;
  const yN = iy - off - 18, yS = iy + off + 2;
  for (let x = ix - RH + 9; x <= ix + RH - 15; x += 19) {
    ctx.fillRect(x, yN, 9, 17);
    ctx.fillRect(x, yS, 9, 17);
  }
  const xW = ix - off - 18, xE = ix + off + 2;
  for (let y = iy - RH + 9; y <= iy + RH - 15; y += 19) {
    if (xW > 236) ctx.fillRect(xW, y, 17, 9);
    if (xE + 17 < CFG.BEACH_START) ctx.fillRect(xE, y, 17, 9);
  }
}

function drawPier(ctx, w, t) {
  const { BEACH_START, PIER_Y, PIER_HALF } = CFG;
  const x0 = BEACH_START + 4, x1 = 5288, y0 = PIER_Y - PIER_HALF, h = PIER_HALF * 2;
  ctx.fillStyle = 'rgba(4,14,24,.35)'; rr(ctx, x0 + 8, y0 + 14, x1 - x0, h, 8); ctx.fill();
  ctx.fillStyle = '#8a6847'; rr(ctx, x0, y0, x1 - x0, h, 8); ctx.fill();
  ctx.fillStyle = 'rgba(255,225,190,.15)'; ctx.fillRect(x0, y0, x1 - x0, 7);
  ctx.strokeStyle = 'rgba(48,30,18,.35)'; ctx.lineWidth = 2;
  for (let x = x0 + 14; x < x1; x += 26) { ctx.beginPath(); ctx.moveTo(x, y0 + 3); ctx.lineTo(x, y0 + h - 3); ctx.stroke(); }
  ctx.strokeStyle = '#c7a475'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0 + 4); ctx.lineTo(5168, y0 + 4); ctx.moveTo(x0, y0 + h - 4); ctx.lineTo(5168, y0 + h - 4); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,210,.45)'; ctx.lineWidth = 1.5;
  for (let x = x0 + 30; x < 5160; x += 110) {
    ctx.beginPath(); ctx.moveTo(x, y0 + 4); ctx.lineTo(x, y0 + h - 4); ctx.stroke();
  }
  // end pavilion deck
  const dx = 5170, dw = 122, dy = PIER_Y - 94, dh = 188;
  ctx.fillStyle = 'rgba(4,14,24,.35)'; rr(ctx, dx + 8, dy + 12, dw, dh, 12); ctx.fill();
  ctx.fillStyle = '#9a7854'; rr(ctx, dx, dy, dw, dh, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(60,38,20,.3)'; ctx.lineWidth = 2;
  for (let yy = dy + 18; yy < dy + dh; yy += 26) { ctx.beginPath(); ctx.moveTo(dx + 4, yy); ctx.lineTo(dx + dw - 4, yy); ctx.stroke(); }
  // neon sign bars
  ctx.shadowColor = '#ff4fa3'; ctx.shadowBlur = 16; ctx.strokeStyle = '#ff7cc2'; ctx.lineWidth = 3;
  rr(ctx, 5196, dy + 18, 70, 34, 8); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffe1ef'; ctx.font = '700 12px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('VICE PIER', 5231, dy + 36);
}

function drawBlockGround(ctx, b, t) {
  const { cx, cy } = b;
  // sidewalk slab
  rr(ctx, cx - 236, cy - 236, 472, 472, 12); ctx.fillStyle = '#8e93a3'; ctx.fill();
  ctx.strokeStyle = '#3d4252'; ctx.lineWidth = 3; ctx.stroke();
  // sidewalk joints
  ctx.save(); rr(ctx, cx - 234, cy - 234, 468, 468, 11); ctx.clip();
  ctx.strokeStyle = 'rgba(22,26,40,.16)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let d = -212; d <= 212; d += 53) { ctx.moveTo(cx - 236, cy + d); ctx.lineTo(cx + 236, cy + d); ctx.moveTo(cx + d, cy - 236); ctx.lineTo(cx + d, cy + 236); }
  ctx.stroke(); ctx.restore();

  // lot base
  const type = b.type;
  let lotColor = '#8c7f7c';
  if (type === 'residential' || type === 'park') lotColor = '#2f7052';
  else if (type === 'downtown' || type === 'commercial' || type === 'plaza') lotColor = '#6e7487';
  else if (type === 'parking') lotColor = '#2c313f';
  else if (type === 'yard' || type === 'harbor' || type === 'industrial') lotColor = '#666c77';
  else if (type === 'hotel' || type === 'resort' || type === 'safehouse') lotColor = '#a3938a';
  rr(ctx, cx - 214, cy - 214, 428, 428, 9); ctx.fillStyle = lotColor; ctx.fill();
  ctx.strokeStyle = 'rgba(10,12,22,.45)'; ctx.lineWidth = 2.5; ctx.stroke();

  // lot material details
  if (type === 'residential') {
    ctx.save(); rr(ctx, cx - 212, cy - 212, 424, 424, 8); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.045)';
    for (let i = 0; i < 8; i++) ctx.fillRect(cx - 214, cy - 214 + i * 54, 428, 27);
    ctx.restore();
    // paths from houses
    ctx.fillStyle = '#c1b6a8';
    for (const dx of [-108, 108]) {
      ctx.fillRect(cx + dx - 14, cy - 214, 28, 48);
      ctx.fillRect(cx + dx - 14, cy + 168, 28, 46);
      ctx.fillRect(cx + dx - 14, cy - 50, 28, 100);
    }
  } else if (type === 'park') {
    drawParkGround(ctx, b, t);
  } else if (type === 'plaza') {
    ctx.save(); rr(ctx, cx - 212, cy - 212, 424, 424, 8); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1.5;
    for (let d = -212; d <= 212; d += 42) { ctx.beginPath(); ctx.moveTo(cx + d, cy - 212); ctx.lineTo(cx + d, cy + 212); ctx.moveTo(cx - 212, cy + d); ctx.lineTo(cx + 212, cy + d); ctx.stroke(); }
    // circular mosaic
    ctx.fillStyle = '#9c8a94'; ctx.beginPath(); ctx.arc(cx, cy + 22, 118, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ff8ab8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy + 22, 110, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#7fe9ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy + 22, 88, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,209,102,.8)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 24, cy + 22 + Math.sin(a) * 24);
      ctx.lineTo(cx + Math.cos(a + 0.25) * 82, cy + 22 + Math.sin(a + 0.25) * 82);
      ctx.lineTo(cx + Math.cos(a - 0.25) * 82, cy + 22 + Math.sin(a - 0.25) * 82);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  } else if (type === 'parking') {
    ctx.strokeStyle = 'rgba(240,240,250,.62)'; ctx.lineWidth = 3.5; ctx.lineCap = 'butt';
    ctx.beginPath();
    for (const dx of [-165, -95, -35, 35, 95, 165]) {
      ctx.moveTo(cx + dx, cy - 178); ctx.lineTo(cx + dx, cy - 90);
      ctx.moveTo(cx + dx, cy + 88); ctx.lineTo(cx + dx, cy + 176);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,210,90,.5)'; ctx.lineWidth = 3; ctx.setLineDash([18, 16]);
    ctx.beginPath(); ctx.moveTo(cx - 190, cy + 1); ctx.lineTo(cx + 190, cy + 1); ctx.stroke(); ctx.setLineDash([]);
    // accessible blue bay
    ctx.fillStyle = 'rgba(56,150,255,.24)'; ctx.fillRect(cx - 165, cy - 90, 70, 90);
  } else if (type === 'yard' || type === 'harbor' || type === 'industrial') {
    ctx.save(); rr(ctx, cx - 212, cy - 212, 424, 424, 8); ctx.clip();
    ctx.strokeStyle = 'rgba(18,22,32,.22)'; ctx.lineWidth = 2;
    for (let d = -212; d <= 212; d += 71) { ctx.beginPath(); ctx.moveTo(cx + d, cy - 212); ctx.lineTo(cx + d, cy + 212); ctx.moveTo(cx - 212, cy + d); ctx.lineTo(cx + 212, cy + d); ctx.stroke(); }
    // hazard stripe along south
    for (let x = cx - 208, i = 0; x < cx + 208; x += 26, i++) {
      ctx.fillStyle = i % 2 ? 'rgba(255,205,80,.55)' : 'rgba(20,22,28,.55)';
      ctx.beginPath(); ctx.moveTo(x, cy + 204); ctx.lineTo(x + 16, cy + 204); ctx.lineTo(x + 26, cy + 213); ctx.lineTo(x + 10, cy + 213); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  } else {
    // warm tile / plaza paving
    ctx.save(); rr(ctx, cx - 212, cy - 212, 424, 424, 8); ctx.clip();
    ctx.strokeStyle = 'rgba(30,24,30,.12)'; ctx.lineWidth = 1.5;
    for (let d = -212; d <= 212; d += 48) { ctx.beginPath(); ctx.moveTo(cx + d, cy - 212); ctx.lineTo(cx + d, cy + 212); ctx.moveTo(cx - 212, cy + d); ctx.lineTo(cx + 212, cy + d); ctx.stroke(); }
    ctx.restore();
  }

  // Hotel / resort pools
  if (b.pool) drawPool(ctx, b.pool, t);
}

function drawParkGround(ctx, b, t) {
  const { cx, cy } = b;
  ctx.save(); rr(ctx, cx - 212, cy - 212, 424, 424, 8); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.045)';
  for (let i = 0; i < 8; i++) ctx.fillRect(cx - 214, cy - 214 + i * 54, 428, 27);
  if (b.variant === 'central') {
    // cross paths + ring
    ctx.fillStyle = '#c8ad86'; ctx.fillRect(cx - 30, cy - 214, 60, 428); ctx.fillRect(cx - 214, cy - 30, 428, 60);
    ctx.beginPath(); ctx.arc(cx, cy, 94, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2f7052'; ctx.beginPath(); ctx.arc(cx, cy, 65, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,14,.2)'; ctx.lineWidth = 2;
    for (let r = 118; r <= 180; r += 31) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
    // flower beds
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      const fx = cx + Math.cos(a) * 136, fy = cy + Math.sin(a) * 136;
      ctx.fillStyle = i % 2 ? '#ff6f9f' : '#ffd166';
      for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(fx + Math.cos(k * 2.1) * 15, fy + Math.sin(k * 2.1) * 11, 4, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#255c43'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(fx + Math.cos(k * 2.7 + 1) * 19, fy + Math.sin(k * 2.7 + 1) * 14, 3, 0, Math.PI * 2); ctx.fill(); }
    }
  } else {
    ctx.fillStyle = '#c8ad86';
    ctx.beginPath(); ctx.arc(cx, cy, 74, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 18, cy - 214, 36, 140); ctx.fillRect(cx - 18, cy + 74, 36, 140);
    ctx.fillRect(cx - 214, cy - 18, 140, 36); ctx.fillRect(cx + 74, cy - 18, 140, 36);
    ctx.fillStyle = '#28624a'; ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(200,173,134,.6)'; ctx.lineWidth = 3;
    for (let r = 30; r <= 180; r += 34) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
  }
  ctx.restore();
}

function drawPool(ctx, p, t) {
  ctx.fillStyle = '#e9dccd'; rr(ctx, p.x - 8, p.y - 8, p.w + 16, p.h + 16, 14); ctx.fill();
  const g = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y + p.h);
  g.addColorStop(0, '#46d7ef'); g.addColorStop(0.55, '#229ccf'); g.addColorStop(1, '#1a6fae');
  ctx.fillStyle = g; rr(ctx, p.x, p.y, p.w, p.h, 11); ctx.fill();
  ctx.save(); rr(ctx, p.x, p.y, p.w, p.h, 11); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 6; i++) {
    const yy = p.y + 16 + ((i * 27 + t * 9) % (p.h - 12));
    ctx.beginPath();
    for (let x = p.x + 6; x < p.x + p.w - 6; x += 22) {
      const y = yy + Math.sin(x * 0.08 + t * 1.6 + i) * 3;
      if (x === p.x + 6) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(p.x + p.w * 0.5, p.y); ctx.lineTo(p.x + p.w * 0.5, p.y + p.h); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; rr(ctx, p.x, p.y, p.w, p.h, 11); ctx.stroke();
}

/* ==========================================================================
   STRUCTURES — buildings, containers, fountain, lifeguard huts
   ========================================================================== */
/* ==========================================================================
   PSEUDO-3D BUILDING ELEVATIONS
   Each footprint gets a south-facing extruded facade (kept inside its block)
   so the top-down city reads as a tilted 3D world: lit windows, shop fronts,
   shutters, doors, cornices and cast shadows.
   ========================================================================== */
const WALL_STYLES = {
  house:     { h: 27, rows: 1, kind: 'house' },
  villa:     { h: 40, rows: 1, kind: 'villa' },
  tower:     { h: 86, rows: 5, kind: 'tower' },
  warehouse: { h: 58, rows: 1, kind: 'warehouse' },
  hospital:  { h: 64, rows: 3, kind: 'hospital' },
  police:    { h: 60, rows: 2, kind: 'police' },
  garage:    { h: 52, rows: 1, kind: 'garage' },
  ammo:      { h: 50, rows: 1, kind: 'ammo' },
  diner:     { h: 48, rows: 1, kind: 'diner' },
  club:      { h: 58, rows: 1, kind: 'club' },
  hotel:     { h: 72, rows: 4, kind: 'hotel' },
  shop:      { h: 46, rows: 1, kind: 'shop' },
};

export function wallHeight(b, bd) {
  const st = WALL_STYLES[bd.style] || WALL_STYLES.shop;
  const avail = (b.cy + CFG.BLOCK_HALF - 10) - (bd.y + bd.h);
  return Math.max(0, Math.min(st.h, avail));
}

function wallRoundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.closePath();
}

function drawWindow(ctx, x, y, w, h, lit, night, tint) {
  ctx.fillStyle = 'rgba(6,8,18,.72)';
  wallRoundRect(ctx, x - 1.5, y - 1.5, w + 3, h + 3, 2.5); ctx.fill();
  if (lit) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#fff0bd'); g.addColorStop(1, tint || '#ffc46b');
    ctx.fillStyle = g;
  } else {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, night > 0.3 ? '#1a2947' : '#9bd9ff');
    g.addColorStop(0.55, night > 0.3 ? '#0c1630' : '#3f74b8');
    g.addColorStop(1, '#0b1226');
    ctx.fillStyle = g;
  }
  wallRoundRect(ctx, x, y, w, h, 1.8); ctx.fill();
  // mullion + reflection streak
  ctx.strokeStyle = 'rgba(8,10,20,.5)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  if (!lit) {
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x + w * 0.16, y + h * 0.75); ctx.lineTo(x + w * 0.42, y + h * 0.2); ctx.stroke();
  } else if (night > 0.2) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const rg = ctx.createRadialGradient(x + w / 2, y + h / 2, 1, x + w / 2, y + h / 2, Math.max(w, h) * 1.5);
    rg.addColorStop(0, `rgba(255,205,120,${0.3 * night})`); rg.addColorStop(1, 'rgba(255,205,120,0)');
    ctx.fillStyle = rg; ctx.fillRect(x - w * 1.6, y - h * 1.6, w * 4.2, h * 4.2);
    ctx.restore();
  }
}

function drawBuildingWall(ctx, b, bd, wh, t, night) {
  if (wh < 8) return;
  const st = WALL_STYLES[bd.style] || WALL_STYLES.shop;
  const kind = st.kind, rnd = mulberry32(bd.seed + 7919);
  const x = bd.x, w = bd.w, top = bd.y + bd.h - 1, bot = top + wh;
  const base = bd.base || '#8a7f78', neon = bd.neon || bd.signColor || '#ffd166';

  ctx.save();
  // ambient occlusion on the pavement in front of the facade
  const ao = ctx.createLinearGradient(0, bot, 0, bot + Math.min(46, wh * 0.5));
  ao.addColorStop(0, 'rgba(3,5,12,.5)'); ao.addColorStop(1, 'rgba(3,5,12,0)');
  ctx.fillStyle = ao; ctx.fillRect(x - 3, bot, w + 6, Math.min(46, wh * 0.5));

  // facade base gradient (top catches light, bottom in shade)
  const g = ctx.createLinearGradient(0, top, 0, bot);
  g.addColorStop(0, shade(base, 0.06)); g.addColorStop(0.55, shade(base, -0.2)); g.addColorStop(1, shade(base, -0.46));
  ctx.fillStyle = g;
  wallRoundRect(ctx, x, top, w, wh, 4); ctx.fill();

  // side shading for volume
  const side = ctx.createLinearGradient(x, 0, x + w, 0);
  side.addColorStop(0, 'rgba(0,0,0,.26)'); side.addColorStop(0.16, 'rgba(0,0,0,0)');
  side.addColorStop(0.82, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(255,240,210,.12)');
  ctx.fillStyle = side; wallRoundRect(ctx, x, top, w, wh, 4); ctx.fill();

  // material seams
  ctx.save(); wallRoundRect(ctx, x, top, w, wh, 4); ctx.clip();
  if (kind === 'house' || kind === 'villa') {
    ctx.strokeStyle = 'rgba(0,0,0,.16)'; ctx.lineWidth = 1;
    for (let yy = top + 8; yy < bot; yy += 8) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    for (let yy = top + 9; yy < bot; yy += 16) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  } else if (kind === 'warehouse') {
    ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1;
    for (let xx = x + 8; xx < x + w; xx += 11) { ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(xx, bot); ctx.stroke(); }
  } else if (kind === 'tower' || kind === 'hotel' || kind === 'hospital' || kind === 'police') {
    ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 1.2;
    const cols = Math.max(2, Math.round(w / 46));
    for (let i = 1; i < cols; i++) { const xx = x + (w / cols) * i; ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(xx, bot); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,.08)';
    for (let i = 1; i < cols; i++) { const xx = x + (w / cols) * i + 1.4; ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(xx, bot); ctx.stroke(); }
  } else if (kind === 'ammo' || kind === 'garage' || kind === 'club') {
    ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 1;
    for (let yy = top + 10; yy < bot; yy += 12) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  }
  // foundation plinth
  ctx.fillStyle = 'rgba(8,10,18,.34)'; ctx.fillRect(x, bot - 6, w, 6);
  ctx.restore();

  // cornice highlight + base stroke
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(x + 2, top + 0.5, w - 4, 2);
  ctx.strokeStyle = 'rgba(6,8,18,.75)'; ctx.lineWidth = 2; wallRoundRect(ctx, x, top, w, wh, 4); ctx.stroke();

  // ground-floor entrance height (bottom band)
  const groundH = kind === 'tower' || kind === 'hotel' || kind === 'hospital' || kind === 'police' ? Math.min(30, wh * 0.42) : Math.min(22, wh * 0.5);
  const groundY = bot - groundH - 5;
  const upperTop = top + 6;
  const upperBot = groundY - 5;

  // upper windows
  if (st.rows > 1 && upperBot - upperTop > 10) {
    const rows = st.rows;
    const rowH = (upperBot - upperTop) / rows;
    const cols = Math.max(2, Math.floor(w / 34));
    const cellW = w / cols;
    const winW = Math.min(20, cellW * 0.56), winH = Math.min(13, rowH * 0.58);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x + cellW * c + (cellW - winW) / 2;
        const wy = upperTop + rowH * r + (rowH - winH) / 2;
        const lit = night > 0.22 && rnd() < 0.56;
        const tint = ['#ffc46b', '#ffd98a', '#9fe8ff', '#ff9fc4', '#ffe9b0'][Math.floor(rnd() * 5)];
        drawWindow(ctx, wx, wy, winW, winH, lit, night, tint);
      }
    }
  } else if (kind === 'house' || kind === 'villa') {
    // small upper windows / shutters
    const n = Math.max(2, Math.floor(w / 62));
    for (let i = 0; i < n; i++) {
      const ww = Math.min(15, w / (n * 2.6)), wx = x + (w / n) * (i + 0.5) - ww / 2;
      if (Math.abs((wx + ww / 2) - (x + w / 2)) < 18 && kind === 'villa') continue;
      const wy = top + 6;
      drawWindow(ctx, wx, wy, ww, Math.min(9, wh * 0.26), night > 0.3 && rnd() < 0.5, night);
    }
  }

  // ground floor band backdrop
  ctx.save(); wallRoundRect(ctx, x, top, w, wh, 4); ctx.clip();
  ctx.fillStyle = 'rgba(6,8,18,.2)'; ctx.fillRect(x, groundY - 2, w, bot - groundY + 2);
  const cx = x + w / 2;

  if (kind === 'garage') {
    // two roll-up shutters with cyan neon header
    const dw = Math.min(64, w * 0.24), dh = groundH - 2;
    for (const sx of [-1, 1]) {
      const dx = cx + sx * Math.min(w * 0.24, 72) - dw / 2;
      ctx.fillStyle = '#2b3242'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
      ctx.strokeStyle = 'rgba(180,220,255,.75)'; ctx.lineWidth = 1.4;
      for (let yy = groundY + 4; yy < bot - 6; yy += 4) { ctx.beginPath(); ctx.moveTo(dx + 2, yy); ctx.lineTo(dx + dw - 2, yy); ctx.stroke(); }
      ctx.fillStyle = neon; ctx.fillRect(dx, groundY - 2, dw, 2);
    }
  } else if (kind === 'warehouse') {
    const dw = Math.min(110, w * 0.42), dh = groundH - 1, dx = cx - dw / 2;
    ctx.fillStyle = '#333a48'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 1;
    for (let yy = groundY + 5; yy < bot - 6; yy += 5) { ctx.beginPath(); ctx.moveTo(dx + 2, yy); ctx.lineTo(dx + dw - 2, yy); ctx.stroke(); }
    // hazard stripes
    ctx.fillStyle = '#ffcf4a'; ctx.fillRect(dx, bot - 11, dw, 4);
    ctx.fillStyle = '#1a1c24';
    for (let hx = dx - 6; hx < dx + dw; hx += 12) { ctx.beginPath(); ctx.moveTo(hx, bot - 7); ctx.lineTo(hx + 5, bot - 11); ctx.lineTo(hx + 11, bot - 11); ctx.lineTo(hx + 6, bot - 7); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = neon; ctx.fillRect(dx, groundY - 2, dw, 2);
  } else if (kind === 'ammo') {
    const dw = Math.min(58, w * 0.3), dh = groundH - 1, dx = cx - dw / 2;
    ctx.fillStyle = '#2a2d36'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(230,200,140,.42)'; ctx.lineWidth = 1;
    for (let yy = groundY + 4; yy < bot - 6; yy += 4) { ctx.beginPath(); ctx.moveTo(dx + 2, yy); ctx.lineTo(dx + dw - 2, yy); ctx.stroke(); }
    ctx.fillStyle = '#ffb84d'; ctx.fillRect(dx, bot - 9, dw, 2.5);
    ctx.fillStyle = '#15161c'; ctx.fillRect(dx, groundY - 3, dw, 3);
  } else if (kind === 'shop' || kind === 'diner') {
    const sw = Math.min(w * 0.68, 150), sx = cx - sw / 2, sh = groundH - 1;
    // glass storefront
    const gg = ctx.createLinearGradient(0, groundY, 0, groundY + sh);
    if (night > 0.25) { gg.addColorStop(0, '#ffe9b0'); gg.addColorStop(1, '#d68a4a'); }
    else { gg.addColorStop(0, '#a9e2ff'); gg.addColorStop(1, '#3a6aa8'); }
    ctx.fillStyle = gg; wallRoundRect(ctx, sx, groundY, sw, sh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(8,10,20,.65)'; ctx.lineWidth = 1.6;
    const panes = Math.max(2, Math.round(sw / 34));
    for (let i = 1; i < panes; i++) { const px = sx + (sw / panes) * i; ctx.beginPath(); ctx.moveTo(px, groundY); ctx.lineTo(px, groundY + sh); ctx.stroke(); }
    wallRoundRect(ctx, sx, groundY, sw, sh, 2); ctx.stroke();
    if (kind === 'diner') {
      // counter stools silhouettes inside
      ctx.fillStyle = 'rgba(30,20,40,.35)';
      for (let i = 0; i < panes; i++) { const px = sx + (sw / panes) * (i + 0.5); ctx.beginPath(); ctx.arc(px, groundY + sh * 0.62, 2.4, 0, Math.PI * 2); ctx.fill(); }
    }
    // striped awning
    const awn = bd.awning || bd.accent || neon;
    const aw = sw + 16, ax = cx - aw / 2, ah = 7;
    ctx.fillStyle = awn; wallRoundRect(ctx, ax, groundY - ah - 1, aw, ah, 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    for (let i = 0; i < aw / 16; i++) ctx.fillRect(ax + 2 + i * 16 + 8, groundY - ah - 1, 6, ah);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(ax, groundY - 1, aw, 1.6);
    // door
    const dx = cx + sw / 2 + 6;
    if (dx + 14 < x + w - 3) { ctx.fillStyle = '#1c2236'; wallRoundRect(ctx, dx, groundY, 14, groundH - 1, 2); ctx.fill(); ctx.fillStyle = '#ffd166'; ctx.fillRect(dx + 10, groundY + groundH * 0.45, 2, 2); }
  } else if (kind === 'club') {
    // neon-lit dark entry
    ctx.fillStyle = '#120f22'; ctx.fillRect(x + 4, groundY, w - 8, groundH);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.shadowColor = neon; ctx.shadowBlur = 12 * Math.max(0.5, night);
    ctx.fillStyle = neon; ctx.fillRect(x + w * 0.12, groundY - 2, w * 0.76, 2.4);
    ctx.fillStyle = bd.accent || '#38e8ff'; ctx.fillRect(x + w * 0.12, bot - 9, w * 0.3, 2);
    ctx.restore();
    const dw = 26, dx = cx - dw / 2;
    const dg = ctx.createLinearGradient(0, groundY, 0, bot);
    dg.addColorStop(0, '#ff8ad0'); dg.addColorStop(1, '#5b1e63');
    ctx.fillStyle = dg; wallRoundRect(ctx, dx, groundY + 2, dw, groundH - 3, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.2; wallRoundRect(ctx, dx, groundY + 2, dw, groundH - 3, 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(cx, groundY + 2); ctx.lineTo(cx, bot - 1); ctx.stroke();
  } else if (kind === 'hospital') {
    const dw = Math.min(78, w * 0.26), dx = cx - dw / 2, dh = groundH - 1;
    const dg = ctx.createLinearGradient(0, groundY, 0, groundY + dh);
    dg.addColorStop(0, night > 0.25 ? '#d8f6ff' : '#bfe8ff'); dg.addColorStop(1, '#4d78a8');
    ctx.fillStyle = '#eef2f6'; wallRoundRect(ctx, dx - 5, groundY - 3, dw + 10, dh + 3, 3); ctx.fill();
    ctx.fillStyle = dg; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(20,30,46,.6)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx, groundY); ctx.lineTo(cx, groundY + dh); ctx.stroke();
    // red cross emblem
    ctx.fillStyle = '#ff4d62'; ctx.fillRect(cx - 2, groundY - 15, 4, 11); ctx.fillRect(cx - 5.5, groundY - 11.5, 11, 4);
    // flanking windows
    for (const sx of [-1, 1]) { const wx = cx + sx * Math.min(w * 0.3, 104) - 16; drawWindow(ctx, wx, groundY + 3, 32, Math.max(8, dh - 8), night > 0.25, night, '#c9f2ff'); }
  } else if (kind === 'police') {
    const dw = Math.min(66, w * 0.24), dx = cx - dw / 2, dh = groundH - 1;
    ctx.fillStyle = '#182a4c'; wallRoundRect(ctx, dx - 4, groundY - 3, dw + 8, dh + 3, 3); ctx.fill();
    ctx.fillStyle = night > 0.25 ? '#cfe6ff' : '#8fc4f2'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(10,16,30,.65)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, groundY); ctx.lineTo(cx, groundY + dh); ctx.stroke();
    // blue stripe + badge
    ctx.fillStyle = '#3b82ff'; ctx.fillRect(x, groundY - 4, w, 2.4);
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(cx, groundY - 12, 4, 0, Math.PI * 2); ctx.fill();
    for (const sx of [-1, 1]) { const wx = cx + sx * Math.min(w * 0.3, 112) - 15; drawWindow(ctx, wx, groundY + 4, 30, Math.max(8, dh - 8), night > 0.25, night, '#cfe6ff'); }
  } else if (kind === 'hotel') {
    const dw = Math.min(92, w * 0.26), dx = cx - dw / 2, dh = groundH - 1;
    ctx.fillStyle = '#f4e8da'; wallRoundRect(ctx, dx - 8, groundY - 5, dw + 16, dh + 5, 3); ctx.fill();
    const dg = ctx.createLinearGradient(0, groundY, 0, groundY + dh);
    dg.addColorStop(0, night > 0.25 ? '#ffe4b0' : '#bfe8ff'); dg.addColorStop(1, night > 0.25 ? '#b46c44' : '#3f6aa0');
    ctx.fillStyle = dg; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(20,24,40,.6)'; ctx.lineWidth = 1.5;
    for (let i = 1; i < 3; i++) { const px = dx + (dw / 3) * i; ctx.beginPath(); ctx.moveTo(px, groundY); ctx.lineTo(px, groundY + dh); ctx.stroke(); }
    // awning + columns
    ctx.fillStyle = bd.neon || '#ff7fb8'; ctx.fillRect(dx - 12, groundY - 7, dw + 24, 5);
    ctx.fillStyle = '#f8edd9'; ctx.fillRect(dx - 14, groundY - 5, 4, dh + 5); ctx.fillRect(dx + dw + 10, groundY - 5, 4, dh + 5);
    for (const sx of [-1, 1]) { const wx = cx + sx * Math.min(w * 0.3, 128) - 13; drawWindow(ctx, wx, groundY + 4, 26, Math.max(8, dh - 8), night > 0.25 && rnd() < 0.7, night, '#ffe1b0'); }
  } else if (kind === 'tower') {
    const dw = Math.min(120, w * 0.5), dx = cx - dw / 2, dh = groundH - 1;
    const dg = ctx.createLinearGradient(0, groundY, 0, groundY + dh);
    dg.addColorStop(0, night > 0.25 ? '#ffe2a8' : '#a9dcff'); dg.addColorStop(1, night > 0.25 ? '#8a5b3e' : '#2f4f86');
    ctx.fillStyle = '#0d1220'; wallRoundRect(ctx, dx - 6, groundY - 4, dw + 12, dh + 4, 3); ctx.fill();
    ctx.fillStyle = dg; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(8,10,20,.7)'; ctx.lineWidth = 1.6;
    const panes = 4;
    for (let i = 1; i < panes; i++) { const px = dx + (dw / panes) * i; ctx.beginPath(); ctx.moveTo(px, groundY); ctx.lineTo(px, groundY + dh); ctx.stroke(); }
    ctx.fillStyle = neon; ctx.fillRect(dx, groundY - 3, dw, 2.4);
    ctx.fillStyle = '#1a2136'; ctx.fillRect(dx - 8, groundY - 5, 4, dh + 5); ctx.fillRect(dx + dw + 4, groundY - 5, 4, dh + 5);
  } else if (kind === 'villa') {
    // grand wooden door with columns and steps
    const dw = Math.min(46, w * 0.2), dx = cx - dw / 2, dh = groundH - 1;
    ctx.fillStyle = '#f0e2cd'; ctx.fillRect(dx - 9, groundY - 5, dw + 18, dh + 5);
    ctx.fillStyle = '#6b3d2b'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, groundY); ctx.lineTo(cx, groundY + dh); ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(dx + 6, groundY + dh * 0.55, 1.6, 0, Math.PI * 2); ctx.arc(dx + dw - 6, groundY + dh * 0.55, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f7ecd9'; ctx.fillRect(dx - 10, groundY - 5, 4, dh + 5); ctx.fillRect(dx + dw + 6, groundY - 5, 4, dh + 5);
    for (const sx of [-1, 1]) { const wx = cx + sx * Math.min(w * 0.3, 110) - 15; drawWindow(ctx, wx, groundY + 3, 30, Math.max(8, dh - 7), night > 0.25 && rnd() < 0.6, night, '#ffd79a'); }
  } else {
    // house: door + garage door + path
    const dx = x + w * 0.56, dw = Math.min(16, w * 0.14), dh = groundH - 1;
    ctx.fillStyle = '#4b3426'; wallRoundRect(ctx, dx, groundY, dw, dh, 2); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(dx + dw - 4, groundY + dh * 0.5, 1.6, 1.6);
    const gx = x + w * 0.14, gw = Math.min(38, w * 0.24);
    ctx.fillStyle = '#d9d3c7'; wallRoundRect(ctx, gx, groundY + 1, gw, dh - 1, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(40,40,52,.4)'; ctx.lineWidth = 1;
    for (let yy = groundY + 5; yy < bot - 4; yy += 4) { ctx.beginPath(); ctx.moveTo(gx + 2, yy); ctx.lineTo(gx + gw - 2, yy); ctx.stroke(); }
  }
  // wall-mounted lamp at night
  if (night > 0.25) {
    const lx = x + w * 0.5, ly = groundY - 10;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, Math.max(24, wh * 0.7));
    lg.addColorStop(0, `rgba(255,214,140,${0.3 * night})`); lg.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = lg; ctx.fillRect(lx - 60, ly - 60, 120, 120);
    ctx.restore();
    ctx.fillStyle = '#fff0c2'; ctx.fillRect(lx - 3, ly - 1.5, 6, 3);
  }
  ctx.restore(); // clip
  ctx.restore(); // save
}

export function drawStructures(ctx, w, v, t, night) {
  const inViewBlocks = [];
  for (const b of w.blocks) {
    if (!blockInView(b, v, 110)) continue;
    inViewBlocks.push(b);
  }
  // soft cast shadows sized by facade height
  for (const b of inViewBlocks) {
    for (const bd of b.buildings) {
      const wh = wallHeight(b, bd);
      const ox = 10 + wh * 0.26, oy = 12 + wh * 0.22;
      const sg = ctx.createLinearGradient(bd.x, bd.y, bd.x + ox + 30, bd.y + bd.h + wh + oy + 20);
      sg.addColorStop(0, 'rgba(4,6,16,.5)'); sg.addColorStop(1, 'rgba(4,6,16,0)');
      ctx.fillStyle = sg;
      rr(ctx, bd.x + ox, bd.y + oy, bd.w, bd.h + wh, 10); ctx.fill();
    }
  }
  // extruded facades first, so roofs and overhead props layer on top
  for (const b of inViewBlocks) {
    for (const bd of b.buildings) drawBuildingWall(ctx, b, bd, wallHeight(b, bd), t, night);
  }
  for (const b of inViewBlocks) {
    if (!b.buildings.length) continue;
    for (const bd of b.buildings) drawBuilding(ctx, bd, t, night);
    // open structures
    if (b.variant === 'central' || b.type === 'park') {
      if (b.variant === 'central') drawFountain(ctx, b.cx, b.cy, t);
    }
  }
  for (const c of w.props.containers) {
    if (rectInView(v, c.x, c.y, c.w, c.h, 20)) drawContainer(ctx, c);
  }
  for (const c of w.props.crates) {
    if (rectInView(v, c.x, c.y, c.w, c.h, 20)) drawCrate(ctx, c);
  }
  for (const h of w.props.huts) {
    if (rectInView(v, h.x, h.y, h.w, h.h, 20)) drawHut(ctx, h);
  }
}

function drawSign(ctx, text, cx, y, color, size, night, blur = 12) {
  ctx.save();
  ctx.font = `700 ${size}px Orbitron, "Cairo", sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (night > 0.15) { ctx.shadowColor = color; ctx.shadowBlur = blur * night; }
  ctx.fillStyle = color;
  ctx.fillText(text, cx, y);
  ctx.restore();
}

function drawBuilding(ctx, b, t, night) {
  const { x, y, w, h } = b;
  const rnd = mulberry32(b.seed);
  switch (b.style) {
    case 'house': return drawHouse(ctx, b, t, night);
    case 'tower': return drawTower(ctx, b, t, night, rnd);
    case 'warehouse': return drawWarehouse(ctx, b, t, night, rnd);
    case 'hospital': return drawHospital(ctx, b, t, night, rnd);
    case 'police': return drawPolice(ctx, b, t, night, rnd);
    case 'villa': return drawVilla(ctx, b, t, night, rnd);
    case 'garage': return drawGarage(ctx, b, t, night, rnd);
    case 'ammo': return drawAmmo(ctx, b, t, night, rnd);
    case 'diner': return drawDiner(ctx, b, t, night, rnd);
    case 'club': return drawClub(ctx, b, t, night, rnd);
    case 'hotel': return drawHotel(ctx, b, t, night, rnd);
    default: return drawShop(ctx, b, t, night, rnd);
  }
}

function baseRoof(ctx, b, inset, base, roof) {
  rr(ctx, b.x, b.y, b.w, b.h, 6); ctx.fillStyle = base; ctx.fill();
  ctx.strokeStyle = 'rgba(8,10,20,.65)'; ctx.lineWidth = 2.4; ctx.stroke();
  rr(ctx, b.x + inset, b.y + inset, b.w - inset * 2, b.h - inset * 2, 4); ctx.fillStyle = roof; ctx.fill();
  ctx.strokeStyle = b.trim || 'rgba(255,255,255,.16)'; ctx.lineWidth = 1.5; ctx.stroke();
}

function roofUnit(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(8,10,20,.35)'; rr(ctx, x + 3, y + 3, w, h, 3); ctx.fill();
  ctx.fillStyle = '#8e98ab'; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(10,12,22,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(20,24,36,.55)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) * 0.28, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w / 2 - 5, y + h / 2); ctx.lineTo(x + w / 2 + 5, y + h / 2); ctx.moveTo(x + w / 2, y + h / 2 - 5); ctx.lineTo(x + w / 2, y + h / 2 + 5); ctx.stroke();
}

function drawHouse(ctx, b, t, night) {
  const { x, y, w, h } = b;
  rr(ctx, x, y, w, h, 5); ctx.fillStyle = b.base; ctx.fill();
  ctx.strokeStyle = 'rgba(8,10,20,.6)'; ctx.lineWidth = 2; ctx.stroke();
  const rx = x + 3, ry = y + 3, rw = w - 6, rh = h - 6;
  rr(ctx, rx, ry, rw, rh, 4); ctx.fillStyle = b.roof2; ctx.fill();
  ctx.save(); rr(ctx, rx, ry, rw, rh, 4); ctx.clip();
  if (b.ridge === 'h') {
    // horizontal ridge
    ctx.fillStyle = b.roof;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + rw, ry); ctx.lineTo(rx + rw / 2 + 26, ry + rh / 2); ctx.lineTo(rx + rw / 2 - 26, ry + rh / 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = hexA(b.roof2, 0.6);
    ctx.beginPath(); ctx.moveTo(rx, ry + rh); ctx.lineTo(rx + rw, ry + rh); ctx.lineTo(rx + rw / 2 + 26, ry + rh / 2); ctx.lineTo(rx + rw / 2 - 26, ry + rh / 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + rw / 2 - 26, ry + rh / 2); ctx.lineTo(rx + rw / 2 + 26, ry + rh / 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.16)'; ctx.lineWidth = 1.2;
    for (let i = 1; i < 6; i++) { const yy = ry + (rh / 6) * i; ctx.beginPath(); ctx.moveTo(rx + 4, yy); ctx.lineTo(rx + rw - 4, yy); ctx.stroke(); }
    // solar panel
    ctx.fillStyle = '#1c2f52'; rr(ctx, rx + rw * 0.6, ry + 12, 30, 19, 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,190,255,.5)'; ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(rx + rw * 0.6 + i * 10, ry + 12); ctx.lineTo(rx + rw * 0.6 + i * 10, ry + 31); ctx.stroke(); }
  } else {
    ctx.fillStyle = b.roof;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + rw / 2, ry + rh / 2 - 24); ctx.lineTo(rx + rw / 2, ry + rh / 2 + 24); ctx.lineTo(rx, ry + rh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = hexA(b.roof2, 0.55);
    ctx.beginPath(); ctx.moveTo(rx + rw, ry); ctx.lineTo(rx + rw / 2, ry + rh / 2 - 24); ctx.lineTo(rx + rw / 2, ry + rh / 2 + 24); ctx.lineTo(rx + rw, ry + rh); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(rx + rw / 2, ry + rh / 2 - 24); ctx.lineTo(rx + rw / 2, ry + rh / 2 + 24); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.16)'; ctx.lineWidth = 1.2;
    for (let i = 1; i < 6; i++) { const xx = rx + (rw / 6) * i; ctx.beginPath(); ctx.moveTo(xx, ry + 4); ctx.lineTo(xx, ry + rh - 4); ctx.stroke(); }
    ctx.fillStyle = '#1c2f52'; rr(ctx, rx + 12, ry + rh * 0.58, 30, 20, 2); ctx.fill();
  }
  ctx.restore();
  // chimney
  const chx = rx + 14 + (b.seed % 24), chy = ry + 12 + ((b.seed >> 3) % 16);
  ctx.fillStyle = '#b8a898'; ctx.fillRect(chx, chy, 11, 11);
  ctx.fillStyle = 'rgba(20,16,20,.55)'; ctx.fillRect(chx + 2, chy + 2, 7, 7);
  // front door mark on south facade
  ctx.fillStyle = '#3a2c2a'; ctx.fillRect(x + w / 2 - 8, y + h - 5, 16, 5);
  if (night > 0.3) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x + w / 2, y + h + 6, 0, x + w / 2, y + h + 6, 46);
    g.addColorStop(0, `rgba(255,214,140,${0.3 * night})`); g.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = g; ctx.fillRect(x + w / 2 - 46, y + h - 40, 92, 92);
    ctx.restore();
  }
}

function drawTower(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 11, b.base, b.roof);
  const rx = x + 11, ry = y + 11, rw = w - 22, rh = h - 22;
  // cladding panel grid
  ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let gx = rx + 26; gx < rx + rw; gx += 30) { ctx.moveTo(gx, ry); ctx.lineTo(gx, ry + rh); }
  for (let gy = ry + 26; gy < ry + rh; gy += 30) { ctx.moveTo(rx, gy); ctx.lineTo(rx + rw, gy); }
  ctx.stroke();
  // outer parapet highlight
  rr(ctx, rx + 4, ry + 4, rw - 8, rh - 8, 3); ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1.5; ctx.stroke();
  // neon crown lines
  ctx.save(); ctx.strokeStyle = b.neon; ctx.lineWidth = 3; ctx.globalAlpha = night > 0.25 ? 0.92 : 0.55;
  if (night > 0.25) { ctx.shadowColor = b.neon; ctx.shadowBlur = 16 * night; }
  ctx.beginPath(); ctx.moveTo(rx + 2, ry + 2); ctx.lineTo(rx + rw - 2, ry + 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(rx + 2, ry + rh - 2); ctx.lineTo(rx + rw - 2, ry + rh - 2); ctx.stroke();
  ctx.restore();
  // large roof logo
  ctx.save(); ctx.globalAlpha = 0.36; ctx.fillStyle = '#fff'; ctx.font = '900 21px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(b.label || 'VICE', rx + rw / 2, ry + 40); ctx.restore();
  // AC units / skylights
  const count = 2 + Math.floor(rnd() * 2);
  for (let i = 0; i < count; i++) roofUnit(ctx, rx + 16 + rnd() * (rw - 70), ry + 70 + i * 40 + rnd() * 14, 26 + rnd() * 18, 18 + rnd() * 9);
  // glass skylight
  ctx.fillStyle = 'rgba(80,160,220,.35)'; rr(ctx, rx + rw - 52, ry + rh - 88, 36, 56, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(160,230,255,.5)'; ctx.lineWidth = 1.4; ctx.stroke();
  // beacon
  if (night > 0.2) {
    ctx.save(); ctx.fillStyle = '#ff4b62'; ctx.shadowColor = '#ff4b62'; ctx.shadowBlur = 12;
    ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 3 + b.seed); ctx.beginPath(); ctx.arc(rx + 9, ry + 9, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // sign strip on south facade
  ctx.fillStyle = 'rgba(8,10,22,.82)'; rr(ctx, x + w * 0.18, y + h - 20, w * 0.64, 16, 4); ctx.fill();
  drawSign(ctx, b.label || 'VICE', x + w / 2, y + h - 12, b.neon, 10.5, night, 10);
}

function drawShop(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 9, b.base, b.roof);
  const rx = x + 9, ry = y + 9, rw = w - 18, rh = h - 18;
  // rooftop strips
  ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(rx + 8, ry + 8, rw - 16, 10);
  roofUnit(ctx, rx + 16, ry + 26, 28, 19);
  roofUnit(ctx, rx + rw - 50, ry + rh - 48, 26, 16);
  // skylights
  ctx.fillStyle = 'rgba(120,210,255,.26)'; rr(ctx, rx + rw * 0.42, ry + 30, rw * 0.34, 24, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(190,238,255,.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  // fascia sign
  const panelY = y + h - 30, panelH = 23;
  ctx.fillStyle = 'rgba(7,8,20,.9)'; rr(ctx, x + 10, panelY, w - 20, panelH, 5); ctx.fill();
  ctx.strokeStyle = b.signColor; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.8; ctx.stroke(); ctx.globalAlpha = 1;
  drawSign(ctx, b.sign, x + w / 2, panelY + panelH / 2 + 0.5, b.signColor, 12, night, 11);
  // awning stripes
  const ay = y + h, aw = 6;
  for (let i = 0; i < Math.floor((w - 12) / 14); i++) {
    ctx.fillStyle = i % 2 ? b.awning : '#fff3e0';
    ctx.fillRect(x + 6 + i * 14, ay, 14, aw);
  }
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x + 6, ay + aw - 2, w - 12, 2);
  // door glow
  if (night > 0.25) {
    const g = ctx.createLinearGradient(0, y + h, 0, y + h + 46);
    g.addColorStop(0, hexA(b.signColor, 0.24 * night)); g.addColorStop(1, hexA(b.signColor, 0));
    ctx.fillStyle = g; ctx.fillRect(x + 16, y + h - 2, w - 32, 48);
  }
}

function drawHotel(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  // roof tiles pattern
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let gy = ry + 22; gy < ry + rh; gy += 22) { ctx.moveTo(rx, gy); ctx.lineTo(rx + rw, gy); }
  ctx.stroke();
  rr(ctx, rx + 8, ry + 8, rw - 16, rh - 16, 4); ctx.strokeStyle = hexA(b.neon || '#ff7fb8', 0.55); ctx.lineWidth = 2; ctx.stroke();
  // skylights
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(130,215,245,.3)'; rr(ctx, rx + 18 + i * 36, ry + 22, 26, 20, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 1; ctx.stroke();
  }
  roofUnit(ctx, rx + rw - 64, ry + 22, 32, 22);
  roofUnit(ctx, rx + 24, ry + rh - 62, 34, 22);
  // sign panel
  const panelH = 26, panelY = y + h - 34;
  ctx.fillStyle = 'rgba(20,9,22,.9)'; rr(ctx, x + w * 0.14, panelY, w * 0.72, panelH, 6); ctx.fill();
  ctx.strokeStyle = b.signColor; ctx.lineWidth = 1.6; ctx.stroke();
  drawSign(ctx, b.sign, x + w / 2, panelY + panelH / 2 + 0.5, b.signColor, 14, night, 13);
  // awning
  ctx.fillStyle = hexA(b.neon || '#ff7fb8', 0.85); ctx.fillRect(x + 10, y + h, w - 20, 6);
  if (night > 0.2) {
    const g = ctx.createLinearGradient(0, y + h, 0, y + h + 60);
    g.addColorStop(0, hexA(b.neon || '#ff7fb8', 0.22 * night)); g.addColorStop(1, hexA(b.neon || '#ff7fb8', 0));
    ctx.fillStyle = g; ctx.fillRect(x + 20, y + h, w - 40, 62);
  }
}

function drawVilla(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  rr(ctx, x, y, w, h, 6); ctx.fillStyle = b.base; ctx.fill();
  ctx.strokeStyle = 'rgba(8,10,20,.65)'; ctx.lineWidth = 2.4; ctx.stroke();
  const rx = x + 9, ry = y + 9, rw = w - 18, rh = h - 22;
  rr(ctx, rx, ry, rw, rh, 5); ctx.fillStyle = b.roof || '#b9584c'; ctx.fill();
  ctx.save(); rr(ctx, rx, ry, rw, rh, 5); ctx.clip();
  ctx.fillStyle = hexA(b.roof2 || '#96433b', 0.55);
  for (let gy = ry + 12; gy < ry + rh; gy += 16) ctx.fillRect(rx, gy, rw, 4);
  ctx.fillStyle = 'rgba(255,220,170,.2)';
  ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + rw, ry); ctx.lineTo(rx + rw - 34, ry + 30); ctx.lineTo(rx + 34, ry + 30); ctx.closePath(); ctx.fill();
  ctx.restore();
  rr(ctx, rx, ry, rw, rh, 5); ctx.strokeStyle = 'rgba(255,210,170,.35)'; ctx.lineWidth = 2; ctx.stroke();
  // courtyard skylights
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,220,170,.28)'; rr(ctx, rx + 22 + i * 48, ry + rh - 38, 26, 20, 3); ctx.fill(); }
  const panelH = 24, panelY = y + h - 30;
  ctx.fillStyle = 'rgba(14,9,20,.88)'; rr(ctx, x + w * 0.24, panelY, w * 0.52, panelH, 5); ctx.fill();
  ctx.strokeStyle = b.neon; ctx.lineWidth = 1.5; ctx.stroke();
  drawSign(ctx, b.sign, x + w / 2, panelY + panelH / 2 + 0.5, b.signColor, 12, night, 11);
}

function drawWarehouse(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 12, b.base, b.roof);
  const rx = x + 12, ry = y + 12, rw = w - 24, rh = h - 24;
  // corrugated roof
  ctx.strokeStyle = 'rgba(12,16,26,.24)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let gx = rx + 10; gx < rx + rw; gx += 16) { ctx.moveTo(gx, ry + 2); ctx.lineTo(gx, ry + rh - 2); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(rx, ry, rw, 8);
  // skylights
  const n = b.big ? 5 : 3;
  for (let i = 0; i < n; i++) {
    const sw = b.big ? 40 : 28;
    ctx.fillStyle = 'rgba(150,215,235,.3)'; rr(ctx, rx + 22 + i * (sw + 16), ry + 20, sw, 18, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(220,245,255,.35)'; ctx.lineWidth = 1; ctx.stroke();
  }
  // loading bays
  const bays = b.big ? 3 : 2;
  for (let i = 0; i < bays; i++) {
    const bw = 42, bx = x + w / 2 + (i - (bays - 1) / 2) * 58 - bw / 2;
    ctx.fillStyle = '#171b26'; ctx.fillRect(bx, y + h - 15, bw, 14);
    ctx.strokeStyle = 'rgba(255,200,90,.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); for (let k = 2; k < 14; k += 4) { ctx.moveTo(bx + 3, y + h - 15 + k); ctx.lineTo(bx + bw - 3, y + h - 15 + k); } ctx.stroke();
  }
  // sign board
  const sy = ry + rh - 40;
  ctx.fillStyle = 'rgba(8,10,20,.82)'; rr(ctx, rx + rw * 0.2, sy, rw * 0.6, 26, 5); ctx.fill();
  ctx.strokeStyle = b.signColor; ctx.lineWidth = 1.5; ctx.stroke();
  drawSign(ctx, b.sign, rx + rw / 2, sy + 14, b.signColor, b.big ? 16 : 12, night, 11);
}

function drawHospital(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  ctx.strokeStyle = 'rgba(20,40,70,.12)'; ctx.lineWidth = 1.2;
  for (let gy = ry + 26; gy < ry + rh; gy += 28) { ctx.beginPath(); ctx.moveTo(rx, gy); ctx.lineTo(rx + rw, gy); ctx.stroke(); }
  // helipad ring
  ctx.strokeStyle = 'rgba(255,90,110,.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(rx + rw - 70, ry + 68, 36, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#e9edf5'; ctx.font = '900 30px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('H', rx + rw - 70, ry + 70);
  // red cross wing
  ctx.fillStyle = '#ff556f'; const ccx = rx + 68, ccy = ry + 70;
  rr(ctx, ccx - 10, ccy - 30, 20, 60, 3); ctx.fill(); rr(ctx, ccx - 30, ccy - 10, 60, 20, 3); ctx.fill();
  roofUnit(ctx, rx + rw - 82, ry + rh - 68, 32, 22);
  roofUnit(ctx, rx + 32, ry + rh - 64, 30, 20);
  const panelY = y + h - 32;
  ctx.fillStyle = 'rgba(10,16,30,.9)'; rr(ctx, x + w * 0.2, panelY, w * 0.6, 24, 5); ctx.fill();
  drawSign(ctx, b.sign, x + w / 2, panelY + 12.5, '#bcd9ff', 11.5, night, 9);
  ctx.fillStyle = '#d9e6f5'; ctx.fillRect(x + w / 2 - 28, y + h, 56, 5);
}

function drawPolice(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  ctx.fillStyle = 'rgba(88,166,255,.16)'; ctx.fillRect(rx, ry, rw, 26);
  rr(ctx, rx + 8, ry + 8, rw - 16, rh - 16, 4); ctx.strokeStyle = 'rgba(130,190,255,.4)'; ctx.lineWidth = 2; ctx.stroke();
  // siren bar
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  ctx.save(); ctx.shadowBlur = night > 0.2 ? 16 : 0; ctx.shadowColor = pulse > 0.5 ? '#3b82ff' : '#ff3355';
  ctx.fillStyle = pulse > 0.5 ? '#3b82ff' : '#ff3355'; rr(ctx, rx + rw / 2 - 26, ry + rh - 54, 22, 9, 4); ctx.fill();
  ctx.fillStyle = pulse > 0.5 ? '#ff3355' : '#3b82ff'; rr(ctx, rx + rw / 2 + 4, ry + rh - 54, 22, 9, 4); ctx.fill();
  ctx.restore();
  roofUnit(ctx, rx + 28, ry + 46, 36, 24); roofUnit(ctx, rx + rw - 70, ry + 46, 36, 24);
  ctx.fillStyle = '#dbe8ff'; ctx.font = '900 34px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = 0.85; ctx.fillText('VCPD', rx + rw / 2, ry + rh / 2 + 4); ctx.globalAlpha = 1;
  const panelY = y + h - 32;
  ctx.fillStyle = 'rgba(6,12,28,.92)'; rr(ctx, x + w * 0.28, panelY, w * 0.44, 23, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(110,175,255,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
  drawSign(ctx, 'POLICE', x + w / 2, panelY + 12, '#9fcbff', 11, night, 9);
}

function drawClub(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  // neon outline double
  ctx.save();
  if (night > 0.15) { ctx.shadowColor = '#ff3fa4'; ctx.shadowBlur = 18 * night; }
  ctx.strokeStyle = '#ff4faf'; ctx.lineWidth = 3; rr(ctx, rx + 5, ry + 5, rw - 10, rh - 10, 5); ctx.stroke();
  ctx.strokeStyle = '#38e8ff'; ctx.lineWidth = 2; rr(ctx, rx + 14, ry + 14, rw - 28, rh - 28, 4); ctx.stroke();
  ctx.restore();
  // roof zigzag neon
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 8; i++) { const xx = rx + 28 + i * ((rw - 56) / 8); const yy = ry + rh - 40 + (i % 2 ? -14 : 14); if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy); }
  ctx.stroke(); ctx.restore();
  // giant NEON sign
  ctx.fillStyle = 'rgba(8,4,20,.85)'; rr(ctx, x + w * 0.2, y + h * 0.3, w * 0.6, 52, 8); ctx.fill();
  drawSign(ctx, 'NEON', x + w * 0.5, y + h * 0.3 + 29, '#ff62b8', 36, Math.max(night, 0.35), 22);
  // facade sign strip
  const panelY = y + h - 30;
  ctx.fillStyle = 'rgba(8,4,20,.9)'; rr(ctx, x + w * 0.25, panelY, w * 0.5, 22, 5); ctx.fill();
  drawSign(ctx, 'NIGHTCLUB', x + w / 2, panelY + 11.5, '#8df2ff', 9.5, night, 10);
  ctx.fillStyle = '#ff4faf'; ctx.fillRect(x + 14, y + h, w - 28, 5);
}

function drawGarage(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  // ribbed metal roof panels
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); for (let gx = rx + 22; gx < rx + rw; gx += 28) { ctx.moveTo(gx, ry + 4); ctx.lineTo(gx, ry + rh - 4); } ctx.stroke();
  roofUnit(ctx, rx + 28, ry + 28, 52, 30); roofUnit(ctx, rx + rw - 96, ry + 28, 44, 28);
  // skylights
  ctx.fillStyle = 'rgba(140,230,255,.26)'; rr(ctx, rx + rw * 0.35, ry + 30, rw * 0.3, 24, 3); ctx.fill();
  // roller door
  const dw = 124, dx = x + w / 2 - dw / 2, dy = y + h - 22;
  ctx.fillStyle = '#141925'; rr(ctx, dx, dy, dw, 22, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(160,225,250,.42)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); for (let k = 4; k < 22; k += 5) { ctx.moveTo(dx + 4, dy + k); ctx.lineTo(dx + dw - 4, dy + k); } ctx.stroke();
  // hazard edges
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#ffcf5c' : '#1b1e28'; ctx.fillRect(dx - 14, dy + i * 4, 9, 4); ctx.fillRect(dx + dw + 5, dy + i * 4, 9, 4); }
  // sign board
  ctx.fillStyle = 'rgba(8,10,20,.86)'; rr(ctx, x + w * 0.3, y + 22, w * 0.4, 36, 6); ctx.fill();
  ctx.strokeStyle = b.neon; ctx.lineWidth = 1.7; ctx.stroke();
  drawSign(ctx, b.sign, x + w / 2, y + 40.5, b.signColor, 20, night, 12);
  if (night > 0.2) {
    const g = ctx.createLinearGradient(0, y + h - 22, 0, y + h + 50);
    g.addColorStop(0, `rgba(90,230,255,${0.22 * night})`); g.addColorStop(1, 'rgba(90,230,255,0)');
    ctx.fillStyle = g; ctx.fillRect(dx - 30, y + h - 22, dw + 60, 72);
  }
}

function drawAmmo(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  // hazard corner stripes
  ctx.save(); ctx.beginPath(); ctx.rect(rx, ry, rw, 12); ctx.clip();
  for (let i = 0; i < rw + 20; i += 22) { ctx.fillStyle = i % 44 ? '#ffc24d' : '#1a1a24'; ctx.beginPath(); ctx.moveTo(rx + i, ry); ctx.lineTo(rx + i + 12, ry); ctx.lineTo(rx + i + 2, ry + 12); ctx.lineTo(rx + i - 10, ry + 12); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  roofUnit(ctx, rx + 28, ry + 38, 46, 30); roofUnit(ctx, rx + rw - 86, ry + 38, 42, 28);
  ctx.fillStyle = 'rgba(140,220,255,.22)'; rr(ctx, rx + rw * 0.36, ry + 38, rw * 0.28, 26, 3); ctx.fill();
  // facade sign
  const panelY = y + h - 36;
  ctx.fillStyle = 'rgba(10,8,12,.92)'; rr(ctx, x + 12, panelY, w - 24, 30, 5); ctx.fill();
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 1.8; ctx.stroke();
  drawSign(ctx, 'AMMU-NATION', x + w / 2, panelY + 16, '#ffd286', 16, night, 12);
  // barrel icon mark on roof
  ctx.strokeStyle = 'rgba(255,204,112,.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + w / 2, ry + rh - 52, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w / 2 - 20, ry + rh - 52); ctx.lineTo(x + w / 2 + 20, ry + rh - 52); ctx.moveTo(x + w / 2, ry + rh - 72); ctx.lineTo(x + w / 2, ry + rh - 32); ctx.stroke();
}

function drawDiner(ctx, b, t, night, rnd) {
  const { x, y, w, h } = b;
  baseRoof(ctx, b, 10, b.base, b.roof);
  const rx = x + 10, ry = y + 10, rw = w - 20, rh = h - 20;
  // checker trim
  ctx.save(); rr(ctx, rx, ry, rw, rh, 4); ctx.clip();
  for (let i = 0; i < rw / 16 + 1; i++) {
    const on = i % 2 === 0;
    ctx.fillStyle = on ? '#ff5b8a' : '#fff4e2';
    ctx.fillRect(rx + i * 16, ry, 16, 9); ctx.fillRect(rx + i * 16, ry + rh - 9, 16, 9);
    ctx.fillStyle = on ? '#38d7f0' : '#fff4e2';
    ctx.fillRect(rx, ry + i * 16, 9, 16); ctx.fillRect(rx + rw - 9, ry + i * 16, 9, 16);
  }
  ctx.restore();
  // roof giant burger mark
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#f2b45d'; rr(ctx, x + w / 2 - 44, y + h / 2 - 24, 88, 44, 22); ctx.fill();
  ctx.fillStyle = '#5a3826'; ctx.fillRect(x + w / 2 - 46, y + h / 2 - 4, 92, 8);
  ctx.fillStyle = '#7bcf6d'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2 + 11, 46, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  const panelY = y + h - 34;
  ctx.fillStyle = 'rgba(14,8,16,.9)'; rr(ctx, x + w * 0.18, panelY, w * 0.64, 26, 7); ctx.fill();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 1.6; ctx.stroke();
  drawSign(ctx, b.sign, x + w / 2, panelY + 13.5, b.signColor, 14, night, 12);
}

function drawContainer(ctx, c) {
  const { x, y, w, h, color } = c;
  ctx.fillStyle = 'rgba(4,6,16,.4)'; rr(ctx, x + 7, y + 8, w, h, 3); ctx.fill();
  ctx.fillStyle = color; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(8,10,20,.7)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(x + 3, y + 3, w - 6, h - 6); ctx.clip();
  ctx.strokeStyle = 'rgba(0,0,0,.24)'; ctx.lineWidth = 2;
  const along = w >= h;
  ctx.beginPath();
  if (along) for (let gx = x + 12; gx < x + w - 6; gx += 11) { ctx.moveTo(gx, y + 3); ctx.lineTo(gx, y + h - 3); }
  else for (let gy = y + 12; gy < y + h - 6; gy += 11) { ctx.moveTo(x + 3, gy); ctx.lineTo(x + w - 3, gy); }
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; if (along) ctx.fillRect(x, y + 5, w, 5); else ctx.fillRect(x + 5, y, 5, h);
  ctx.restore();
  ctx.fillStyle = 'rgba(8,10,20,.6)';
  for (const [dx, dy] of [[2, 2], [w - 8, 2], [2, h - 8], [w - 8, h - 8]]) ctx.fillRect(x + dx, y + dy, 6, 6);
  ctx.fillStyle = 'rgba(255,255,255,.78)'; ctx.font = '700 8px Orbitron, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(w >= h ? 'VICE 86' : '86', x + w / 2, y + h / 2);
}

function drawCrate(ctx, c) {
  const { x, y, w, h, color } = c;
  ctx.fillStyle = 'rgba(4,6,16,.4)'; rr(ctx, x + 5, y + 6, w, h, 3); ctx.fill();
  ctx.fillStyle = color; rr(ctx, x, y, w, h, 3); ctx.fill();
  ctx.strokeStyle = 'rgba(10,10,20,.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,225,180,.3)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 4, y + 4); ctx.lineTo(x + w - 4, y + h - 4); ctx.moveTo(x + w - 4, y + 4); ctx.lineTo(x + 4, y + h - 4); ctx.stroke();
}

function drawHut(ctx, h) {
  const { x, y, w, h: hh, color } = h;
  ctx.fillStyle = 'rgba(4,8,16,.35)'; rr(ctx, x + 6, y + 7, w, hh, 4); ctx.fill();
  ctx.fillStyle = color; rr(ctx, x, y, w, hh, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(8,10,20,.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff3e2'; rr(ctx, x + 7, y + 8, w - 14, 9, 2); ctx.fill();
  ctx.fillStyle = 'rgba(15,25,45,.8)'; rr(ctx, x + 8, y + 22, w - 16, 11, 2); ctx.fill();
  // tiny flag
  ctx.strokeStyle = '#f5f5f5'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + w - 6, y + 4); ctx.lineTo(x + w - 6, y - 18); ctx.stroke();
  ctx.fillStyle = '#ff3b5c'; ctx.beginPath(); ctx.moveTo(x + w - 6, y - 18); ctx.lineTo(x + w - 22, y - 13); ctx.lineTo(x + w - 6, y - 8); ctx.closePath(); ctx.fill();
}

function drawFountain(ctx, cx, cy, t) {
  ctx.fillStyle = 'rgba(4,6,16,.35)'; ctx.beginPath(); ctx.arc(cx + 7, cy + 9, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b8b0a3'; ctx.beginPath(); ctx.arc(cx, cy, 60, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(40,30,25,.45)'; ctx.lineWidth = 3; ctx.stroke();
  const g = ctx.createRadialGradient(cx - 12, cy - 14, 4, cx, cy, 50);
  g.addColorStop(0, '#7ce8ff'); g.addColorStop(0.65, '#2f9ed0'); g.addColorStop(1, '#166a9b');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 48, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(cx, cy, 16 + ((t * 18 + i * 16) % 34), 0, Math.PI * 2); ctx.globalAlpha = 0.5 - ((t * 18 + i * 16) % 34) / 70; ctx.stroke(); }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#d5ccbd'; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(230,250,255,.8)'; ctx.lineWidth = 2.5;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + t * 0.25;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24 - 18, cx + Math.cos(a) * 38, cy + Math.sin(a) * 38);
    ctx.stroke();
  }
  ctx.fillStyle = '#e5f8ff'; ctx.beginPath(); ctx.arc(cx, cy, 5 + Math.sin(t * 5) * 1.3, 0, Math.PI * 2); ctx.fill();
}

/* ==========================================================================
   OVERHEAD PROPS — benches, umbrellas, palms, lamps (drawn above entities)
   ========================================================================== */
export function drawOverhead(ctx, w, v, t, night) {
  for (const b of w.props.benches) {
    if (!inView(v, b.x, b.y, 40)) continue;
    ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.angle);
    ctx.fillStyle = 'rgba(4,6,16,.3)'; rr(ctx, -22 + 4, -6 + 6, 44, 12, 3); ctx.fill();
    ctx.fillStyle = '#7d5b3d'; rr(ctx, -22, -6, 44, 12, 3); ctx.fill();
    ctx.strokeStyle = 'rgba(30,18,8,.55)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); for (let y = -3; y <= 3; y += 3) { ctx.moveTo(-20, y); ctx.lineTo(20, y); } ctx.stroke();
    ctx.fillStyle = '#4c403a'; ctx.fillRect(-20, -8, 4, 16); ctx.fillRect(16, -8, 4, 16);
    ctx.restore();
  }
  for (const u of w.props.umbrellas) {
    if (!inView(v, u.x, u.y, 70)) continue;
    ctx.save(); ctx.translate(u.x, u.y);
    // towel
    ctx.fillStyle = u.towelColor; rr(ctx, 22, 4, 34, 21, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(30, 4, 6, 21); ctx.fillRect(43, 4, 4, 21);
    // shadow
    ctx.fillStyle = 'rgba(6,8,18,.27)'; ctx.beginPath(); ctx.ellipse(9, 11, 32, 29, 0, 0, Math.PI * 2); ctx.fill();
    ctx.rotate(u.angle + Math.sin(t * 0.6 + u.x) * 0.04);
    const R = 31;
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2, a1 = ((i + 1) / 8) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a0, a1); ctx.closePath();
      ctx.fillStyle = i % 2 ? u.color : '#fff2e0'; ctx.fill();
      ctx.strokeStyle = 'rgba(20,14,28,.22)'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(-8, -10, R * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(15,10,25,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const l of w.props.lamps) {
    if (!inView(v, l.x, l.y, 30)) continue;
    ctx.fillStyle = 'rgba(4,6,14,.32)'; ctx.beginPath(); ctx.ellipse(l.x + 6, l.y + 7, 11, 8, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#252b3a'; ctx.beginPath(); ctx.arc(l.x, l.y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a5368'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(l.x, l.y, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = l.color; ctx.beginPath(); ctx.arc(l.x, l.y, 3.2, 0, Math.PI * 2); ctx.fill();
    if (night > 0.2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hexA(l.color, 0.7 * night); ctx.beginPath(); ctx.arc(l.x, l.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  }
  for (const p of w.props.palms) {
    if (!inView(v, p.x, p.y, 70 * p.scale)) continue;
    drawPalm(ctx, p, t);
  }
}

function drawPalm(ctx, p, t) {
  const s = p.scale;
  // ground shadow
  ctx.fillStyle = 'rgba(4,8,16,.24)';
  ctx.beginPath(); ctx.ellipse(p.x + 12 * s, p.y + 14 * s, 34 * s, 22 * s, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.seed + Math.sin(t * 0.85 + p.seed) * 0.035);
  const dark = p.variant ? '#237d5d' : '#2b8b65';
  const light = p.variant ? '#41ae7f' : '#4cba88';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.11;
    const len = (30 + ((i * 13 + p.variant * 7) % 9)) * s;
    ctx.save(); ctx.rotate(a);
    ctx.fillStyle = i % 2 ? dark : light;
    ctx.beginPath(); ctx.moveTo(3 * s, 0);
    ctx.quadraticCurveTo(len * 0.45, -11 * s, len, -2 * s);
    ctx.quadraticCurveTo(len * 0.55, 11 * s, 3 * s, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(8,40,28,.32)'; ctx.lineWidth = 1.3 * s;
    ctx.beginPath(); ctx.moveTo(4 * s, 0); ctx.quadraticCurveTo(len * 0.5, -1 * s, len - 2 * s, 0); ctx.stroke();
    // leaflet notches
    ctx.strokeStyle = hexA('#1c5c45', 0.35); ctx.lineWidth = 1;
    for (let k = 1; k < 5; k++) {
      const lx = (len * k) / 5.2;
      ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + 5 * s, -5 * s); ctx.moveTo(lx, 0); ctx.lineTo(lx + 5 * s, 5 * s); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.fillStyle = '#6e4b2f'; ctx.beginPath(); ctx.arc(0, 0, 5.4 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9a6c44'; ctx.beginPath(); ctx.arc(-1.5 * s, -1.5 * s, 2.6 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3d2a1b';
  ctx.beginPath(); ctx.arc(4 * s, 3 * s, 2.2 * s, 0, Math.PI * 2); ctx.arc(-4 * s, 3.5 * s, 2.2 * s, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* ==========================================================================
   NIGHT LIGHT POOLS (additive)
   ========================================================================== */
export function drawLights(ctx, w, v, t, night) {
  if (night <= 0.04) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const l of w.props.lamps) {
    if (!inView(v, l.x, l.y, 170)) continue;
    const rad = 150;
    const g = ctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, rad);
    g.addColorStop(0, hexA(l.color, 0.34 * night));
    g.addColorStop(0.4, hexA(l.color, 0.13 * night));
    g.addColorStop(1, hexA(l.color, 0));
    ctx.fillStyle = g; ctx.fillRect(l.x - rad, l.y - rad, rad * 2, rad * 2);
  }
  for (const b of w.blocks) {
    if (!blockInView(b, v, 140)) continue;
    if (!(b.isPoi || b.type === 'hotel' || b.type === 'resort' || b.type === 'commercial' || b.type === 'plaza' || b.type === 'downtown')) continue;
    let col = '#ff6aa8';
    if (b.buildings[0]) col = b.buildings[0].neon || b.buildings[0].signColor || col;
    if (b.variant === 'police') col = '#4f9bff';
    if (b.variant === 'hospital') col = '#ffdfe6';
    if (b.variant === 'central') continue;
    const gx = b.cx, gy = b.cy + 140;
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 150);
    g.addColorStop(0, hexA(col, 0.16 * night)); g.addColorStop(1, hexA(col, 0));
    ctx.fillStyle = g; ctx.fillRect(gx - 150, gy - 150, 300, 300);
  }
  // fountain glow
  const pk = w.blocks.find((b) => b.variant === 'central');
  if (pk && inView(v, pk.cx, pk.cy, 120)) {
    const g = ctx.createRadialGradient(pk.cx, pk.cy, 0, pk.cx, pk.cy, 110);
    g.addColorStop(0, `rgba(90,220,255,${0.2 * night})`); g.addColorStop(1, 'rgba(90,220,255,0)');
    ctx.fillStyle = g; ctx.fillRect(pk.cx - 110, pk.cy - 110, 220, 220);
  }
  ctx.restore();
}

/* ==========================================================================
   Full-map rendering helper (for map modal)
   ========================================================================== */
export function drawWorldOverview(ctx, w, W, H, opts = {}) {
  const { player, objective, hostiles = [], cops = [], pois = [], collectibles = [], foundIds = [], night = 0.6 } = opts;
  const sx = W / CFG.WORLD_W, sy = H / CFG.WORLD_H, s = Math.min(sx, sy);
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0b2038'; ctx.fillRect(0, 0, W, H);
  const ox = (W - CFG.WORLD_W * s) / 2, oy = (H - CFG.WORLD_H * s) / 2;
  ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
  // ocean + beach
  const og = ctx.createLinearGradient(CFG.OCEAN_START, 0, CFG.WORLD_W, 0); og.addColorStop(0, '#1a6f9b'); og.addColorStop(1, '#092c57');
  ctx.fillStyle = og; ctx.fillRect(CFG.OCEAN_START, 0, CFG.WORLD_W - CFG.OCEAN_START, CFG.WORLD_H);
  ctx.fillStyle = '#d7b780'; ctx.fillRect(CFG.BEACH_START, 0, CFG.OCEAN_START - CFG.BEACH_START, CFG.WORLD_H);
  // land
  ctx.fillStyle = '#17202f'; ctx.fillRect(236, 236, CFG.BEACH_START - 236, CFG.WORLD_H - 472);
  ctx.fillStyle = '#234c3f'; ctx.fillRect(0, 0, CFG.BEACH_START, 236); ctx.fillRect(0, 4564, CFG.BEACH_START, 236); ctx.fillRect(0, 236, 236, 4328);
  // blocks
  for (const b of w.blocks) {
    let col = '#2b3b52';
    if (b.type === 'park' || b.type === 'residential') col = '#2a5a47';
    else if (b.type === 'parking' || b.type === 'yard' || b.type === 'harbor' || b.type === 'industrial') col = '#3c4658';
    else if (b.type === 'hotel' || b.type === 'resort') col = '#59465a';
    ctx.fillStyle = col; rr(ctx, b.cx - 200, b.cy - 200, 400, 400, 14); ctx.fill();
    if (b.isPoi) { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 3; ctx.stroke(); }
  }
  // roads
  ctx.strokeStyle = '#52617c'; ctx.lineWidth = 92; ctx.lineCap = 'butt';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { ctx.moveTo(R(i), 236); ctx.lineTo(R(i), 4564); ctx.moveTo(236, R(i)); ctx.lineTo(4564, R(i)); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(240,198,92,.55)'; ctx.lineWidth = 4; ctx.setLineDash([32, 24]);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { ctx.moveTo(R(i), 236); ctx.lineTo(R(i), 4564); ctx.moveTo(236, R(i)); ctx.lineTo(4564, R(i)); }
  ctx.stroke(); ctx.setLineDash([]);
  // pier
  ctx.fillStyle = '#8a6847'; ctx.fillRect(CFG.BEACH_START, CFG.PIER_Y - 44, 730, 88);
  // district labels
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const d of Object.values(DISTRICTS)) {
    let sx0 = 0, sy0 = 0, n = 0;
    for (const b of w.blocks) if (b.district.id === d.id) { sx0 += b.cx; sy0 += b.cy; n++; }
    if (!n) continue;
    ctx.font = '900 58px Cairo, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.strokeStyle = 'rgba(8,12,24,.7)'; ctx.lineWidth = 12; ctx.lineJoin = 'round';
    ctx.strokeText(d.name, sx0 / n, sy0 / n); ctx.fillText(d.name, sx0 / n, sy0 / n);
  }
  // POIs
  for (const p of pois) {
    ctx.fillStyle = hexA(p.color || '#ff7fb8', 0.95); ctx.beginPath(); ctx.arc(p.x, p.y, 28, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.stroke();
  }
  // collectibles
  for (const c of collectibles) {
    if (foundIds.includes(c.id)) continue;
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(c.x, c.y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#231408'; ctx.lineWidth = 5; ctx.stroke();
  }
  // hostiles
  for (const e of hostiles) { ctx.fillStyle = '#ff4b4b'; ctx.beginPath(); ctx.arc(e.x, e.y, 28, 0, Math.PI * 2); ctx.fill(); }
  for (const c of cops) { ctx.fillStyle = '#58a6ff'; ctx.beginPath(); ctx.arc(c.x, c.y, 28, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke(); }
  // objective ring
  if (objective) {
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(objective.x, objective.y, 64 + Math.sin(performance.now() / 260) * 12, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(objective.x, objective.y, 28, 0, Math.PI * 2); ctx.fill();
  }
  // player
  if (player) {
    ctx.save(); ctx.translate(player.x, player.y); ctx.rotate(player.angle + Math.PI / 2);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#38e8ff'; ctx.lineWidth = 12; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(54, 58); ctx.lineTo(0, 30); ctx.lineTo(-54, 58); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
}
