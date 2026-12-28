/* @layer bridge-wasm @kind logic */
import { CAPACITY_POND, POND_INSTANCES } from '../../world/pond/pond-instances';
import { pondPlanOf } from '../../world/pond/pond-plan';
import { ALL_SHOP_SLOT_LOCATIONS } from '../../world/shops/shop-slots';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';
import type { PondInstance } from '../../world/pond/pond-instance.type';
import type { SaveCounters } from './save-counters.type';

const giftsTaken = ({ throwsAt }: SaveCounters, { stats }: Placement, pond: PondInstance): LocationKey[] => {
  const { throws, locations } = pondPlanOf(stats.ponds[pond.id], pond);
  const taken = throwsAt(pond.id);
  if (pond.id !== CAPACITY_POND.id) return locations.slice(0, taken);
  return throws.slice(0, taken).flatMap(({ prize }) => locations[prize] ?? []);
};

const countedLocations = (counters: SaveCounters, placement: Placement): LocationKey[] => [
  ...[...ALL_SHOP_SLOT_LOCATIONS.values()]
    .filter(({ slot, depthIndex }) => depthIndex < counters.soldAt(slot.canonicalIndex))
    .map(({ key }) => key),
  ...POND_INSTANCES.flatMap((pond) => giftsTaken(counters, placement, pond)),
].filter((key) => placement.locations[key] !== undefined);

export { countedLocations };
