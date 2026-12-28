/* @layer shared-game @kind types */
import type { ReceiptCount } from './receipt-counts';
import type { ReceiptVoice } from './receipt-voice';

type ReceiptGrantKind = 'physical' | 'delivered';

interface ReceiptMessageParams {
  kind: ReceiptGrantKind;
  itemName: string;
  locationName: string;
  fromGiver?: boolean;
  count?: ReceiptCount;
  voice?: ReceiptVoice;
}

export type { ReceiptMessageParams };
