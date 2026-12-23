/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import { overworldScreenOf } from '@rotp/navigation';
import type { HandExitTarget } from '@rotp/navigation';
import { SCREEN_INDEX_MASK } from './hand-play.constants';

const matchesTarget = (target: HandExitTarget, state: DevGameState): boolean => {
  if (target.screenId !== null && target.screenId === state.screenId) return true;
  if (state.gameId.kind === 'room') return target.room === state.gameId.room;
  if (target.overworld === null) return false;
  return target.overworld === state.gameId.screen
    || (target.overworld & SCREEN_INDEX_MASK) === overworldScreenOf(state.position.world);
};

export { matchesTarget };
