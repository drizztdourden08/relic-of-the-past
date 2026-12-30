/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { trackerCheckRecords, trackerStatuses } from '@rotp/navigation';
import { createRng, firedLocations, isForeignItem, isMajorForTellers } from '@rotp/randomizer';
import { placementAsKnown } from '../moved-entrances';
import { getCompletedChecks, getCurrentInventory, getHeldHearts } from '../tracker';
import type { TellerRound, TellerSpot } from './tellers.type';

const tellerSpots = ({ placement, plan }: TellerRound): readonly TellerSpot[] => {
  const isMajor = isMajorForTellers(plan, placement.stats.capacity);
  const checks = trackerCheckRecords(all('check'), placement);
  const statuses = trackerStatuses({
    placement: placementAsKnown(placement), checks, inventory: getCurrentInventory(), hearts: getHeldHearts(), completed: getCompletedChecks(), fired: firedLocations(),
  });
  const inOrder = createRng(`${placement.seed}:teller-order`).shuffle(all('check').map(({ id }) => id));
  return inOrder.flatMap((check): TellerSpot[] => {
    const [item, status] = [placement.locations[check], statuses.get(check)];
    if (item === undefined || status === undefined || status === 'completed') return [];
    const isNeeded = !isForeignItem(item) && isMajor(item);
    return isNeeded || plan.tellsMinor ? [{ check, isOpen: status === 'reachable', isMajor: isNeeded }] : [];
  });
};

export { tellerSpots };
