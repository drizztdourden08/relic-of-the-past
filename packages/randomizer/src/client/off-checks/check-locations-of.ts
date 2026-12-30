/* @layer bridge-wasm @kind logic */
import { offChecksOf } from './off-checks-of';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';

const checkLocationsOf = (placement: Placement): LocationKey[] => {
  const off = offChecksOf(placement);
  return (Object.keys(placement.locations) as LocationKey[]).filter((location) => !off.has(location));
};

export { checkLocationsOf };
