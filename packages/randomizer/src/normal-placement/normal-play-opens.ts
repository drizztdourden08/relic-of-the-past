/* @layer shared-game @kind logic */
import { canPlayCheck } from './can-play-check';
import { normalPlayWorld } from './normal-play-world';
import { stateAfterPlay } from './state-after-play';
import type { CheckId } from '@rotp/game-data';

const normalPlayOpens = (played: readonly CheckId[], goals: readonly CheckId[]): boolean => {
  const play = normalPlayWorld();
  const state = stateAfterPlay(play, played);
  return goals.some((goal) => canPlayCheck(play.world, state, goal));
};

export { normalPlayOpens };
