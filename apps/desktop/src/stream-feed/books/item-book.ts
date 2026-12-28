/* @layer renderer-lib @kind logic */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { ITEM_NOTICE_KINDS, KEPT_ROWS } from '../stream-feed.constants';
import type { BookEdit, Stop } from '../stream-feed.type';
import { createBook } from './create-book';

const attachItems = (edit: BookEdit<NoticeEntry>): Stop => {
  const state = { serial: 0 };
  return onlineEvents.add((event) => {
    if (event.type !== 'notice' || !ITEM_NOTICE_KINDS.has(event.notice.kind)) return;
    state.serial += 1;
    const entry: NoticeEntry = { id: `stream-item-${state.serial}`, notice: event.notice, group: '', at: Date.now(), count: 1 };
    edit((entries) => [...entries, entry].slice(-KEPT_ROWS));
  });
};

const itemBook = createBook<NoticeEntry>(attachItems, null);

export { itemBook };
