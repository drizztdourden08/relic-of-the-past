/* @layer shared-asset-extraction @kind logic */
import { decode3bppTile } from '../../graphics/bitplane-decoder';
import { HIGH_HALF_OFFSET, HIGH_HALF_SHEETS, SHEET_CELL_BYTES, SHEET_TILES } from '../sprite-cell.constants';

const readSheetCell = (sheetBytes: Uint8Array, sheet: number, tile: number): Uint8Array | null => {
  if (tile < 0 || tile >= SHEET_TILES || sheetBytes.length < (tile + 1) * SHEET_CELL_BYTES) return null;
  const pixels = decode3bppTile(sheetBytes, tile * SHEET_CELL_BYTES);
  return HIGH_HALF_SHEETS.includes(sheet) ? pixels.map((pixel) => (pixel === 0 ? 0 : pixel + HIGH_HALF_OFFSET)) : pixels;
};

export { readSheetCell };
