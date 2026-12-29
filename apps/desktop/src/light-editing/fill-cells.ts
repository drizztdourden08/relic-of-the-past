/* @layer renderer-app @kind logic */
import { isCliffAttribute } from '@rotp/game-core';
import type { AreaPixels, GroundLevel } from '@rotp/game-core';
import { connectedCells } from './connected-cells';
import { levelCells } from './level-cells';
import type { TilePoint } from './light-editing.type';

const fillCells = (area: AreaPixels, levels: readonly GroundLevel[], { col, row }: TilePoint): Set<number> => {
  const painted = levelCells(levels, area.cols);
  const start = row * area.cols + col;
  const own = painted.get(start);
  return connectedCells(start, area, (cell) => painted.get(cell) === own && !isCliffAttribute(area.attributes[cell] ?? 0));
};

export { fillCells };
