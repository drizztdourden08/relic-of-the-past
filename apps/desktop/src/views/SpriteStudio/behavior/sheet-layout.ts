/* @layer renderer-components @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { CELL, SHEET_COLUMNS } from './studio-art.constants';
import type { PictureLayout } from './studio-art.type';

const sheetLayout = (target: SpriteTargetRecord): PictureLayout => {
  const rows = Math.max(1, Math.ceil(target.cells.length / SHEET_COLUMNS));
  return {
    width: SHEET_COLUMNS * CELL,
    height: rows * CELL,
    placements: target.cells.map((cell, index) => ({
      cell: cell.id,
      x: (index % SHEET_COLUMNS) * CELL,
      y: Math.floor(index / SHEET_COLUMNS) * CELL,
      flipX: false,
      flipY: false,
    })),
  };
};

export { sheetLayout };
