/* @layer renderer-app @kind logic */
import { isCliffAttribute } from '@rotp/game-core';
import type { AreaPixels, GroundLevel } from '@rotp/game-core';
import { levelCells } from './level-cells';
import type { TilePoint } from './light-editing.type';

const fillCells = (area: AreaPixels, levels: readonly GroundLevel[], { col, row }: TilePoint): Set<number> => {
  const painted = levelCells(levels, area.cols);
  const start = row * area.cols + col;
  const own = painted.get(start);
  const cells = new Set<number>();
  const waiting = [start];
  for (let cell = waiting.pop(); cell !== undefined; cell = waiting.pop()) {
    if (cells.has(cell) || painted.get(cell) !== own || isCliffAttribute(area.attributes[cell] ?? 0)) continue;
    cells.add(cell);
    const x = cell % area.cols;
    if (x > 0) waiting.push(cell - 1);
    if (x < area.cols - 1) waiting.push(cell + 1);
    if (cell >= area.cols) waiting.push(cell - area.cols);
    if (cell < area.cols * (area.rows - 1)) waiting.push(cell + area.cols);
  }
  return cells;
};

export { fillCells };
