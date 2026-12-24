/* @layer bridge-wasm @kind logic */
import { NEIGHBOUR_STEPS } from './hand-play.constants';
import type { StandTest } from './hand-play.type';
import { inGrid } from './in-grid';
import { NO_PARENT } from './tile-path.constants';

const gridSearch = (open: StandTest, start: number, span: number): Int32Array => {
  const parents = new Int32Array(span * span).fill(NO_PARENT);
  parents[start] = start;
  const queue = [start];
  for (const at of queue) {
    const row = Math.floor(at / span);
    const col = at % span;
    for (const [rowStep, colStep] of NEIGHBOUR_STEPS) {
      const next = { row: row + rowStep, col: col + colStep };
      const index = next.row * span + next.col;
      if (!inGrid(next, span) || parents[index] !== NO_PARENT || !open(next)) continue;
      parents[index] = at;
      queue.push(index);
    }
  }
  return parents;
};

export { gridSearch };
