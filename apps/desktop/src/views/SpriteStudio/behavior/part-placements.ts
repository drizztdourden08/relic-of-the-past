/* @layer renderer-components @kind logic */
import { sheetCellId } from '@rotp/game-data';
import type { PosePart, SpriteTargetRecord } from '@rotp/game-data';
import { CELL, SHEET_STEP } from './studio-art.constants';
import type { Placement } from './studio-art.type';

const cellAt = (target: SpriteTargetRecord, part: PosePart, column: number, row: number): string => {
  const source = target.cells.find((cell) => cell.id === part.cell)?.source;
  if (source?.from !== 'sheet') return part.cell;
  return sheetCellId(source.sheet, source.tile + column + row * SHEET_STEP);
};

const partPlacements = (target: SpriteTargetRecord, part: PosePart): Placement[] => {
  const span = part.size / CELL;
  const flipX = part.flipX ?? false;
  const flipY = part.flipY ?? false;
  const placements: Placement[] = [];
  for (let row = 0; row < span; row += 1) {
    for (let column = 0; column < span; column += 1) {
      placements.push({
        cell: cellAt(target, part, column, row),
        x: part.x + (flipX ? span - 1 - column : column) * CELL,
        y: part.y + (flipY ? span - 1 - row : row) * CELL,
        flipX,
        flipY,
      });
    }
  }
  return placements;
};

export { partPlacements };
