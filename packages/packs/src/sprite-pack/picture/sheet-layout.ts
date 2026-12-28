/* @layer shared-storage @kind logic */
import type { SpriteTargetRecord } from '@rotp/game-data';
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import { TILE_SHEET_COLUMNS } from './picture.constants';
import type { PictureLayout } from './picture.type';

const sheetLayout = ({ cells }: SpriteTargetRecord): PictureLayout => ({
  left: 0,
  top: 0,
  width: TILE_SHEET_COLUMNS * SPRITE_CELL_SIZE,
  height: Math.max(1, Math.ceil(cells.length / TILE_SHEET_COLUMNS)) * SPRITE_CELL_SIZE,
  placements: cells.map(({ id }, index) => ({
    cell: id,
    x: (index % TILE_SHEET_COLUMNS) * SPRITE_CELL_SIZE,
    y: Math.floor(index / TILE_SHEET_COLUMNS) * SPRITE_CELL_SIZE,
    flipX: false,
    flipY: false,
  })),
});

export { sheetLayout };
