/* @layer bridge-wasm @kind constants */
const HEADER = {
  mask: 0, width: 1, height: 2, cast: 4, castCount: 5, vram: 6, cgram: 7, groundTiles: 8, attributes: 9, brightness: 10,
  stage: 11, overlay: 12, mainModule: 13, submodule: 14, area: 15, isBig: 16, isFresh: 17, pendants: 18,
  room: 19, roomLight: 20, facing: 21, roomTiles: 22, roomAttributes: 23, plain: 24, darkness: 25, linkLight: 26,
} as const;
const HEADER_WORDS = 27;
const CAST_FIELDS = 12;
const STRETCH_PX = 6;
const STOREY_PX = 18;
const RAIN_OVERLAY = 0x9f;
const MIST_OVERLAYS: ReadonlySet<number> = new Set([0x97, 0x9d]);
const AREA_STRIDE = 128;
const SCREEN_TILES = 64;
const VRAM_WORDS = 0x8000;
const GROUND_TILE_WORDS = 0x4000;
const CGRAM_WORDS = 0x100;
const ATTRIBUTE_BYTES = 0x200;
const ROOM_FLOORS = 2;
const ROOM_LIGHT = { isDark: 1, hasCone: 2, hasTorches: 4 } as const;
const LIGHT_SCENE_FLAGS = { off: 0, record: 1, recordWithoutOvals: 3, recordAll: 13, recordAllWithoutOvals: 15, recordAllWithEntries: 21, recordAllWading: 53 } as const;
const WORLD_CAST = 0;
const THROWN_CAST = 5;
const SOLID_THROWN: ReadonlySet<number> = new Set([0x05, 0x07, 0x09, 0x0a, 0x1f, 0x2c]);
const FLAT_SPRITES: ReadonlySet<number> = new Set([0x55, 0x6c, 0xba]);
const LYING_SPRITES: ReadonlySet<number> = new Set([
  0xd8, 0xd9, 0xda, 0xdb, 0xdc, 0xdd, 0xde, 0xdf, 0xe0, 0xe1, 0xe2, 0xe4, 0xe5, 0xe6, 0xe7, 0xea, 0xeb,
]);
const AIRBORNE_SPRITES: ReadonlySet<number> = new Set([
  0x0c, 0x15, 0x1b, 0x50, 0x55, 0x56, 0x5b, 0x5c, 0x70, 0x77, 0x7b, 0x7e, 0x7f, 0x82, 0x87, 0x89, 0x94, 0xbf, 0xd1,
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
  AIRBORNE_SPRITES, AREA_STRIDE, ATTRIBUTE_BYTES, BLACK_LIMIT, CAST_FIELDS, CGRAM_WORDS, COLOR_SHIFTS, DARKEST, FLAT_SPRITES, GROUND_COLORS, GROUND_TILE_WORDS, HEADER, HEADER_WORDS, IN_THE_AIR, IN_WATER_SHARE,
  LIGHT_SCENE_FLAGS, LYING_SHARE, LYING_SPRITES, MIST_OVERLAYS, RAIN_OVERLAY, ROOM_FLOORS, ROOM_LIGHT, ROUND_SPRITES, SCREEN_TILES, SOLID_THROWN, STANDING_SHARE, STOREY_PX, STRETCH_PX, THROWN_CAST,
  VRAM_WORDS, WORLD_CAST,
};
