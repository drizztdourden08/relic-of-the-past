/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import type { HandExit } from '@rotp/navigation';
import type { CrossOutcome } from './go-through.type';

const crossMissText = ({ reason, frames }: CrossOutcome, { target, state }: HandExit, after: DevGameState): string =>
  (reason === 'changed'
    ? `the game went to ${after.screenId ?? 'an unknown screen'}, not to the expected ${target.screenId ?? target.name ?? 'target'}`
    : `no screen change: ${reason} after ${frames} frames (exit state ${state})`);

export { crossMissText };
