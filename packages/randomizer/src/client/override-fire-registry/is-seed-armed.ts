/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from './fire-registry-state';

const isSeedArmed = (): boolean => fireRegistryState.armedCheckIds.size > 0;

export { isSeedArmed };
