/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { awkwardHints } from './awkward-hints';
import { hintsModeOfValues } from './hints-mode-of-values';
import { hintsStreamOf } from './hints-stream-of';
import { isHintedItem } from './is-hinted-item';
import {
  FILLER_LINE_COUNT, HINT_MESSAGE_IDS, HINT_SIGN_MESSAGE_ID, ITEM_HINT_COUNT,
} from './telepathic-hints.constants';
import type { HintPlan, HintPlanSources } from './telepathic-hints.type';

const hintPlanOfSeed = ({ seed, snapshot, fillWorld, itemUniverse }: HintPlanSources): HintPlan | undefined => {
  const mode = hintsModeOfValues(snapshot.values);
  if (mode === 'off') return undefined;
  const rng = createRng(hintsStreamOf(seed));
  const spots = rng.shuffle([...HINT_MESSAGE_IDS]);
  const awkward = awkwardHints(rng);
  const fillers = rng.shuffle(Array.from({ length: FILLER_LINE_COUNT }, (_, line) => line));
  return {
    mode,
    spots,
    sign: HINT_SIGN_MESSAGE_ID,
    awkward,
    itemCount: Math.min(ITEM_HINT_COUNT[mode], spots.length - awkward.length),
    items: itemUniverse.filter(isHintedItem(fillWorld)),
    fillers,
  };
};

export { hintPlanOfSeed };
