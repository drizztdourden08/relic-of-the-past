/* @layer shared-asset-extraction @kind types */
type SheetCellSource = { from: 'sheet'; sheet: number; tile: number };

type StreamedCellSource = { from: 'streamed'; strip: number; tile: number };

type ReceiptCellSource = { from: 'receipt'; receiptId: number; tile: number };

type CommonCellSource = { from: 'common'; tile: number };

type CellSource = SheetCellSource | StreamedCellSource | ReceiptCellSource | CommonCellSource;

export type { CellSource, CommonCellSource, ReceiptCellSource, SheetCellSource, StreamedCellSource };
