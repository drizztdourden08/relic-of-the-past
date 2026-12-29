/* @layer renderer-components @kind logic */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { isToastQuiet } from '@app/game/play-quiet';
import { onFileEntered } from '@app/game/randomizer-client/file-in-play';
import { noticeOfEvent } from './notice-of-event';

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
    if (notice.kind === 'connection') admitConnection(notice);
    else if (!isToastQuiet(0)) tell(notice);
  });
  return () => {
    offEntered();
    offEvents();
  };
};

export { startNoticeFeed };
