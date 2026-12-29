/* @layer renderer-lib @kind logic */
import type { ClientEvent, NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import { onlineEvents } from '@drizztdourden08/brock-randomizer/session';
import { noticeOfEvent } from '@app/views/CheckToasts/behavior/notice-of-event';
import { ITEM_NOTICE_KINDS, KEPT_ROWS } from '../stream-feed.constants';
import type { BookEdit, Stop } from '../stream-feed.type';
import { createBook } from './create-book';

const rowOf = (event: ClientEvent, serial: number): string => {
  if (event.type !== 'item-received') return `own-${serial}`;
  const { index, item, location, player } = event.item;
  return [index, item, location, player].join('-');
};

const attachItems = (edit: BookEdit<NoticeEntry>): Stop => {
  const state = { serial: 0 };
  return onlineEvents.add((event) => {
    const notice = noticeOfEvent(event);
    if (notice === null || !ITEM_NOTICE_KINDS.has(notice.kind)) return;
    state.serial += 1;
    const entry: NoticeEntry = { id: `stream-item-${rowOf(event, state.serial)}`, notice, group: '', at: Date.now(), count: 1 };
    edit((entries) => [...entries.filter(({ id }) => id !== entry.id), entry].slice(-KEPT_ROWS));
  });
};

const itemBook = createBook<NoticeEntry>(attachItems, null);

export { itemBook };
