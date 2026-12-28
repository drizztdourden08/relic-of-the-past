/* @layer renderer-components @kind logic */
import { noticeOf } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticePart, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ReceivedEvent } from './received-notice.type';

const receivedNotice = ({ item: { itemName, senderName, location } }: ReceivedEvent): OnlineNotice => {
  const received: NoticePart[] = [{ text: 'Received ' }, { text: itemName, tone: 'item' }];
  if (location < 0) return noticeOf('itemReceived', [...received, { text: ' from the server' }]);
  return noticeOf('itemReceived', [...received, { text: ' from ' }, { text: senderName, tone: 'player' }], senderName);
};

export { receivedNotice };
