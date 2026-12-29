/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from './fire-registry-state';
import { markLocationFired } from './mark-location-fired';
import type { LocationKey } from '../../world/location-key';

const markLocationCollected = (location: LocationKey): void => {
  fireRegistryState.collectedKeys.add(location);
  markLocationFired(location);
};

export { markLocationCollected };
