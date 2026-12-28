/* @layer renderer-lib @kind logic */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import type { StreamNotice } from '@rotp/stream-views';
import { gameI18n } from '@app/shell/game-locale';
import { localizeNotice } from '@app/views/CheckToasts/behavior/localize-notice';
import { maskNotice } from '@app/views/CheckToasts/behavior/mask-notice';
import { onlineNoticeValues } from '@app/views/CheckToasts/behavior/online-notice-values';

const maskedNotice = ({ id, notice }: NoticeEntry): StreamNotice => {
  const masked = maskNotice(localizeNotice(notice, gameI18n.text), gameI18n.t);
  return {
    id, kind: masked.kind, text: masked.text, parts: masked.parts.map((part) => ({ ...part })), values: onlineNoticeValues(masked),
  };
};

export { maskedNotice };
