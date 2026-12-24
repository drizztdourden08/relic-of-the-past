/* @layer bridge-wasm @kind logic */
import { enqueue } from '../delivery-queue';
import type { DeliveryAction } from '../delivery-queue';
import { isCoreReady } from '@rotp/game-core';
import { armReceiptGates } from '../receipt-grants';
import { isQuietReceiptItem } from '@rotp/randomizer';
import { deliveryLabel } from './delivery-label';
import { isGrantable } from './is-grantable';
import type { DeliverItemParams } from './deliver-item.type';

const deliverItem = (params: DeliverItemParams): string | null => {
  const { itemId, message, source = 'randomizer', messageId, onComplete, onGranted, sink = enqueue } = params;
  if (!isGrantable(itemId) || !isCoreReady()) return null;
  armReceiptGates();
  const action: DeliveryAction = typeof messageId === 'function'
    ? { type: 'give_item', itemId, receiptExport: true, messageOf: messageId }
    : { type: 'give_item', itemId, receiptExport: true, messageId };
  const label = message ?? deliveryLabel(itemId);
  if (source === 'randomizer' && isQuietReceiptItem(itemId)) {
    return sink({ message: label, source, action: { type: 'quiet_receipt', itemId, fallback: action }, onComplete, onGranted });
  }
  return sink({ message: label, source, action, onComplete, onGranted });
};

export { deliverItem };
