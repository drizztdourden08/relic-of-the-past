/* @layer bridge-wasm @kind constants */
import floorTiles from '../../../data/floor-tiles.json';

const FLOOR = { none: 0, earth: 1, tiles: 2, boards: 3, sand: 4 } as const;
const KNOWN_FLOORS: ReadonlyMap<string, number> = new Map(Object.entries(floorTiles));
const ROOM_COLS = 64;
const ROOM_CELLS = ROOM_COLS * ROOM_COLS;
const WORD_SPAN = 0x10000;
const INK_MASK = 15;
const ROW_INKS = 16;
const ROOM_INKS = 128;
const BOARD_LINE_INK = 12;
const EARTH_SLOTS: readonly number[] = [0, 2, 1];
const SAND_SLOT = 1;
const NEVER_DRAWN: Uint8Array = new Uint8Array(64).fill(255);
const PICTURES_PER_STEP = 60;
const ROWS_PER_STEP = 8;

export {
  BOARD_LINE_INK, EARTH_SLOTS, FLOOR, INK_MASK, KNOWN_FLOORS, NEVER_DRAWN, PICTURES_PER_STEP, ROOM_CELLS, ROOM_COLS, ROOM_INKS, ROW_INKS, ROWS_PER_STEP, SAND_SLOT, WORD_SPAN,
};
