/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from './fire-registry-state';
import type { FiredLocationListener } from './override-fire-registry.type';

const onPickup = (listener: FiredLocationListener): () => void => {
  fireRegistryState.pickupListeners.add(listener);
  return () => fireRegistryState.pickupListeners.delete(listener);
};

export { onPickup };
