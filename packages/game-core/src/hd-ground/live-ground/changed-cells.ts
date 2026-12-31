/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../ground-kinds';
import { MOST_PATCHED_CELLS } from './live-ground.constants';

const changedCells = (known: Uint16Array, now: Uint16Array, cols: number): CellBox | 'none' | 'all' => {
  const box = { left: cols, top: Infinity, right: 0, bottom: 0 };
  for (let cell = 0; cell < now.length; cell += 1) {
    if (known[cell] === now[cell]) continue;
    const col = cell % cols, row = Math.floor(cell / cols);
    box.left = Math.min(box.left, col);
    box.right = Math.max(box.right, col + 1);
    box.top = Math.min(box.top, row);
    box.bottom = Math.max(box.bottom, row + 1);
  }
  if (box.right === 0) return 'none';
  return (box.right - box.left) * (box.bottom - box.top) > MOST_PATCHED_CELLS ? 'all' : box;
};

export { changedCells };
