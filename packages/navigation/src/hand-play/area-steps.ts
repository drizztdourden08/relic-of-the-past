/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID, NEIGHBOUR_STEPS, UNREACHED } from './hand-play.constants';
import type { SpotTest, WalkGround } from './hand-play.type';
import { inGrid } from './in-grid';
import { tilePixel } from './tile-pixel';

const isSeam = (line: number): boolean => line === GRID - 1 || line === GRID;

const areaSteps = ({ origin, span, isReached }: WalkGround, canStand: SpotTest, start: GridPos): Uint16Array => {
  const steps = new Uint16Array(span * span).fill(UNREACHED);
  const isOpen = (tile: GridPos): boolean => inGrid(tile, span) && isReached(tile)
    && ((!isSeam(tile.row) && !isSeam(tile.col)) || canStand(tilePixel(origin, tile)));
  const queue = [start];
  steps[start.row * span + start.col] = 0;
  for (const { row, col } of queue) {
    const count = (steps[row * span + col] ?? 0) + 1;
    for (const [rowStep, colStep] of NEIGHBOUR_STEPS) {
      const next = { row: row + rowStep, col: col + colStep };
      const index = next.row * span + next.col;
      if (steps[index] !== UNREACHED || !isOpen(next)) continue;
      steps[index] = count;
      queue.push(next);
    }
  }
  return steps;
};

export { areaSteps };
