/* @layer renderer-lib @kind logic */
import { runBuilds } from '@rotp/run-record';
import type { StreamCardContent } from '@rotp/stream-views';
import { buildsTextNow } from '@app/build-code';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { gameI18n } from '@app/shell/game-locale';
import { runCardWords } from '@app/views/RunCardDialog/RunCardDialog.constants';
import { cardOf } from '@app/views/RunCardDialog/behavior/card-of';
import { withoutSeed } from '@app/views/RunCardDialog/behavior/without-seed';
import type { CardParts } from '../stream-feed.type';

const cardForStream = (parts: CardParts): StreamCardContent | null => {
  const words = runCardWords(gameI18n.t);
  const builds = buildsTextNow(parts.run === null ? [] : runBuilds(parts.run), gameI18n.t);
  const card = cardOf({ ...parts, words, text: gameI18n.text, builds });
  if (card === null) return null;
  const still = { ...card, clock: null };
  return streamerModeOn() ? withoutSeed(still, words) : still;
};

export { cardForStream };
