/* @layer renderer-app @kind logic */
import { BIG_ROCK, NO_PLACE_HINT, PLACE_HINT, PLACE_STOPS, THROW_FIRST } from './hand-play.constants';
import type { MoveOutcome, WalkStop } from './hand-play.type';
import { SCENE_HINT } from './scene-text.constants';
import { WALK_ON_HINT } from './time-budget.constants';

const hintFor = (reason: WalkStop): string => {
  if (reason === 'time-limit') return WALK_ON_HINT;
  return PLACE_STOPS.includes(reason) ? PLACE_HINT : NO_PLACE_HINT;
};

const missText = ({ walk, end, placeRefusal }: MoveOutcome): string => {
  if (walk.by === BIG_ROCK) return THROW_FIRST;
  if (walk.reason === 'held') return `Link is held by ${walk.by ?? 'a scene'} at ${end.x},${end.y}; ${SCENE_HINT}`;
  const misfit = walk.misfit ? `, his body does not fit there: ${walk.misfit}` : '';
  const by = walk.by ? `, blocked by ${walk.by}` : '';
  const hurt = walk.heartsLost > 0 ? `, ${walk.heartsLost} hearts lost on the way` : '';
  return `Link stopped (${walk.reason}) at ${end.x},${end.y}, ${walk.distance} px from the spot${misfit}${by}${hurt}; `
    + `${placeRefusal ?? hintFor(walk.reason)}`;
};

export { missText };
