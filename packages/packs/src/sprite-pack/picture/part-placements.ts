/* @layer shared-storage @kind logic */
import { sheetCellId } from '@rotp/game-data';
import type { PosePart, SpriteTargetRecord } from '@rotp/game-data';
import { SPRITE_SHEET_COLUMNS } from '@rotp/hub-contracts';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import type { Placement } from './picture.type';

const cellAt = (target: SpriteTargetRecord, part: PosePart, column: number, row: number): string => {
  const source = target.cells.find((cell) => cell.id === part.cell)?.source;
  if (source?.from !== 'sheet') return part.cell;
  return sheetCellId(source.sheet, source.tile + column + row * SPRITE_SHEET_COLUMNS);
};

const partPlacements = (target: SpriteTargetRecord, part: PosePart): Placement[] => {
  const span = part.size / SPRITE_CELL_SIZE;
  const { flipX = false, flipY = false } = part;
  const placements: Placement[] = [];
  for (let row = 0; row < span; row += 1) {
    for (let column = 0; column < span; column += 1) {
      placements.push({
        cell: cellAt(target, part, column, row),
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
