/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from './fire-registry-state';
import type { LocationKey } from '../../world/location-key';

const collectedLocations = (): LocationKey[] => [...fireRegistryState.collectedKeys];

export { collectedLocations };
