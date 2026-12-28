/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { getSessionState } from '@app/game/randomizer-client';
import { getCompletedChecks, getCurrentInventory } from '@app/game/tracker';

const readStreamTracker = (): StreamSlices['tracker'] => {
  const { placement } = getSessionState();
  return {
    items: [...getCurrentInventory()],
    completed: [...getCompletedChecks()],
    total: placement === null ? 0 : Object.keys(placement.locations).length,
  };
};

export { readStreamTracker };
