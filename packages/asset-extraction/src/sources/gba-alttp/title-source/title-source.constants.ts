/* @layer shared-asset-extraction @kind constants */

const TITLE_TILES = 0x083b37b4;
const TITLE_ENGLISH_TILES = 0x083c23d4;
const TITLE_ENGLISH_TILE = 0x100;
const TITLE_LOGO_MAP = 0x083b5144;
const TITLE_MAP_IN_VRAM = 0xa000;
const TITLE_ENGLISH_MAP = 0x0822b088;
const TITLE_SPRITE_TILES = 0x083b4920;
const TITLE_BACKGROUND_COLOURS = 0x083b556c;
const TITLE_SPRITE_COLOURS = 0x083b566c;

const ROW_BYTES = 32;
const TILE_BYTES = 32;
const MAP_SIDE = 32;
const END_OF_PATCH = 0xffff;

/** The rows of the map that hold the logo. */
const LOGO_ROWS = { first: 9, count: 10 } as const;

/** Rows 8 and 9 of the background, from the block that starts at row 2, then the sprite rows of the sword and of the line below. */
const TITLE_COLOUR_ROWS: readonly number[] = [
  TITLE_BACKGROUND_COLOURS + 6 * ROW_BYTES, TITLE_BACKGROUND_COLOURS + 7 * ROW_BYTES,
  TITLE_SPRITE_COLOURS + 6 * ROW_BYTES, TITLE_SPRITE_COLOURS + 5 * ROW_BYTES,
];

const FIRST_LOGO_ROW = 8;

const SHEET_WIDE = 32;
const SWORD = { row: 4, column: 0, pieces: 8 } as const;
const PRESS_START = { row: 0, column: 0, pieces: 6 } as const;

export {
  END_OF_PATCH, FIRST_LOGO_ROW, LOGO_ROWS, MAP_SIDE, PRESS_START, ROW_BYTES, SHEET_WIDE, SWORD, TILE_BYTES, TITLE_COLOUR_ROWS,
  TITLE_ENGLISH_MAP, TITLE_ENGLISH_TILE, TITLE_ENGLISH_TILES, TITLE_LOGO_MAP, TITLE_MAP_IN_VRAM, TITLE_SPRITE_TILES, TITLE_TILES,
};
