/* @layer shared-game @kind constants */
const GRID_COLUMNS = 32;
const GRID_START = 26;

const US_CELLS = { none: 0x59, back: 0x5a, forward: 0x44, end: 0x6f } as const;
const TILE_CELLS = { none: 0xa9, back: 0xbf, forward: 0x84, end: 0x8a } as const;

const JA_ROWS = 10;
const JA_CELLS = { none: 0x10, back: 0x11, forward: 0x12, end: 0x13 } as const;
const JA_CONTROL_ROW = 8;
const JA_CONTROL_COLUMNS: readonly number[] = [7, 26];

const FIRST_TILE_COLUMN = 3;
const FIRST_TILE_ROW = 7;
const BLOCK_COLUMNS = 5;
const BLOCK_ROWS = 7;
const BLOCK_STARTS: readonly number[] = [0, 7, 13, 20];

const TITLE_ROW = 3;
const TITLE_MIDDLE = 9;
const TITLE_ROOM = 18;
const IN_FRONT = 0x2000;

export {
  BLOCK_COLUMNS, BLOCK_ROWS, BLOCK_STARTS, FIRST_TILE_COLUMN, FIRST_TILE_ROW, GRID_COLUMNS, GRID_START, JA_CELLS, JA_CONTROL_COLUMNS,
  IN_FRONT, JA_CONTROL_ROW, JA_ROWS, TILE_CELLS, TITLE_MIDDLE, TITLE_ROOM, TITLE_ROW, US_CELLS,
};
