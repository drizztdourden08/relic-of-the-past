/* @layer renderer-lib @kind logic */
import { queueNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import type { NoticeEntry, OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { isNoticeKindShown } from '@rotp/randomizer';
import { liveSettingsNow } from '@app/game/live-settings';
import { watchOnlineNotices } from '@app/views/CheckToasts/behavior/watch-online-notices';
import { createBook } from './create-book';
import { HIDDEN_NOTICE_KINDS } from '../stream-feed.constants';
import type { BookEdit, Stop } from '../stream-feed.type';

const isShown = (kind: OnlineNotice['kind']): boolean =>
  !HIDDEN_NOTICE_KINDS.has(kind) && isNoticeKindShown(liveSettingsNow(), kind);

const attachNotices = (edit: BookEdit<NoticeEntry>): Stop => {
  const state = { serial: 0 };
  const nextId = (): string => `stream-notice-${state.serial++}`;
  return watchOnlineNotices((notice) => edit((entries) => queueNotice({ entries, notice, shown: isShown, now: Date.now(), nextId })));
};

const noticeBook = createBook<NoticeEntry>(attachNotices);

export { noticeBook };
