/* @layer shared-game @kind constants */
const TILE_MASK = 0x3f;

const SHEET_COLUMNS = 16;

const BIG_TILE_STEPS: readonly number[] = [0, 1, SHEET_COLUMNS, SHEET_COLUMNS + 1];

const SMALL_TILE_STEPS: readonly number[] = [0];

const CELL_ID_RADIX = 16;

const ROW_COLORS = 15;

export { BIG_TILE_STEPS, CELL_ID_RADIX, ROW_COLORS, SHEET_COLUMNS, SMALL_TILE_STEPS, TILE_MASK };
