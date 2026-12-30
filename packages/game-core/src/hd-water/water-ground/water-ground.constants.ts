/* @layer bridge-wasm @kind data */
import type { WaterColors, WaterKinds, WaterPlane } from './water-ground.type';

const WATER_CLASS = { none: 0, dark: 1, deep: 2, foam: 3, shallow: 4 } as const;
const TILE_NATURE = { dry: 0, wet: 1, fall: 2 } as const;
const ENTRY_COUNT = 256;
const TILE_COUNT = 1024;
const TILES_ACROSS = 32;
const ATLAS_SIDE = 256;
const WATER_ROW = 7;
const WATER_ROW_START = 0x70;
const OUTDOOR_COLORS: WaterColors = [[2, 'dark'], [3, 'deep'], [4, 'foam'], [6, 'shallow']];
const ROOM_COLORS: WaterColors = [[2, 'deep'], [3, 'deep'], [4, 'foam'], [5, 'dark'], [6, 'shallow'], [7, 'foam']];
const OUTDOOR_TONES: WaterKinds['tones'] = [0x70, 0x72, 0x73, 0x74, 0x76];
const ROOM_TONES: WaterKinds['tones'] = [0x70, 0x75, 0x72, 0x77, 0x76];
const OUTDOOR_FALLS: ReadonlySet<number> = new Set([0x1c6, 0x1c7, 0x1cb, 0x1cc, 0x1cd, 0x1e5, 0x1e6, 0x1f4, 0x1f5, 0x1f6]);
const OUTDOOR_OPEN_TILES: readonly (readonly [tile: number, color: number])[] = [[0x1fe, 3], [0x1b4, 6]];
const WET_ATTRIBUTES: ReadonlySet<number> = new Set([0x08, 0x09]);
const LAKE_REACH = 9;
const CALM = 255;
const CURRENT_TILE = 0x1b0;
const CURRENT_SPEED = 18;
const WATER_PLANES: readonly WaterPlane[] = ['ground', 'veil'];

export {
  ATLAS_SIDE, CALM, CURRENT_SPEED, CURRENT_TILE, ENTRY_COUNT, LAKE_REACH, OUTDOOR_COLORS, OUTDOOR_FALLS, OUTDOOR_OPEN_TILES, OUTDOOR_TONES,
  ROOM_COLORS, ROOM_TONES, TILE_COUNT, TILE_NATURE, TILES_ACROSS, WATER_CLASS, WATER_PLANES, WATER_ROW, WATER_ROW_START, WET_ATTRIBUTES,
};
