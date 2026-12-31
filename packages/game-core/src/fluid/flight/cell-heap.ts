/* @layer bridge-wasm @kind logic */
import type { CellHeap } from './cell-heap.type';

const cellHeap = (costs: Float64Array): CellHeap => {
  const cells: number[] = [], keys: number[] = [];
  const keyAt = (at: number): number => keys[at] ?? Infinity;
  const put = (at: number, cell: number, key: number): void => {
    cells[at] = cell;
    keys[at] = key;
  };
  const rise = (from: number, cell: number, key: number): void => {
    let at = from;
    while (at > 0 && keyAt((at - 1) >> 1) > key) {
      const above = (at - 1) >> 1;
      put(at, cells[above] ?? 0, keyAt(above));
      at = above;
    }
    put(at, cell, key);
  };
  const sink = (cell: number, key: number): void => {
    let at = 0;
    for (;;) {
      const left = at * 2 + 1, below = keyAt(left + 1) < keyAt(left) ? left + 1 : left;
      if (keyAt(below) >= key) break;
      put(at, cells[below] ?? 0, keyAt(below));
      at = below;
    }
    put(at, cell, key);
  };
  return {
    push: (cell) => rise(cells.length, cell, costs[cell] ?? Infinity),
    pop: () => {
      const first = cells[0];
      if (first === undefined) return null;
      const cost = keyAt(0), last = cells.pop() ?? 0, lastKey = keys.pop() ?? 0;
      if (cells.length > 0) sink(last, lastKey);
      return { cell: first, cost };
    },
  };
};

export { cellHeap };
