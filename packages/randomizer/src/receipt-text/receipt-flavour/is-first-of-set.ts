/* @layer shared-game @kind logic */
import type { ReceiptCount } from '../receipt-counts';

const isFirstOfSet = (count: ReceiptCount | undefined): boolean =>
  count !== undefined && count.total > 1 && count.ordinal === 1;

export { isFirstOfSet };
