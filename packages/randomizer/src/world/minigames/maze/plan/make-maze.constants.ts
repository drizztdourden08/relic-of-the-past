/* @layer shared-game @kind constants */
import type { MazeLength } from '../maze.type';

const WAY_SHARE: Readonly<Record<MazeLength, { from: number; to: number; winding: number }>> = {
  short: { from: 0.22, to: 0.32, winding: 0.85 },
  normal: { from: 0.34, to: 0.48, winding: 0.85 },
  long: { from: 0.5, to: 0.72, winding: 0.97 },
};

const MOST_TRIES = 400;

/** The cells of the field (field/maze-cells.ts). */
const MAZE_CELLS = 124;

export { MAZE_CELLS, MOST_TRIES, WAY_SHARE };
