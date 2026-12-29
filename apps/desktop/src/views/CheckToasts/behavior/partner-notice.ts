/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { noticeOf } from '@drizztdourden08/brock-randomizer/archipelago';
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { getItemByGameId } from '@rotp/game-data';

const partnerNotice = (player: string, receiveItemId: number): OnlineNotice | null => {
  const item = getItemByGameId({ receiveItemId })?.name;
  if (item === undefined) return null;
  const message = msg('randomizer-rotp:notice.partner-found', { item, player });
  return noticeOf('itemReceived', [{ text: item, tone: 'item' }], player, [{ message, tones: { item: 'item', player: 'player' } }]);
};

export { partnerNotice };
