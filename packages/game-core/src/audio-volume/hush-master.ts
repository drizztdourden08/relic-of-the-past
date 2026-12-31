/* @layer bridge-wasm @kind logic */
import { applyMasterGain } from './apply-master-gain';
import { volumeState } from './volume-state';

const hushMaster = (isHushed: boolean): void => applyMasterGain(isHushed ? 0 : volumeState.lastRequestedVolume);

export { hushMaster };
