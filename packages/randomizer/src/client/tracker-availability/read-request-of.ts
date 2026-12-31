/* @layer bridge-wasm @kind logic */
import type { LocationKey } from '../../world/location-key';
import type { PlacementReadRequest } from '../../placement-availability/placement-availability.type';
import { actsInEffect } from './acts-in-effect';
import { heldMarksOf } from './held-marks-of';
import type { HoldingsRequest } from './tracker-availability.type';

const readRequestOf = (request: HoldingsRequest, completedLocations: ReadonlySet<LocationKey>): PlacementReadRequest => {
  const { placement, completedChecks, heldItemIds, darkRoomsNeedLight = true, bigKeyDoors = true, smallKeyDoors = true } = request;
  return {
    placement, completedLocations, darkRoomsNeedLight, bigKeyDoors, smallKeyDoors,
    completedCheckIds: actsInEffect(completedChecks, heldItemIds),
    heldItems: [...(heldItemIds ?? []), ...heldMarksOf(request)],
  };
};

export { readRequestOf };
