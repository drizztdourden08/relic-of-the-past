/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { noticeBook } from '../books/notice-book';
import { maskedNotice } from './masked-notice';

const readStreamNotices = (): StreamSlices['notices'] => ({ shown: noticeBook.current().map(maskedNotice) });

export { readStreamNotices };
