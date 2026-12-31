/* @layer bridge-wasm @kind logic */
import { scopeFlagsOfStats } from './plan-scope-flags';
import { isLockedVanilla } from './scope-lock';
import type { LocationKey } from '../world/location-key';
import type { Placement } from '../world/fill/placement.type';

const settledLocationsOf = ({ locations, stats }: Placement): readonly LocationKey[] => {
  const flags = scopeFlagsOfStats(stats);
  return (Object.keys(locations) as LocationKey[]).filter((location) => isLockedVanilla(location, flags));
};

export { settledLocationsOf };
