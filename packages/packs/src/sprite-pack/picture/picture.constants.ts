/* @layer shared-storage @kind constants */
import { SPRITE_CELL_SIZE } from '../sprite-pack.constants';
import type { PictureLayout } from './picture.type';

const EMPTY_LAYOUT: PictureLayout = { left: 0, top: 0, width: SPRITE_CELL_SIZE, height: SPRITE_CELL_SIZE, placements: [] };

const TILE_SHEET_COLUMNS = 8;

export { EMPTY_LAYOUT, TILE_SHEET_COLUMNS };
