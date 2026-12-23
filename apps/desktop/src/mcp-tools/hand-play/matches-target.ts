/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import { overworldScreenOf } from '@rotp/navigation';
import type { HandExitTarget } from '@rotp/navigation';

const matchesTarget = (target: HandExitTarget, state: DevGameState): boolean => {
  if (target.screenId !== null && target.screenId === state.screenId) return true;
  if (state.gameId.kind === 'room') return target.room === state.gameId.room;
  if (target.overworld === null) return false;
  return target.overworld === state.gameId.screen
    || target.overworld === overworldScreenOf(state.position.world, state.gameId.screen);
};

export { matchesTarget };
