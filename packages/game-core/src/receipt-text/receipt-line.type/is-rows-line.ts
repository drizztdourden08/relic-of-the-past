/* @layer shared-game @kind logic */
import type { ReceiptLine, RowsReceiptLine } from './receipt-line.type';

const isRowsLine = (line: ReceiptLine): line is RowsReceiptLine => typeof line === 'object' && 'rows' in line;

export { isRowsLine };
