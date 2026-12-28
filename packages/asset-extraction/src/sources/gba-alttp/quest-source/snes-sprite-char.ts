/* @layer shared-asset-extraction @kind logic */
import {
  CHAR_FLAG_BITS, CHAR_GRID_COLUMN_MASK, CHAR_GRID_ROW_SHIFT, CHAR_SHEET_COLUMNS_SHIFT, CHAR_SHEET_COLUMN_MASK,
  CHAR_SHEET_ROWS_SHIFT, CHAR_SHEET_ROW_MASK, CHAR_SHEET_TILE_SHIFT,
} from './quest-source.constants';

const snesSpriteChar = (cartridge: number): number => {
  const row = (cartridge & ~CHAR_FLAG_BITS) >>> CHAR_GRID_ROW_SHIFT;
  const column = cartridge & CHAR_GRID_COLUMN_MASK;
  const sheet = (row >>> CHAR_SHEET_ROWS_SHIFT) * 2 + (column >>> CHAR_SHEET_COLUMNS_SHIFT);
  const tile = (sheet << CHAR_SHEET_TILE_SHIFT)
    | ((row & CHAR_SHEET_ROW_MASK) << CHAR_SHEET_COLUMNS_SHIFT)
    | (column & CHAR_SHEET_COLUMN_MASK);
  return (cartridge & CHAR_FLAG_BITS) | tile;
};

export { snesSpriteChar };
