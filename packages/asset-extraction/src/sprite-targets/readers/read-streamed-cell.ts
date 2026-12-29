/* @layer shared-asset-extraction @kind logic */
import { decode3bppTile } from '../../graphics/bitplane-decoder';
import type { SheetReader, StreamedCellSource } from '../cell-source.type';
import { SHEET_CELL_BYTES } from '../sprite-cell.constants';
import { highHalf } from './high-half';

const readStreamedCell = (sheetOf: SheetReader, { sheet, tile, high }: StreamedCellSource): Uint8Array | null => {
  const bytes = sheetOf(sheet);
  if (bytes.length < (tile + 1) * SHEET_CELL_BYTES) return null;
  const pixels = decode3bppTile(bytes, tile * SHEET_CELL_BYTES);
  return high ? highHalf(pixels) : pixels;
};

export { readStreamedCell };
