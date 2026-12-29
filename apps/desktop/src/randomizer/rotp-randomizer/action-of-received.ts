/* @layer renderer-app @kind logic */
import { isQuietReceiptItem } from '@rotp/randomizer';
import type { DeliveryAction } from '@rotp/randomizer';
import type { ReceivedItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { START_INVENTORY_LOCATION } from './action-of-received.constants';

const actionOfReceived = ({ location }: ReceivedItem, itemId: number, give: DeliveryAction): DeliveryAction => {
  const shown: DeliveryAction = isQuietReceiptItem(itemId) ? { type: 'quiet_receipt', itemId, fallback: give } : give;
  return location === START_INVENTORY_LOCATION ? { type: 'start_item', itemId, fallback: shown } : shown;
};

export { actionOfReceived };
