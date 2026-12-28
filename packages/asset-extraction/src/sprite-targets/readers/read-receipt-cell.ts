/* @layer shared-asset-extraction @kind logic */
import { decode3bppTile } from '../../graphics/bitplane-decoder';
import { kDecodeTab, kReceiveItemGfx } from '../../item-sprites/receipt-tables';
import { SHEET_CELL_BYTES, SHEET_TILES } from '../sprite-cell.constants';
import { highHalf } from './high-half';
import { RECEIPT_BASE_SHEET, RECEIPT_QUARTER_BYTES } from './receipt-cell.constants';
import { receiptSheetOf } from './receipt-sheet-of';

const readReceiptCell = (sheetOf: (sheet: number) => Uint8Array, receiptId: number, quarter: number): Uint8Array | null => {
  const picture = kReceiveItemGfx[receiptId];
  const start = picture === undefined ? undefined : kDecodeTab[picture];
  const step = RECEIPT_QUARTER_BYTES[quarter];
  if (picture === undefined || start === undefined || step === undefined) return null;
  const sheetBytes = SHEET_TILES * SHEET_CELL_BYTES;
  const at = start + step;
  const bytes = at < sheetBytes ? sheetOf(RECEIPT_BASE_SHEET) : sheetOf(receiptSheetOf(picture));
  const offset = at % sheetBytes;
  return bytes.length < offset + SHEET_CELL_BYTES ? null : highHalf(decode3bppTile(bytes, offset));
};

export { readReceiptCell };
