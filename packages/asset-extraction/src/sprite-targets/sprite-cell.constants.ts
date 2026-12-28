/* @layer shared-asset-extraction @kind constants */
const CELL_SIZE = 8;

const CELL_BYTES = 32;

const SHEET_CELL_BYTES = 24;

const SHEET_TILES = 64;

const COMMON_TILES = 256;

const CELL_COLORS = 15;

const HIGH_HALF_SHEETS: readonly number[] = [0x52, 0x53, 0x5a, 0x5b, 0x5c, 0x5e, 0x5f];

const HIGH_HALF_OFFSET = 8;

const COMMON_SHEETS = [{ sheet: 0, high: true }, { sheet: 10, high: true }, { sheet: 6, high: false }, { sheet: 7, high: false }] as const;

const NO_COLOR = '#000000';

const HEX = 16;

export {
  CELL_BYTES, CELL_COLORS, CELL_SIZE, COMMON_SHEETS, COMMON_TILES, HEX, HIGH_HALF_OFFSET, HIGH_HALF_SHEETS, NO_COLOR, SHEET_CELL_BYTES,
  SHEET_TILES,
};
