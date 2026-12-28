/* @layer shared-game @kind logic */
import { hintDrawOfSeed } from './hint-draw-of-seed';
import { itemHints } from './item-hints';
import { FILLER_LINE_COUNT, HINT_SIGN_MESSAGE_ID } from './telepathic-hints.constants';
import type { HintContent, HintSources, TelepathicHint } from './telepathic-hints.type';

const telepathicHintsOfSeed = (sources: HintSources): readonly TelepathicHint[] | undefined => {
  const draw = hintDrawOfSeed(sources);
  if (draw === undefined) return undefined;
  const { mode, rng, spots, awkward, itemCount } = draw;
  const items = itemHints(rng, itemCount, sources);
  const fillers = rng.shuffle(Array.from({ length: FILLER_LINE_COUNT }, (_, line) => line))
    .map((line): HintContent => ({ kind: 'filler', line }));
  const contents = [...awkward, ...items, ...fillers].slice(0, spots.length);
  const told = contents.map((content, at): TelepathicHint => ({ ...content, messageId: spots[at] ?? HINT_SIGN_MESSAGE_ID }));
  return [...told, { kind: 'sign', mode, messageId: HINT_SIGN_MESSAGE_ID }];
};

export { telepathicHintsOfSeed };
