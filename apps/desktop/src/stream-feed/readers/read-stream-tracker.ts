/* @layer renderer-lib @kind logic */
import { getCheck } from '@rotp/game-data';
import type { StreamSlices } from '@rotp/stream-views';
import { getSessionState } from '@app/game/randomizer-client';
import { getCompletedChecks, getCurrentInventory } from '@app/game/tracker';
import { rotpKindOf } from '@app/randomizer/rotp-randomizer/rotp-tracker/rotp-tracker-kind-of';
import { KEPT_ROWS } from '../stream-feed.constants';
import { checkCardNow } from './check-card-now';
import { shownRun } from './shown-run';
import { takenInOrder } from './taken-in-order';

const readStreamTracker = (): StreamSlices['tracker'] => {
  const { placement } = getSessionState();
  const taken = [...getCompletedChecks()].filter((id) => rotpKindOf(id) === 'item');
  const byId = new Map<string, (typeof taken)[number]>(taken.map((id) => [id, id]));
  const run = shownRun();
  return {
    items: [...getCurrentInventory()],
    taken: taken.length,
    total: placement === null ? 0 : Object.keys(placement.locations).length,
    cards: takenInOrder(new Set(taken)).slice(-KEPT_ROWS).flatMap((id) => {
      const known = byId.get(id);
      return known === undefined ? [] : [checkCardNow(getCheck(known), run)];
    }),
  };
};

export { readStreamTracker };
