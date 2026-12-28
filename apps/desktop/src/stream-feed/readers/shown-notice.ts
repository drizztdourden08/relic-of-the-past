/* @layer renderer-lib @kind logic */
import type { NoticeEntry } from '@drizztdourden08/brock-randomizer/archipelago';
import type { StreamNotice } from '@rotp/stream-views';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { gameI18n } from '@app/shell/game-locale';
import { localizeNotice } from '@app/views/CheckToasts/behavior/localize-notice';
import { onlineNoticeValues } from '@app/views/CheckToasts/behavior/online-notice-values';

const shownNotice = ({ id, notice }: NoticeEntry): StreamNotice => {
  const shown = localizeNotice(notice, { text: gameI18n.text, streaming: streamerModeOn() });
  return {
    id, kind: shown.kind, text: shown.text, parts: shown.parts.map((part) => ({ ...part })), values: onlineNoticeValues(shown),
  };
};

export { shownNotice };
