/* @layer renderer-lib @kind constants */

const FLOOR_CELLS = 4096;

const ROW_CELLS = 64;

const BESIDE_POT = [
  { row: 2, col: 0 }, { row: 2, col: 1 }, { row: -2, col: 0 }, { row: -2, col: 1 },
  { row: 0, col: 2 }, { row: 1, col: 2 }, { row: 0, col: -2 }, { row: 1, col: -2 },
] as const;

export { BESIDE_POT, FLOOR_CELLS, ROW_CELLS };
