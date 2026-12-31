/* @layer shared-game @kind logic */
import { placementReadingProvider } from './placement-reading-provider';
import { primeReading } from './prime-reading';
import { readPlacement } from './read-placement';
import type { TrackerProvider } from '@drizztdourden08/brock-randomizer/tracker';
import type { CollectionState } from '../world/collection-state.type';
import type { Placement } from '../world/fill/placement.type';
import type { PlacementReadRequest } from './placement-availability.type';

const createStateReader = () => {
  const seen: { state: CollectionState | null } = { state: null };
  const provider: TrackerProvider<Placement> = {
    ...placementReadingProvider,
    prime: (state, input) => {
      primeReading(state, input);
      seen.state = state as CollectionState;
    },
  };
  return (request: PlacementReadRequest): CollectionState | null => {
    seen.state = null;
    readPlacement(request, provider);
    return seen.state;
  };
};

const stateOfPlacement = createStateReader();

export { stateOfPlacement };
