/* @layer renderer-components @kind logic */
import { deathLinkOnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ClientEvent, OnlineNotice, ReceivedItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { rotpApIsFromServer } from '@app/randomizer/rotp-randomizer/rotp-ap-is-from-server';
import { isTakenAhead } from '@app/randomizer/rotp-randomizer/taken-ahead';
import { receivedNotice } from './received-notice';

const noticeOfDelivery = (item: ReceivedItem, own: boolean): OnlineNotice | null => {
  const isOwnPickup = own && !rotpApIsFromServer(item);
  return isOwnPickup || isTakenAhead(item.index) ? null : receivedNotice(item);
};

const noticeOfEvent = (event: ClientEvent): OnlineNotice | null => {
  switch (event.type) {
    case 'notice':
      return event.notice.kind === 'itemReceived' ? null : event.notice;
    case 'item-received':
      return noticeOfDelivery(event.item, event.own);
    case 'death-link':
      return deathLinkOnlineNotice(event.notice);
    case 'connected':
    case 'disconnected':
    case 'location-checked':
      return null;
  }
};

export { noticeOfEvent };
