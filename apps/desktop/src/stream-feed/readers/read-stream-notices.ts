/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { itemBook } from '../books/item-book';
import { noticeBook } from '../books/notice-book';
import { shownNotice } from './shown-notice';

const readStreamNotices = (): StreamSlices['notices'] => ({
  shown: noticeBook.current().map(shownNotice),
  items: itemBook.current().map(shownNotice),
});

export { readStreamNotices };
