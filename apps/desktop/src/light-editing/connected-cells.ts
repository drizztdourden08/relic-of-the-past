/* @layer renderer-app @kind logic */
import { neighbourCells } from './neighbour-cells';

const connectedCells = (start: number, size: { cols: number; rows: number }, belongs: (cell: number) => boolean): Set<number> => {
  const cells = new Set<number>();
  const waiting = [start];
  for (let cell = waiting.pop(); cell !== undefined; cell = waiting.pop()) {
    if (cells.has(cell) || !belongs(cell)) continue;
    cells.add(cell);
    waiting.push(...neighbourCells(cell, size.cols, size.rows));
  }
  return cells;
};

export { connectedCells };
