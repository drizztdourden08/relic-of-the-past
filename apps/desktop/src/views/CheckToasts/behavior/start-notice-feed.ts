/* @layer renderer-components @kind logic */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { isToastQuiet } from '@app/game/play-quiet';
import { onFileEntered } from '@app/game/randomizer-client/file-in-play';
import { partnerFinds } from '@app/game/together';
import { MAX_PARTNER_ITEMS } from '../CheckToasts.constants';
import { noticeOfEvent } from './notice-of-event';
import { partnerNotice } from './partner-notice';
import { withHomeTrouble } from './with-home-trouble';

const startNoticeFeed = (tell: (notice: OnlineNotice) => void): (() => void) => {
  const connection: { unseen: OnlineNotice | null; last: string } = { unseen: null, last: '' };
  const admitConnection = (notice: OnlineNotice): void => {
    if (isToastQuiet(0)) {
      connection.unseen = notice;
      return;
    }
    if (notice.text === connection.last) return;
    connection.last = notice.text;
    tell(notice);
  };
  const offEntered = onFileEntered(() => {
    const { unseen } = connection;
    connection.unseen = null;
    if (unseen !== null) admitConnection(unseen);
  });
  const offEvents = onlineEvents.add((event) => {
    const notice = noticeOfEvent(event);
    if (notice === null) return;
    if (notice.kind === 'connection') admitConnection(withHomeTrouble(notice));
    else if (!isToastQuiet(0)) tell(notice);
  });
  const offFinds = partnerFinds.add(({ by, items }) => {
    if (items.length > MAX_PARTNER_ITEMS || isToastQuiet(0)) return;
    for (const item of items) {
      const notice = partnerNotice(by, item);
      if (notice !== null) tell(notice);
    }
  });
  return () => {
    offEntered();
    offFinds();
    offEvents();
  };
};

export { startNoticeFeed };
