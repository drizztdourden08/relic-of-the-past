/* @layer bridge-wasm @kind logic */
import { loadRoughNode } from './load-rough-node';
import { routePack } from './route-pack';
import { volumeState } from './volume-state';

const setRoughPackSound = (isWanted: boolean, moduleUrl: string): Promise<void> => {
  if (volumeState.isRoughWanted !== isWanted) {
    volumeState.isRoughWanted = isWanted;
    volumeState.roughModuleUrl = moduleUrl;
    routePack();
  }
  return loadRoughNode();
};

export { setRoughPackSound };
