/* @layer shared-game @kind logic */
import { lockedCapacitySpotsOf } from '../../capacity/capacity-spots';
import { CAPACITY_POND } from '../../pond/pond-instances';
import type { CapacityProfile } from '../../capacity/capacity-profile.type';
import type { LocationKey } from '../../location-key';
import type { PondProfiles } from '../../pond/pond-profiles.type';

const lockedCapacityOf = (
  ponds: PondProfiles, capacity: CapacityProfile, deliverable: ReadonlySet<LocationKey> | undefined,
): ReadonlySet<LocationKey> =>
  (ponds[CAPACITY_POND.id].mode === 'capacity' ? lockedCapacitySpotsOf(capacity, deliverable) : new Set<LocationKey>());

export { lockedCapacityOf };
