/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { awkwardHints } from './awkward-hints';
import { hintsModeOfValues } from './hints-mode-of-values';
import { hintsStreamOf } from './hints-stream-of';
import { itemHints } from './item-hints';
import {
  FILLER_LINE_COUNT, HINT_MESSAGE_IDS, HINT_SIGN_MESSAGE_ID, ITEM_HINT_COUNT,
} from './telepathic-hints.constants';
import type { HintContent, HintSources, TelepathicHint } from './telepathic-hints.type';

const telepathicHintsOfSeed = (sources: HintSources): readonly TelepathicHint[] | undefined => {
  const { seed, snapshot } = sources;
  const mode = hintsModeOfValues(snapshot.values);
  if (mode === 'off') return undefined;
  const rng = createRng(hintsStreamOf(seed));
  const spots = rng.shuffle([...HINT_MESSAGE_IDS]);
  const awkward = awkwardHints(rng);
  const items = itemHints(rng, Math.min(ITEM_HINT_COUNT[mode], spots.length - awkward.length), sources);
  const fillers = rng.shuffle(Array.from({ length: FILLER_LINE_COUNT }, (_, line) => line))
    .map((line): HintContent => ({ kind: 'filler', line }));
  const contents = [...awkward, ...items, ...fillers].slice(0, spots.length);
  const told = contents.map((content, at): TelepathicHint => ({ ...content, messageId: spots[at] ?? HINT_SIGN_MESSAGE_ID }));
  return [...told, { kind: 'sign', mode, messageId: HINT_SIGN_MESSAGE_ID }];
};

export { telepathicHintsOfSeed };
