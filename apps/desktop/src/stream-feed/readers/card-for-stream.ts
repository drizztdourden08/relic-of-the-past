/* @layer renderer-lib @kind logic */
import { runBuilds } from '@rotp/run-record';
import type { StreamCardContent } from '@rotp/stream-views';
import { buildsTextNow } from '@app/build-code';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { gameI18n } from '@app/shell/game-locale';
import { runCardWords } from '@app/views/RunCardDialog/RunCardDialog.constants';
import { cardOf } from '@app/views/RunCardDialog/behavior/card-of';
import { SEED_MASK } from '../stream-feed.constants';
import type { CardParts } from '../stream-feed.type';

const withoutSeed = (card: StreamCardContent, { seed, seedCode }: { seed: string; seedCode: string }): StreamCardContent => ({
  ...card,
  title: null,
  facts: card.facts.map((fact) => ([seed, seedCode].includes(fact.label) ? { ...fact, value: SEED_MASK } : fact)),
  code: card.codeLabel === seedCode ? SEED_MASK : card.code,
});

const cardForStream = (parts: CardParts): StreamCardContent | null => {
  const words = runCardWords(gameI18n.t);
  const builds = buildsTextNow(parts.run === null ? [] : runBuilds(parts.run), gameI18n.t);
  const card = cardOf({ ...parts, words, text: gameI18n.text, builds });
  if (card === null) return null;
  const still = { ...card, clock: null };
  return streamerModeOn() ? withoutSeed(still, words) : still;
};

export { cardForStream };
