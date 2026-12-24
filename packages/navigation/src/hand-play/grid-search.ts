/* @layer bridge-wasm @kind logic */
import { GRID, NEIGHBOUR_STEPS } from './hand-play.constants';
import type { StandTest } from './hand-play.type';
import { inGrid } from './in-grid';
import { NO_PARENT } from './tile-path.constants';

const gridSearch = (open: StandTest, start: number, goal: number): Int32Array => {
  const parents = new Int32Array(GRID * GRID).fill(NO_PARENT);
  parents[start] = start;
  const queue = [start];
  for (const at of queue) {
    if (at === goal) return parents;
    const row = Math.floor(at / GRID);
    const col = at % GRID;
    for (const [rowStep, colStep] of NEIGHBOUR_STEPS) {
      const next = { row: row + rowStep, col: col + colStep };
      const index = next.row * GRID + next.col;
      if (!inGrid(next) || parents[index] !== NO_PARENT || !open(next)) continue;
      parents[index] = at;
      queue.push(index);
    }
  }
  return parents;
};

export { gridSearch };
