/* @layer shared-game @kind logic */
import { hintDrawOfSeed } from './hint-draw-of-seed';
import { isHintedItem } from './is-hinted-item';
import { FILLER_LINE_COUNT, HINT_SIGN_MESSAGE_ID } from './telepathic-hints.constants';
import type { HintPlan, HintPlanSources } from './telepathic-hints.type';

const hintPlanOfSeed = (sources: HintPlanSources): HintPlan | undefined => {
  const { fillWorld, itemUniverse } = sources;
  const draw = hintDrawOfSeed(sources);
  if (draw === undefined) return undefined;
  const { rng, ...drawn } = draw;
  return {
    ...drawn,
    sign: HINT_SIGN_MESSAGE_ID,
    items: itemUniverse.filter(isHintedItem(fillWorld)),
    fillers: rng.shuffle(Array.from({ length: FILLER_LINE_COUNT }, (_, line) => line)),
  };
};

export { hintPlanOfSeed };
