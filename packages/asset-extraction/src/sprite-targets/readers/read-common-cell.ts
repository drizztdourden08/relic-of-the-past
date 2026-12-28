/* @layer shared-asset-extraction @kind logic */
import { decode3bppTile } from '../../graphics/bitplane-decoder';
import { COMMON_SHEETS, SHEET_CELL_BYTES, SHEET_TILES } from '../sprite-cell.constants';
import { highHalf } from './high-half';

const readCommonCell = (sheetOf: (sheet: number) => Uint8Array, tile: number): Uint8Array | null => {
  const common = COMMON_SHEETS[Math.floor(tile / SHEET_TILES)];
  if (!common) return null;
  const bytes = sheetOf(common.sheet);
  const offset = (tile % SHEET_TILES) * SHEET_CELL_BYTES;
  if (bytes.length < offset + SHEET_CELL_BYTES) return null;
  const pixels = decode3bppTile(bytes, offset);
  return common.high ? highHalf(pixels) : pixels;
};

export { readCommonCell };
