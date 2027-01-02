/* @layer bridge-wasm @kind constants */
const HEADER = {
  mask: 0, width: 1, height: 2, cast: 4, castCount: 5, vram: 6, cgram: 7, groundTiles: 8, attributes: 9, brightness: 10,
  stage: 11, overlay: 12, mainModule: 13, submodule: 14, area: 15, isBig: 16, isFresh: 17, pendants: 18,
  room: 19, roomLight: 20, facing: 21, roomTiles: 22, roomAttributes: 23, plain: 24, darkness: 25, linkLight: 26, fromArea: 27, isFromBig: 28, frontShift: 29, roomKinds: 30, doorTypes: 31, doorAddresses: 32, doorDirections: 33, circle: 34,
} as const;
const HEADER_WORDS = 38;
const FULL_BRIGHTNESS = 15;
const FRONT_BIT = 0x2000;
const TILE_NUMBER = 0x1ff;
const TILE_PICTURE = 0x3ff;
const SOLID_WALL = 1;
const FEWEST_FRONT = 64;
const WALL_GONE = 0x7fff;
const EMPTY_TILE = 0x01ec;
const LAMP_CIRCLE: ReadonlySet<number> = new Set([298, 299, 301, 302, 303, 314, 315, 317, 318, 319, 487, 488]);
const NEXT_LAND = { tiles: 0, withoutShadows: 1, vram: 2, cgram: 3, isBig: 4, corrected: 5 } as const;
const NEXT_LAND_WORDS = 6;
const CORRECTED = { count: 0, places: 1, drawn: 2, bare: 3 } as const;
const CORRECTED_BYTES = (50 + 96 + 4) * 64;
const SCREEN_PX = 512;
const FIRST_SPECIAL_AREA = 0x80;
const CAST_FIELDS = 13;
const STRETCH_PX = 6;
const STOREY_PX = 24;
const HALF_STOREY_PX = 12;
const DRAWN_OVER = 1 << 2;
const PLAIN_LAYER = 1 << 1;
const GROUND_LAYERS = PLAIN_LAYER | DRAWN_OVER;
const VEIL_LAYER = 1 << 3;
const LOWER_LAYERS = 1 | VEIL_LAYER;
const FLOOR_LAYERS = GROUND_LAYERS | VEIL_LAYER;
const LOW_PX = 3;
const FEWEST_COVERED = 4;
const LOOKS_BELOW = 8;
const FEET_ROWS = 4;
const FEET_SHARE = 0.15;
const SPRITE_LAYER = 6;
const RAIN_OVERLAY = 0x9f;
const OVERLAY_BYTE = 0xff;
const MIST_OVERLAYS: ReadonlySet<number> = new Set([0x97, 0x9d]);
const AREA_STRIDE = 128;
const SCREEN_TILES = 64;
const CELLS: readonly number[] = Array.from({ length: SCREEN_TILES * SCREEN_TILES }, (_, cell) => cell);
const VRAM_WORDS = 0x8000;
const GROUND_TILE_WORDS = 0x4000;
const CGRAM_WORDS = 0x100;
const ATTRIBUTE_BYTES = 0x200;
const ROOM_FLOORS = 2;
const ROOM_LIGHT = { isDark: 1, hasCone: 2, hasTorches: 4 } as const;
const LIGHT_SCENE_FLAGS = {
  off: 0, record: 1, recordWithoutOvals: 3, recordWithEntries: 17, recordBlades: 145, ownFire: 513, recordAll: 13, recordAllWithoutOvals: 15, recordAllWithPainted: 79, recordAllKeepingOvals: 271, recordAllWithEntries: 21,
  recordAllWading: 53,
} as const;
const LEFT_OUT_FLAG = 2;
const KEPT_FLAG = 64;
const WORLD_CAST = 0;
const THROWN_CAST = 5;
const SOLID_THROWN: ReadonlySet<number> = new Set([0x05, 0x07, 0x09, 0x0a, 0x1f, 0x2c]);
const FLAT_SPRITES: ReadonlySet<number> = new Set([0x55, 0x6c, 0xba]);
const LYING_SPRITES: ReadonlySet<number> = new Set([
  0xac, 0xd8, 0xd9, 0xda, 0xdb, 0xdc, 0xdd, 0xde, 0xdf, 0xe0, 0xe1, 0xe2, 0xe3, 0xe4, 0xe5, 0xe6, 0xe7, 0xea, 0xeb,
]);
const AIRBORNE_SPRITES: ReadonlySet<number> = new Set([
  0x0c, 0x15, 0x1b, 0x50, 0x55, 0x5b, 0x5c, 0x70, 0x77, 0x7b, 0x7e, 0x7f, 0x82, 0x87, 0x89, 0x94, 0xbf, 0xd1,
]);
const IN_THE_AIR = 9;
const ROUND_SPRITES: ReadonlySet<number> = new Set([0x3e]);
const DARKEST = 31;
const BLACK_LIMIT = 2;
const GROUND_COLORS = 0x80;
const COLOR_SHIFTS = [0, 5, 10] as const;
const STANDING_SHARE = 0.8;
const LYING_SHARE = 0.3;
const IN_WATER_SHARE = 0.4;

export {
  BLACK_LIMIT, COLOR_SHIFTS, GROUND_COLORS,
  FIRST_SPECIAL_AREA, CORRECTED, CORRECTED_BYTES, NEXT_LAND, NEXT_LAND_WORDS, SCREEN_PX,
  DRAWN_OVER, FEET_ROWS, FEET_SHARE, FEWEST_COVERED, FLOOR_LAYERS, GROUND_LAYERS, HALF_STOREY_PX, LOOKS_BELOW, LOWER_LAYERS, LOW_PX, PLAIN_LAYER, VEIL_LAYER, SPRITE_LAYER,
  CELLS, EMPTY_TILE, FEWEST_FRONT, FRONT_BIT, LAMP_CIRCLE, SOLID_WALL, TILE_NUMBER, TILE_PICTURE, WALL_GONE,
  AIRBORNE_SPRITES, AREA_STRIDE, ATTRIBUTE_BYTES, CAST_FIELDS, CGRAM_WORDS, DARKEST, FLAT_SPRITES, GROUND_TILE_WORDS, FULL_BRIGHTNESS, HEADER, HEADER_WORDS, IN_THE_AIR, IN_WATER_SHARE, KEPT_FLAG, LEFT_OUT_FLAG,
  LIGHT_SCENE_FLAGS, LYING_SHARE, LYING_SPRITES, MIST_OVERLAYS, OVERLAY_BYTE, RAIN_OVERLAY, ROOM_FLOORS, ROOM_LIGHT, ROUND_SPRITES, SCREEN_TILES, SOLID_THROWN, STANDING_SHARE, STOREY_PX, STRETCH_PX, THROWN_CAST,
  VRAM_WORDS, WORLD_CAST,
};
