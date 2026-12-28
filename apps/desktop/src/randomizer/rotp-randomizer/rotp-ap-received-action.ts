/* @layer renderer-app @kind logic */
import { RANDOMIZER_RECEIPT_MSG } from '@rotp/asset-extraction';
import { isCapacityUpgradeItemName } from '@rotp/game-data';
import { arrivalLineOf, isQuietReceiptItem, itemKeyOfName, resolveServerItemLocalId } from '@rotp/randomizer';
import type { ReceiptLine } from '@rotp/game-core';
import type { DeliveryAction } from '@rotp/randomizer';
import type { ArchipelagoGame } from '@drizztdourden08/brock-randomizer';
import { rotpApIsFromServer } from './rotp-ap-is-from-server';
import { shownPlayerOf } from './rotp-ap-shown-player';
import { isTakenAhead, noteTakenAhead } from './taken-ahead';
import { deliveryItemText } from '@app/game/delivery-api/delivery-item-text';
import { isGrantable } from '@app/game/delivery-api/is-grantable';
import { receiptVoiceState } from '@app/game/randomizer-client/receipt-voice';
import { appendSessionReceiptMessage, releaseSessionReceiptMessage } from '@app/game/session-dialogue';

const rotpApReceivedAction: ArchipelagoGame<unknown, DeliveryAction>['receivedAction'] = (item) => {
  const localId = resolveServerItemLocalId(item.itemName);
  if (localId === undefined || !isGrantable(localId)) return null;
  const message = deliveryItemText(itemKeyOfName(item.itemName));
  if (isTakenAhead(item.index)) return { message, action: { type: 'already_held' } };
  const lineNow = (): ReceiptLine =>
    arrivalLineOf(rotpApIsFromServer(item) ? null : shownPlayerOf(item.senderName), item.itemName, receiptVoiceState.current);
  let arrival: number | null = null;
  const messageOf = (): number => {
    arrival ??= appendSessionReceiptMessage(lineNow());
    return arrival ?? RANDOMIZER_RECEIPT_MSG.online;
  };
  const onTaken = (): void => {
    if (isCapacityUpgradeItemName(item.itemName)) noteTakenAhead(item.index);
  };
  const give: DeliveryAction = { type: 'give_item', itemId: localId, receiptExport: true, messageOf, onTaken };
  return {
    message,
    action: isQuietReceiptItem(localId) ? { type: 'quiet_receipt', itemId: localId, fallback: give } : give,
    onComplete: () => {
      if (arrival !== null) releaseSessionReceiptMessage(arrival);
      arrival = null;
    },
  };
};

export { rotpApReceivedAction };
