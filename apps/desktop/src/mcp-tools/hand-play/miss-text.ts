/* @layer renderer-app @kind logic */
import { PLACE_HINT } from './hand-play.constants';
import type { MoveOutcome } from './hand-play.type';

const missText = ({ walk, end, placeRefusal }: MoveOutcome): string =>
  `Link stopped (${walk.reason}) at ${end.x},${end.y}, ${walk.distance} px from the spot; ${placeRefusal ?? PLACE_HINT}`;

export { missText };
