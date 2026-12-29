/* @layer shared-game @kind constants */
import type { MazeMove } from './maze.type';

const MAZE_LOCATION = 'check-058';
const MAZE_START_MESSAGE = 204;

const ROW_TILES = 64;
const CELL_STEP = 2;

const START = [24, 16] as const;
const GOAL = [20, 26] as const;
const WAY_IN = [24, 17] as const;
const WAY_OUT = [20, 27] as const;
const NOOK: readonly (readonly [number, number])[] = [[20, 24], [20, 25], [20, 26]];
const WAY_OUT_SLABS: readonly (readonly [number, number])[] = [[20, 26], [20, 27], [20, 28], [21, 28]];

const LANE_COLUMN = 24;
const LANE_ROWS = { from: 18, to: 23 } as const;
const CELL_COLUMNS = { from: 4, to: 26 } as const;
const CELL_ROWS = { from: 2, to: 26 } as const;
const BOTTOM_FENCE = { row: 27, from: 8, to: 21 } as const;
const LANE_FENCE = { column: 23, from: 17, to: 23 } as const;
const WOOD_FENCE = { column: 27, from: 2, to: 17 } as const;
const NOOK_FENCE: readonly (readonly [number, number])[] = [
  [19, 23], [20, 23], [21, 23], [21, 24], [21, 25], [21, 26], [19, 24], [19, 25], [22, 25], [23, 25],
];

const SLOPE_NODES: readonly (readonly [number, number])[] = [[6, 17], [4, 19], [2, 21], [8, 15], [7, 15], [5, 17], [3, 19]];

const GUARD_PLACES: readonly (readonly [number, number])[] = [[12, 25], [18, 12]];

const PERSON_MOVES: readonly MazeMove[] = [
  { type: 0x30, from: [8, 18], to: [20, 24] },
  { type: 0xeb, from: [7, 19], to: [20, 25] },
];

export {
  BOTTOM_FENCE, CELL_COLUMNS, CELL_ROWS, CELL_STEP, GOAL, GUARD_PLACES, LANE_COLUMN, LANE_FENCE, LANE_ROWS, MAZE_LOCATION, MAZE_START_MESSAGE, NOOK,
  NOOK_FENCE, PERSON_MOVES, ROW_TILES, SLOPE_NODES, START, WAY_IN, WAY_OUT, WAY_OUT_SLABS, WOOD_FENCE,
};
