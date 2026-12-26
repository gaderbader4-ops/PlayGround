// Block definitions. Pure data, shared by world generation, meshing and UI.
export const B = {
  AIR: 0,
  GRASS: 1,
  DIRT: 2,
  STONE: 3,
  SAND: 4,
  LOG: 5,
  LEAVES: 6,
  PLANKS: 7,
  BRICK: 8,
  GLOWSTONE: 9,
  WATER: 10,
  FLOWER_RED: 11,
  FLOWER_YELLOW: 12,
  TALL_GRASS: 13,
  GLASS: 14,
  STONE_BRICK: 15,
  CRYSTAL: 16,
  SNOW: 17,
  GRAVEL: 18,
};

// Texture atlas indices (8x8 grid).
export const T = {
  GRASS_TOP: 0,
  GRASS_SIDE: 1,
  DIRT: 2,
  STONE: 3,
  SAND: 4,
  LOG_SIDE: 5,
  LOG_TOP: 6,
  LEAVES: 7,
  PLANKS: 8,
  BRICK: 9,
  GLOWSTONE: 10,
  WATER: 11,
  FLOWER_RED: 12,
  FLOWER_YELLOW: 13,
  TALL_GRASS: 14,
  GLASS: 15,
  STONE_BRICK: 16,
  CRYSTAL: 17,
  SNOW: 18,
  GRAVEL: 19,
};

export const BLOCKS = [];
const def = (id, key, nameAr, o = {}) => {
  BLOCKS[id] = {
    id, key, nameAr,
    tiles: o.tiles || { top: T.STONE, side: T.STONE, bottom: T.STONE },
    solid: o.solid !== false,
    opaque: o.opaque !== false,
    cross: !!o.cross,
    liquid: !!o.liquid,
    emit: o.emit || 0,
    hardness: o.hardness ?? 0.7,
    sound: o.sound || 'stone',
    placeable: o.placeable !== false,
  };
};

def(B.AIR, 'air', 'هواء', { solid: false, opaque: false, tiles: {}, placeable: false });
def(B.GRASS, 'grass', 'عشب', { tiles: { top: T.GRASS_TOP, side: T.GRASS_SIDE, bottom: T.DIRT }, hardness: 0.36, sound: 'grass' });
def(B.DIRT, 'dirt', 'تراب', { tiles: { top: T.DIRT, side: T.DIRT, bottom: T.DIRT }, hardness: 0.34, sound: 'grass' });
def(B.STONE, 'stone', 'حجر', { tiles: { top: T.STONE, side: T.STONE, bottom: T.STONE }, hardness: 0.78, sound: 'stone' });
def(B.SAND, 'sand', 'رمل', { tiles: { top: T.SAND, side: T.SAND, bottom: T.SAND }, hardness: 0.32, sound: 'sand' });
def(B.LOG, 'log', 'جذع', { tiles: { top: T.LOG_TOP, side: T.LOG_SIDE, bottom: T.LOG_TOP }, hardness: 0.58, sound: 'wood' });
def(B.LEAVES, 'leaves', 'أوراق', { tiles: { top: T.LEAVES, side: T.LEAVES, bottom: T.LEAVES }, hardness: 0.24, sound: 'grass' });
def(B.PLANKS, 'planks', 'ألواح', { tiles: { top: T.PLANKS, side: T.PLANKS, bottom: T.PLANKS }, hardness: 0.5, sound: 'wood' });
def(B.BRICK, 'brick', 'طوب', { tiles: { top: T.BRICK, side: T.BRICK, bottom: T.BRICK }, hardness: 0.72, sound: 'stone' });
def(B.GLOWSTONE, 'glowstone', 'حجر متوهج', { tiles: { top: T.GLOWSTONE, side: T.GLOWSTONE, bottom: T.GLOWSTONE }, hardness: 0.82, sound: 'glass', emit: 1 });
def(B.WATER, 'water', 'ماء', { tiles: { top: T.WATER, side: T.WATER, bottom: T.WATER }, solid: false, opaque: false, liquid: true, placeable: false });
def(B.FLOWER_RED, 'flower_red', 'زهرة حمراء', { tiles: { top: T.FLOWER_RED, side: T.FLOWER_RED, bottom: T.FLOWER_RED }, solid: false, opaque: false, cross: true, hardness: 0.06, sound: 'grass', placeable: false });
def(B.FLOWER_YELLOW, 'flower_yellow', 'زهرة صفراء', { tiles: { top: T.FLOWER_YELLOW, side: T.FLOWER_YELLOW, bottom: T.FLOWER_YELLOW }, solid: false, opaque: false, cross: true, hardness: 0.06, sound: 'grass', placeable: false });
def(B.TALL_GRASS, 'tall_grass', 'عشب طويل', { tiles: { top: T.TALL_GRASS, side: T.TALL_GRASS, bottom: T.TALL_GRASS }, solid: false, opaque: false, cross: true, hardness: 0.06, sound: 'grass', placeable: false });
def(B.GLASS, 'glass', 'زجاج', { tiles: { top: T.GLASS, side: T.GLASS, bottom: T.GLASS }, opaque: false, hardness: 0.3, sound: 'glass', placeable: false });
def(B.STONE_BRICK, 'stone_brick', 'حجر منحوت', { tiles: { top: T.STONE_BRICK, side: T.STONE_BRICK, bottom: T.STONE_BRICK }, hardness: 0.95, sound: 'stone', placeable: false });
def(B.CRYSTAL, 'crystal', 'كريستال', { tiles: { top: T.CRYSTAL, side: T.CRYSTAL, bottom: T.CRYSTAL }, hardness: 0.86, sound: 'glass', emit: 1 });
def(B.SNOW, 'snow', 'ثلج', { tiles: { top: T.SNOW, side: T.SNOW, bottom: T.SNOW }, hardness: 0.25, sound: 'sand', placeable: false });
def(B.GRAVEL, 'gravel', 'حصى', { tiles: { top: T.GRAVEL, side: T.GRAVEL, bottom: T.GRAVEL }, hardness: 0.38, sound: 'sand', placeable: false });

export const HOTBAR = [B.GRASS, B.STONE, B.SAND, B.LOG, B.LEAVES, B.PLANKS, B.BRICK, B.GLOWSTONE, B.CRYSTAL];

export const isOpaque = (id) => id > 0 && id < BLOCKS.length && BLOCKS[id].opaque;
export const isSolid = (id) => id > 0 && id < BLOCKS.length && BLOCKS[id].solid;
export const isCross = (id) => id > 0 && id < BLOCKS.length && BLOCKS[id].cross;
export const isLiquid = (id) => id === B.WATER;
export const isReplaceable = (id) => id === B.AIR || id === B.WATER || isCross(id);
export const isTargetable = (id) => id !== B.AIR && id !== B.WATER;
export const emitsLight = (id) => id > 0 && id < BLOCKS.length && BLOCKS[id].emit > 0;
