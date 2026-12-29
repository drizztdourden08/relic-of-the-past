/* @layer bridge-wasm @kind logic */
import { applyMasterRoute } from './apply-master-route';
import type { MasterRoute } from './audio-volume.type';
import { volumeState } from './volume-state';

const routeMasterOutput = ({ tap, keepLocal }: MasterRoute): void => {
  volumeState.tap = tap;
  volumeState.keepLocal = keepLocal;
  applyMasterRoute();
};

export { routeMasterOutput };
