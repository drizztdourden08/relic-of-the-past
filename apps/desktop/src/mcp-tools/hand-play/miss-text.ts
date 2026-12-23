/* @layer renderer-app @kind logic */
import { PLACE_HINT } from './hand-play.constants';
import type { MoveOutcome } from './hand-play.type';

const missText = ({ walk, placeRefusal }: MoveOutcome): string =>
  `Link stopped (${walk.reason}) at ${walk.end.x},${walk.end.y} before the spot; ${placeRefusal ?? PLACE_HINT}`;

export { missText };
