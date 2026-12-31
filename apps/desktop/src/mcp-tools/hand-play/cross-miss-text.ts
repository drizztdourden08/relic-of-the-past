/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import type { CrossOutcome } from './go-through.type';
import { targetName } from './target-name';
import { WALK_ON_HINT } from './time-budget.constants';

const crossMissText = ({ reason, frames }: CrossOutcome, exit: HandExit, after: DevGameState): string => {
  if (reason === 'changed') {
    return `the game went to ${after.screenId ?? 'an unknown screen'}, not to the ${targetName(exit)}`;
  }
  const goOn = reason === 'time-limit' ? `; ${WALK_ON_HINT}` : '';
  return `no screen change: ${reason} after ${frames} frames (exit state ${exit.state})${goOn}`;
};

export { crossMissText };
