/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from './fire-registry-state';

const forgetFired = (): void => {
  const { fired, firedLocationKeys, collectedKeys } = fireRegistryState;
  fired.clear();
  firedLocationKeys.clear();
  for (const location of collectedKeys) firedLocationKeys.add(location);
};

export { forgetFired };
