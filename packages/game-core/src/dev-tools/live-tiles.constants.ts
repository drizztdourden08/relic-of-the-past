/* @layer bridge-wasm @kind constants */
const FLOOR_RAM: readonly number[] = [0x12000, 0x13000];
const FLOOR_TILES = 0x1000;
const AREA_MAP_RAM = 0x2000;
const AREA_MAP_ROW_BYTES = 128;
const QUARTER_CELLS = 32;
const QUARTER_PX = 512;

export { AREA_MAP_RAM, AREA_MAP_ROW_BYTES, FLOOR_RAM, FLOOR_TILES, QUARTER_CELLS, QUARTER_PX };
