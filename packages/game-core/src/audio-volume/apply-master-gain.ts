/* @layer bridge-wasm @kind logic */
import { volumeState } from './volume-state';

const applyMasterGain = (volume: number): void => {
  const { gainNode, packGainNode } = volumeState;
  if (gainNode) gainNode.gain.value = volume / 100;
  if (packGainNode) packGainNode.gain.value = volume / 100;
};

export { applyMasterGain };
