/* @layer bridge-wasm @kind logic */
import { applyMasterGain } from './apply-master-gain';
import { initMasterVolume } from './init-master-volume';
import { volumeState } from './volume-state';

const setMasterVolume = (volume: number): void => {
  volumeState.lastRequestedVolume = volume;
  if (volumeState.gainNode) {
    applyMasterGain(volume);
  } else {
    initMasterVolume(volume);
  }
};

export { setMasterVolume };
