/* @layer renderer-app @kind logic */
import { emitOverrideFired } from '@rotp/game-core';
import { fireRegistryState } from '@rotp/randomizer';

const reportStandingCheck = (checkId: string): void => {
  for (const [fireId, location] of fireRegistryState.locationByFireId) {
    if (location === checkId) emitOverrideFired(fireId);
  }
};

export { reportStandingCheck };
