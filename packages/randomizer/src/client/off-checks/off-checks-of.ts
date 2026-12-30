/* @layer bridge-wasm @kind logic */
import { KEY_DROP_LOCATIONS } from '../../world/scope-tables';
import { scopeFlagsOfStats } from '../plan-scope-flags';
import { isScopeLocked } from '../is-scope-locked';
import { OFF_CHECKS_BY_PLACEMENT, SCOPED_LOCATIONS } from './off-checks.constants';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';
import type { ScopeFlags } from '../scope-lock';

const isOff = (location: LocationKey, flags: ScopeFlags): boolean =>
  flags.keptLocations?.has(location) === true
  || (KEY_DROP_LOCATIONS.has(location) ? !flags.keyDropShuffle : isScopeLocked(location, flags));

const offChecksOf = (placement: Placement): ReadonlySet<LocationKey> => {
  const known = OFF_CHECKS_BY_PLACEMENT.get(placement);
  if (known !== undefined) return known;
  const flags = scopeFlagsOfStats(placement.stats);
  const off = new Set(SCOPED_LOCATIONS
    .filter(([location, item]) => placement.locations[location] === item && isOff(location, flags))
    .map(([location]) => location));
  OFF_CHECKS_BY_PLACEMENT.set(placement, off);
  return off;
};

export { offChecksOf };
