/* @layer bridge-wasm @kind logic */
import type { Placement } from '../../world/fill/placement.type';
import type { LocationKey } from '../../world/location-key';
import { seenItemAt } from './seen-item-at';

const seenItemsOf = (placement: Placement, location: LocationKey): Placement['locations'] => {
  const item = seenItemAt(location, placement);
  return item === undefined || item === placement.locations[location] ? placement.locations : { ...placement.locations, [location]: item };
};

export { seenItemsOf };
