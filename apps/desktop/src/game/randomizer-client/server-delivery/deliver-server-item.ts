/* @layer bridge-wasm @kind logic */
import { RANDOMIZER_RECEIPT_MSG } from '@rotp/asset-extraction';
import { arrivalLineOf, itemKeyOfName, resolveServerItemLocalId, waitingDeliveries } from '@rotp/randomizer';
import { deliverItem } from '../../delivery-api';
import { appendSessionReceiptMessage, releaseSessionReceiptMessage } from '../../session-dialogue';
import { deliveryItemText } from '../../delivery-api/delivery-item-text';
import { receiptVoiceState, shownSenderOf } from '../receipt-voice';
import type { DeliverResult } from '@drizztdourden08/brock-randomizer/archipelago';

const deliverServerItem = (itemName: string, senderName: string | null, onGranted: () => void): DeliverResult => {
  const localId = resolveServerItemLocalId(itemName);
  if (localId === undefined) return 'unknown';
  const line = arrivalLineOf(shownSenderOf(senderName), itemName, receiptVoiceState.current);
  let arrival: number | null = null;
  const messageOf = (): number => {
    arrival ??= appendSessionReceiptMessage(line);
    return arrival ?? RANDOMIZER_RECEIPT_MSG.online;
  };
  const freeLine = (): void => {
    if (arrival !== null) releaseSessionReceiptMessage(arrival);
    arrival = null;
  };
  let entryId: string | null = null;
  entryId = deliverItem({
    itemId: localId, message: deliveryItemText(itemKeyOfName(itemName)), source: 'randomizer',
    messageId: messageOf, onComplete: freeLine,
    onGranted: () => {
      if (entryId !== null) waitingDeliveries.delete(entryId);
      onGranted();
    },
  });
  if (entryId === null) {
    freeLine();
    return 'not-ready';
  }
  waitingDeliveries.set(entryId, freeLine);
  return 'delivered';
};

export { deliverServerItem };
