/* @layer renderer-app @kind logic */
import { NO_PLACE_HINT, PLACE_HINT, PLACE_STOPS } from './hand-play.constants';
import type { MoveOutcome } from './hand-play.type';

const missText = ({ walk, end, placeRefusal }: MoveOutcome): string => {
  const misfit = walk.misfit ? `, his body does not fit there: ${walk.misfit}` : '';
  const hurt = walk.heartsLost > 0 ? `, ${walk.heartsLost} hearts lost on the way` : '';
  const hint = PLACE_STOPS.includes(walk.reason) ? PLACE_HINT : NO_PLACE_HINT;
  return `Link stopped (${walk.reason}) at ${end.x},${end.y}, ${walk.distance} px from the spot${misfit}${hurt}; `
    + `${placeRefusal ?? hint}`;
};

export { missText };
