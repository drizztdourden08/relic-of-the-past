/* @layer renderer-app @kind logic */
import type { HandExit } from '@rotp/navigation';
import { blockerText } from './blocker-text';
import { NO_STAND_TILE } from './hand-play.constants';

const noStandText = ({ inTheWay, opens, state }: HandExit): string => {
  const shut = opens ? `this door is shut (${state}) and opens by ${opens}` : null;
  const way = inTheWay.length > 0 ? `in the way: ${inTheWay.map(blockerText).join(', then ')}` : null;
  return [shut, way].filter((part) => part !== null).join('; ') || NO_STAND_TILE;
};

export { noStandText };
