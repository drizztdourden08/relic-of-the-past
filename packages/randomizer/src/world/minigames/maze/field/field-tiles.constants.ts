/* @layer shared-game @kind constants */
import { GROUND } from '../maze-tiles.constants';

const FOOT_TILES = [0xfff0, 0xfff1] as const;

const SAND = 0xc6;
const CLIFF_SIDE = 0x16a;

type Clearing = readonly [fromColumn: number, toColumn: number, fromRow: number, toRow: number];

const CLEARINGS: readonly Clearing[] = [
  [8, 31, 0, 17], [7, 7, 16, 16], [6, 7, 17, 17], [5, 24, 18, 18], [4, 24, 19, 19], [3, 24, 20, 20], [2, 24, 21, 21], [3, 24, 22, 22],
  [4, 24, 23, 23], [5, 22, 24, 24], [6, 24, 25, 25], [7, 23, 26, 26], [8, 22, 27, 27], [20, 21, 28, 28], [21, 21, 29, 29],
];

type TileRun = readonly [column: number, row: number, tiles: readonly number[]];

const many = (count: number, tile: number): number[] => Array<number>(count).fill(tile);

const WOOD_TOP_COLUMNS: readonly number[] = [8, 11, 14, 17, 20, 23, 26];
const WOOD_SIDE_ROWS: readonly number[] = [0, 6, 12];

const WOOD_TOP: readonly TileRun[] = WOOD_TOP_COLUMNS.flatMap((column): TileRun[] => [
  [column, 0, [0x83, 0x25, 0x82]], [column, 1, [0x87, 0x88, 0x86]],
]);

const WOOD_SIDE: readonly TileRun[] = WOOD_SIDE_ROWS.flatMap((row): TileRun[] => [
  [28, row, [row === 0 ? 0x82 : 0xe7, 0x83, 0x44, 0xa]], [29, row + 1, [0x87, 0x53, 0x14]], [30, row + 2, [0x89, 0x1c]],
  [28, row + 3, [0xb5, 0xb6, 0x8, 0x9]], [28, row + 4, [0xb9, 0x11, 0x12, 0x13]], [28, row + 5, [0xbe, 0x1, 0x2, 0x0]],
]);

const DARK_CLIFF: readonly TileRun[] = [
  [0, 22, [0x15e, 0x15f, 0x160]],
  [0, 23, [0x165, 0x166, 0x167, 0x160]],
  [0, 24, [SAND, 0x171, 0x166, 0x167, 0x160]],
  [0, 25, [SAND, SAND, 0x171, 0x166, 0x167, 0x160]],
  [0, 26, [SAND, SAND, SAND, 0x171, 0x166, 0x167, 0x160]],
  [0, 27, [SAND, SAND, SAND, SAND, 0x171, 0x166, 0x167, 0x168]],
  [4, 28, [SAND, 0x171, 0x166, 0x172, ...many(10, 0x15e), 0x15f, 0x160]],
  [5, 29, [SAND, 0x171, ...many(11, 0x165), 0x166, 0x167, 0x168]],
  [18, 30, [0x171, 0x166, 0x172, 0x15e]],
  [18, 31, [SAND, 0x171, 0x165]],
];

const BROWN_CLIFF: readonly TileRun[] = [
  [7, 3, [CLIFF_SIDE]], [7, 4, [CLIFF_SIDE]], [7, 5, [CLIFF_SIDE]],
  [24, 25, [0x1e7]],
  [23, 26, [0x1e7, 0x1eb]],
  [22, 27, [0x1e7, 0x1eb, 0x153]],
  [22, 28, [0x1ed, 0x1ee, 0x186]],
  [22, 29, [0x1ed, CLIFF_SIDE]],
  [22, 30, FOOT_TILES],
];

const FIELD_RUNS: readonly TileRun[] = [
  ...CLEARINGS.flatMap(([from, to, top, bottom]) =>
    Array.from({ length: bottom - top + 1 }, (_unused, step): TileRun => [from, top + step, many(to - from + 1, GROUND)])),
  ...WOOD_TOP, ...WOOD_SIDE, ...DARK_CLIFF, ...BROWN_CLIFF,
];

export { FIELD_RUNS };
