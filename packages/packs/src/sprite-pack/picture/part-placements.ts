/* @layer shared-storage @kind logic */
import type { PosePart } from '@rotp/game-data';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import { cellBeside } from './cell-beside';
import type { Placement } from './picture.type';

const partPlacements = (part: PosePart): Placement[] => {
  const span = part.size / SPRITE_CELL_SIZE;
  const { flipX = false, flipY = false } = part;
  const placements: Placement[] = [];
  for (let row = 0; row < span; row += 1) {
    for (let column = 0; column < span; column += 1) {
      placements.push({
        cell: cellBeside(part.cell, { column, row }),
        x: part.x + (flipX ? span - 1 - column : column) * SPRITE_CELL_SIZE,
        y: part.y + (flipY ? span - 1 - row : row) * SPRITE_CELL_SIZE,
        flipX,
        flipY,
      });
    }
  }
  return placements;
};

export { partPlacements };
