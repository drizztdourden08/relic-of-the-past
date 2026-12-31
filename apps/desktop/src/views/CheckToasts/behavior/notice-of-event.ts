/* @layer renderer-components @kind logic */
import { deathLinkOnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { ClientEvent, OnlineNotice, ReceivedItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { rotpApIsFromServer } from '@app/randomizer/rotp-randomizer/rotp-ap-is-from-server';
import { isTakenAhead } from '@app/randomizer/rotp-randomizer/taken-ahead';
import { replaySlot } from '@app/game/room-seed/replay-slot';
import { hidesItems, tellsNow } from '@app/game/told';
import { OWN_FIND_KINDS } from './notice-of-event.constants';
import { receivedNotice } from './received-notice';

const noticeOfDelivery = (item: ReceivedItem, own: boolean): OnlineNotice | null => {
  const isOwnPickup = own && !rotpApIsFromServer(item);
  return isOwnPickup || isTakenAhead(item.index) ? null : receivedNotice(item);
};

const isKeptBack = ({ kind }: OnlineNotice): boolean => OWN_FIND_KINDS.has(kind) && hidesItems(tellsNow());

const noticeOfEvent = (event: ClientEvent): OnlineNotice | null => {
  if (replaySlot.isSpeaking) return null;
  switch (event.type) {
    case 'notice':
      return event.notice.kind === 'itemReceived' || isKeptBack(event.notice) ? null : event.notice;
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
