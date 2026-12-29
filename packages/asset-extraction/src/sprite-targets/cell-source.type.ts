/* @layer shared-asset-extraction @kind types */
type SheetCellSource = { from: 'sheet'; sheet: number; tile: number };

type StreamedCellSource = { from: 'streamed'; sheet: number; tile: number; high?: true; playerHasIt?: true };

type ReceiptCellSource = { from: 'receipt'; receiptId: number; tile: number };

type CommonCellSource = { from: 'common'; tile: number };

type CellSource = SheetCellSource | StreamedCellSource | ReceiptCellSource | CommonCellSource;

type SheetReader = (sheet: number) => Uint8Array;

export type { CellSource, CommonCellSource, ReceiptCellSource, SheetCellSource, SheetReader, StreamedCellSource };
