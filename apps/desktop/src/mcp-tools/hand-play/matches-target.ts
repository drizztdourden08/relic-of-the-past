/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import type { HandExitTarget } from '@rotp/navigation';

const matchesTarget = (target: HandExitTarget | null, state: DevGameState): boolean => {
  if (target === null) return false;
  if (target.screenId !== null && target.screenId === state.screenId) return true;
  if (state.gameId.kind === 'room') return target.room === state.gameId.room;
  return target.overworld !== null && (target.overworld === state.gameId.screen || target.overworld === state.area);
};

export { matchesTarget };
