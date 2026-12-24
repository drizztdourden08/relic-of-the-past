/* @layer shared-game @kind logic */
import { canPlayCheck } from './can-play-check';
import { normalPlayWorld } from './normal-play-world';
import { stateAfterPlay } from './state-after-play';
import type { CheckId } from '@rotp/game-data';

const normalPlayNeeds = (played: readonly CheckId[], goals: readonly CheckId[]): readonly CheckId[] => {
  const play = normalPlayWorld();
  const opensGoal = (ids: readonly CheckId[]): boolean => {
    const state = stateAfterPlay(play, ids);
    return goals.some((goal) => canPlayCheck(play.world, state, goal));
  };
  if (!opensGoal(played)) return [];
  return [...played].reverse().reduce<readonly CheckId[]>((kept, id) => {
    const rest = kept.filter((other) => other !== id);
    return opensGoal(rest) ? rest : kept;
  }, played);
};

export { normalPlayNeeds };
