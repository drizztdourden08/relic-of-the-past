/* @layer shared-game @kind logic */
import { readTracker } from '@drizztdourden08/brock-randomizer/tracker';
import { assumedOfToggles } from './assumed-of-toggles';
import { placementReadingProvider } from './placement-reading-provider';
import type { TrackerProvider, TrackerReading } from '@drizztdourden08/brock-randomizer/tracker';
import type { Placement } from '../world/fill/placement.type';
import type { PlacementReadRequest } from './placement-availability.type';

const readPlacement = (
  request: PlacementReadRequest, provider: TrackerProvider<Placement> = placementReadingProvider,
): TrackerReading => {
  const { placement, completedLocations, completedCheckIds, heldItems = [] } = request;
  return readTracker(provider, {
    placement,
    checked: completedLocations,
    completed: new Set(completedCheckIds),
    held: [...heldItems],
    assumed: assumedOfToggles({
      darkRoomsNeedLight: request.darkRoomsNeedLight ?? true,
      bigKeyDoors: request.bigKeyDoors ?? true,
      smallKeyDoors: request.smallKeyDoors ?? true,
    }),
  });
};

export { readPlacement };
