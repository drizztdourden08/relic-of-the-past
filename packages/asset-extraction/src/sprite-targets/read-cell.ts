/* @layer shared-asset-extraction @kind logic */
import type { CellSource } from './cell-source.type';
import { readCommonCell } from './readers/read-common-cell';
import { readReceiptCell } from './readers/read-receipt-cell';
import { readSheetCell } from './readers/read-sheet-cell';

const readCell = (source: CellSource, sheetOf: (sheet: number) => Uint8Array): Uint8Array | null => {
  if (source.from === 'sheet') return readSheetCell(sheetOf(source.sheet), source.sheet, source.tile);
  if (source.from === 'receipt') return readReceiptCell(sheetOf, source.receiptId, source.tile);
  return source.from === 'common' ? readCommonCell(sheetOf, source.tile) : null;
};

export { readCell };
