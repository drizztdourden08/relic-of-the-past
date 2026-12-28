/* @layer renderer-lib @kind logic */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import type { StreamNotice, StreamSlices } from '@rotp/stream-views';
import { gameI18n } from '@app/shell/game-locale';
import { localizeNotice } from '@app/views/CheckToasts/behavior/localize-notice';
import { maskNotice } from '@app/views/CheckToasts/behavior/mask-notice';
import { noticeBook } from '../books/notice-book';

const maskedNotice = ({ id, notice }: NoticeEntry): StreamNotice => {
  const { kind, text, parts } = maskNotice(localizeNotice(notice, gameI18n.text), gameI18n.t);
  return { id, kind, text, parts: parts.map((part) => ({ ...part })) };
};

const readStreamNotices = (): StreamSlices['notices'] => ({ shown: noticeBook.current().map(maskedNotice) });

export { readStreamNotices };
