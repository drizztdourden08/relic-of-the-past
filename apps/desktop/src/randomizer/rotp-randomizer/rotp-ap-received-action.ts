/* @layer renderer-app @kind logic */
import { RANDOMIZER_RECEIPT_MSG } from '@rotp/asset-extraction';
import { arrivalLineOf, isQuietReceiptItem, itemKeyOfName, resolveServerItemLocalId } from '@rotp/randomizer';
import type { DeliveryAction } from '@rotp/randomizer';
import type { ArchipelagoGame } from '@drizztdourden08/brock-randomizer';
import { rotpApIsFromServer } from './rotp-ap-is-from-server';
import { deliveryItemText } from '@app/game/delivery-api/delivery-item-text';
import { isGrantable } from '@app/game/delivery-api/is-grantable';
import { receiptVoiceState, shownSenderOf } from '@app/game/randomizer-client/receipt-voice';
import { appendSessionReceiptMessage, releaseSessionReceiptMessage } from '@app/game/session-dialogue';

const rotpApReceivedAction: ArchipelagoGame<unknown, DeliveryAction>['receivedAction'] = (item) => {
  const localId = resolveServerItemLocalId(item.itemName);
  if (localId === undefined || !isGrantable(localId)) return null;
  const sender = rotpApIsFromServer(item) ? null : item.senderName;
  const line = arrivalLineOf(shownSenderOf(sender), item.itemName, receiptVoiceState.current);
  let arrival: number | null = null;
  const messageOf = (): number => {
    arrival ??= appendSessionReceiptMessage(line);
    return arrival ?? RANDOMIZER_RECEIPT_MSG.online;
  };
  const give: DeliveryAction = { type: 'give_item', itemId: localId, receiptExport: true, messageOf };
  return {
    message: deliveryItemText(itemKeyOfName(item.itemName)),
    action: isQuietReceiptItem(localId) ? { type: 'quiet_receipt', itemId: localId, fallback: give } : give,
    onComplete: () => {
      if (arrival !== null) releaseSessionReceiptMessage(arrival);
      arrival = null;
    },
  };
};

export { rotpApReceivedAction };
