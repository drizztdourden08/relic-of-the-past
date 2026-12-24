/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';

const screenPlace = ({ screenId, screenName, gameId, position }: DevGameState): object =>
  ({ screenId, screenName, gameId, world: position.world });

export { screenPlace };
