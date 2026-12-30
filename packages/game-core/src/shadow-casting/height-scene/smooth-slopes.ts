/* @layer bridge-wasm @kind logic */
import { SMOOTHING_ROUNDS } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const smoothSlopes = (levels: readonly LevelCell[], cols: number, rows: number): Float32Array => {
  const out = Float32Array.from(levels, (level) => (typeof level === 'number' ? level : 0));
  const slopes = levels.flatMap((level, cell) => (typeof level === 'number' ? [] : [cell]));
  const at = (col: number, row: number): number =>
    out[Math.min(rows - 1, Math.max(0, row)) * cols + Math.min(cols - 1, Math.max(0, col))] ?? 0;
  for (let round = 0; round < SMOOTHING_ROUNDS; round += 1) {
    for (const cell of slopes) {
      const col = cell % cols, row = Math.floor(cell / cols);
      out[cell] = (at(col - 1, row) + at(col + 1, row) + at(col, row - 1) + at(col, row + 1)) / 4;
    }
  }
  return out;
};

export { smoothSlopes };
