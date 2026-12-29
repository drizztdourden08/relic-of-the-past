/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { noticeOf } from '@drizztdourden08/brock-randomizer/archipelago';
import type { OnlineNotice, ReceivedItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { rotpApIsFromServer } from '@app/randomizer/rotp-randomizer/rotp-ap-is-from-server';

const receivedNotice = (received: ReceivedItem): OnlineNotice => {
  const { itemName: item, senderName: player } = received;
  const parts = [{ text: item, tone: 'item' as const }];
  if (rotpApIsFromServer(received)) {
    const message = msg('randomizer-rotp:notice.item-received-server', { item });
    return noticeOf('itemReceived', parts, undefined, [{ message, tones: { item: 'item' } }]);
  }
  const message = msg('randomizer:notice.item-received', { item, player });
  return noticeOf('itemReceived', parts, player, [{ message, tones: { item: 'item', player: 'player' } }]);
};

export { receivedNotice };
