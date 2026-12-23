/* @layer shared-game @kind logic */
import { pondRungKey } from '../world/location-key';
import { POND_INSTANCES } from '../world/pond/pond-instances';
import { pondCertifiedSpotsOf } from '../world/pond/pond-spots';
import type { LocationKey } from '../world/location-key';
import type { PondInstance } from '../world/pond/pond-instance.type';
import type { Placement } from '../world/fill/placement.type';

const rungPrefixOf = (pond: PondInstance): string => pondRungKey(pond.id, 0).slice(0, -1);

/**
 * The pond spots the generator was told it could deliver, read back from the placement. A pond
 * sells its ladder only when both of its certified spots were deliverable, so a rung key in the
 * placement proves they were, and a placement with no rung of a pond proves nothing for it.
 */
const placementPondSpots = (placement: Placement): ReadonlySet<LocationKey> => {
  const keys = Object.keys(placement.locations);
  const sold = POND_INSTANCES.filter((pond) => {
    const prefix = rungPrefixOf(pond);
    return keys.some((key) => key.startsWith(prefix));
  });
  return new Set(sold.flatMap((pond) => pondCertifiedSpotsOf(pond)));
};

export { placementPondSpots };
