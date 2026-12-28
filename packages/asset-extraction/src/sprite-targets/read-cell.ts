/* @layer shared-asset-extraction @kind logic */
import type { CellSource } from './cell-source.type';
import { readSheetCell } from './readers/read-sheet-cell';

const readCell = (source: CellSource, sheetOf: (sheet: number) => Uint8Array): Uint8Array | null =>
  source.from === 'sheet' ? readSheetCell(sheetOf(source.sheet), source.sheet, source.tile) : null;

export { readCell };
