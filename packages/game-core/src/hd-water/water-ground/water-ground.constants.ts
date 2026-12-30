/* @layer bridge-wasm @kind data */
const WATER_CLASS = { none: 0, dark: 1, deep: 2, foam: 3, shallow: 4 } as const;
const ENTRY_COUNT = 256;
const TILE_COUNT = 1024;
const TILES_ACROSS = 32;
const ATLAS_SIDE = 256;
const OUTDOOR_ROW = 7;
const OUTDOOR_COLORS: readonly (readonly [color: number, kind: keyof typeof WATER_CLASS])[] = [
  [2, 'dark'], [3, 'deep'], [4, 'foam'], [6, 'shallow'],
];
const WATER_COLOR_ENTRIES: readonly number[] = [0x70, 0x72, 0x73, 0x74, 0x76];
const OUTDOOR_FALLS: ReadonlySet<number> = new Set([0x1c6, 0x1c7, 0x1cb, 0x1cc, 0x1cd, 0x1e5, 0x1e6, 0x1f4, 0x1f5, 0x1f6]);
const OUTDOOR_OPEN_TILES: readonly (readonly [tile: number, color: number])[] = [[0x1fe, 3], [0x1b4, 6]];
const WET_ATTRIBUTES: ReadonlySet<number> = new Set([0x08, 0x09]);
const LAKE_REACH = 9;

export {
  ATLAS_SIDE, ENTRY_COUNT, LAKE_REACH, OUTDOOR_COLORS, OUTDOOR_FALLS, OUTDOOR_OPEN_TILES, OUTDOOR_ROW, TILE_COUNT, TILES_ACROSS, WATER_CLASS, WATER_COLOR_ENTRIES, WET_ATTRIBUTES,
};
