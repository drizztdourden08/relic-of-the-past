/* @layer bridge-wasm @kind constants */
import type { WaterLooks, WaterPlane } from './water-ground.type';

const WATER_CLASS = { none: 0, dark: 1, deep: 2, foam: 3, shallow: 4 } as const;
const TILE_NATURE = { dry: 0, wet: 1, fall: 2, jet: 3, basin: 4 } as const;
const ENTRY_COUNT = 256;
const TILE_COUNT = 1024;
const TILES_ACROSS = 32;
const ATLAS_SIDE = 256;
const WATER_ROW = 7;
const WATER_ROW_START = 0x70;
const OUTDOOR_LOOK: WaterLooks = {
  colors: [[2, 'dark'], [3, 'deep'], [4, 'foam'], [6, 'shallow']], tones: [0x70, 0x72, 0x73, 0x74, 0x76],
};
const ROOM_LOOK: WaterLooks = {
  colors: [[2, 'deep'], [3, 'deep'], [4, 'foam'], [5, 'dark'], [6, 'shallow'], [7, 'foam']], tones: [0x70, 0x75, 0x72, 0x77, 0x76],
};
const OUTDOOR_FALLS: ReadonlySet<number> = new Set([0x1c6, 0x1c7, 0x1cb, 0x1cc, 0x1cd, 0x1e5, 0x1e6, 0x1f4, 0x1f5, 0x1f6]);
const OUTDOOR_DRY: ReadonlySet<number> = new Set([0x1d5]);
const WARP_ATTRIBUTE = 0x4b;
const OUTDOOR_OPEN_TILES: readonly (readonly [tile: number, color: number])[] = [[0x1fe, 3], [0x1b4, 6]];
const WET_ATTRIBUTES: ReadonlySet<number> = new Set([0x08, 0x09]);
const SHALLOW = 1;
const DEEP = 2;
const DEEP_ATTRIBUTE = 0x08;
const LAKE_REACH = 9;
const EDGE_FADE = 6;
const CALM = 255;
const LIKE_WATER = 8;
const ALIKE_STEPS = 1;
const CHANNEL_SHIFTS = [0, 5, 10] as const;
const COLOR_MASK = 0x7fff;
const COLORS_PER_ROW = 16;
const BACKGROUND_ENTRIES = 128;
const ROOM_JETS: ReadonlySet<number> = new Set([0x1b2, 0x1b3]);
const JET_BASIN = 0x1b5;
const FORGE_COLORS = [2, 6] as const;
const WALL_ROWS = 3;
const THING_CELLS = 16;
const MARKED = 255;
const CURRENT_TILE = 0x1b0;
const CURRENT_SPEED = 30;
const WATER_PLANES: readonly WaterPlane[] = ['ground', 'veil'];

export {
  ALIKE_STEPS, ATLAS_SIDE, BACKGROUND_ENTRIES, CALM, CHANNEL_SHIFTS, COLOR_MASK, COLORS_PER_ROW, DEEP, DEEP_ATTRIBUTE, CURRENT_SPEED, CURRENT_TILE, ENTRY_COUNT, EDGE_FADE, FORGE_COLORS, LAKE_REACH, LIKE_WATER, OUTDOOR_DRY, OUTDOOR_FALLS, OUTDOOR_LOOK, OUTDOOR_OPEN_TILES,
  WALL_ROWS, JET_BASIN, MARKED, ROOM_JETS, ROOM_LOOK, SHALLOW, THING_CELLS, TILE_COUNT, TILE_NATURE, TILES_ACROSS, WATER_CLASS, WATER_PLANES, WATER_ROW, WATER_ROW_START, WARP_ATTRIBUTE, WET_ATTRIBUTES,
};
