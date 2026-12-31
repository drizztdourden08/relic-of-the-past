/* @layer bridge-wasm @kind logic */
import { executeAction, isQuietReceiptItem, itemKeyName, resolveLocalItemId } from '@rotp/randomizer';
import type { DeliveryAction, ItemKey } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { isGrantable } from '../delivery-api/is-grantable';
import { armReceiptGates } from '../receipt-grants';
import type { HandedOver } from './missing-items.type';

const shownActionOf = (itemId: number): DeliveryAction => {
  const give: DeliveryAction = { type: 'give_item', itemId, receiptExport: true };
  return isQuietReceiptItem(itemId) ? { type: 'quiet_receipt', itemId, fallback: give } : give;
};

const handOver = (item: ItemKey): HandedOver => {
  const itemId = resolveLocalItemId(itemKeyName(item));
  if (itemId === undefined || !isGrantable(itemId)) return 'refused';
  armReceiptGates();
  const outcome = executeAction({ type: 'start_item', itemId, fallback: shownActionOf(itemId) });
  if (outcome === 'refused') return 'refused';
  log.randomizer(`[Randomizer] Handed back: ${itemKeyName(item)}, its check is open in this save and Link does not hold it`);
  return outcome === 'settled' ? 'silent' : 'shown';
};

export { handOver };
