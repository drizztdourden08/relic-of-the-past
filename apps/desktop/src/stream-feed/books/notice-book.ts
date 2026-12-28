/* @layer renderer-lib @kind logic */
import { deathLinkOnlineNotice, queueNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticeEntry, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { isNoticeKindShown } from '@rotp/randomizer';
import { liveSettingsNow } from '@app/game/live-settings';
import { isToastQuiet } from '@app/game/play-quiet';
import { createBook } from './create-book';
import { HIDDEN_NOTICE_KINDS } from '../stream-feed.constants';
import type { BookEdit, Stop } from '../stream-feed.type';

const isShown = (kind: OnlineNotice['kind']): boolean =>
  !HIDDEN_NOTICE_KINDS.has(kind) && isNoticeKindShown(liveSettingsNow(), kind);

const attachNotices = (edit: BookEdit<NoticeEntry>): Stop => {
  const state = { serial: 0 };
  const nextId = (): string => `stream-notice-${state.serial++}`;
  const admit = (notice: OnlineNotice): void => {
    if (isToastQuiet(0)) return;
    edit((entries) => queueNotice({ entries, notice, shown: isShown, now: Date.now(), nextId }));
  };
  return onlineEvents.add((event) => {
    if (event.type === 'notice') admit(event.notice);
    if (event.type === 'death-link') admit(deathLinkOnlineNotice(event.notice));
  });
};

const noticeBook = createBook<NoticeEntry>(attachNotices);

export { noticeBook };
