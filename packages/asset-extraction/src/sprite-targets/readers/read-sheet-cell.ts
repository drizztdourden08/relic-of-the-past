/* @layer shared-asset-extraction @kind logic */
import { decode3bppTile } from '../../graphics/bitplane-decoder';
import { HIGH_HALF_SHEETS, SHEET_CELL_BYTES, SHEET_TILES } from '../sprite-cell.constants';
import { highHalf } from './high-half';

const readSheetCell = (sheetBytes: Uint8Array, sheet: number, tile: number): Uint8Array | null => {
  if (tile < 0 || tile >= SHEET_TILES || sheetBytes.length < (tile + 1) * SHEET_CELL_BYTES) return null;
  const pixels = decode3bppTile(sheetBytes, tile * SHEET_CELL_BYTES);
  return HIGH_HALF_SHEETS.includes(sheet) ? highHalf(pixels) : pixels;
};

export { readSheetCell };
