/* @layer renderer-app @kind logic */
import type { AreaPixels } from '@rotp/game-core';
import type { TilePoint } from './light-editing.type';

const brushCells = ({ cols, rows }: AreaPixels, { col, row }: TilePoint, size: number): number[] => {
  const cells: number[] = [];
  const left = col - Math.floor((size - 1) / 2), top = row - Math.floor((size - 1) / 2);
  for (let y = Math.max(0, top); y < Math.min(rows, top + size); y += 1) {
    for (let x = Math.max(0, left); x < Math.min(cols, left + size); x += 1) cells.push(y * cols + x);
  }
  return cells;
};

export { brushCells };
