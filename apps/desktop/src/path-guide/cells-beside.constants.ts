/* @layer renderer-lib @kind constants */

const FLOOR_CELLS = 4096;

const ROW_CELLS = 64;

const CELL_PX = 8;

const SIDES = [
  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: -2, col: 0 }, { row: -2, col: 1 },
  { row: 0, col: 2 }, { row: 1, col: 2 }, { row: 0, col: -2 }, { row: 1, col: -2 },
] as const;

export { CELL_PX, FLOOR_CELLS, ROW_CELLS, SIDES };
