/* @layer bridge-wasm @kind logic */
import { ROUGH_PROCESSOR, STEREO } from './audio-volume.constants';
import { routePack } from './route-pack';
import { volumeState } from './volume-state';

const loadRoughNode = async (): Promise<void> => {
  const { packInputNode, roughNode, isRoughWanted, roughModuleUrl } = volumeState;
  if (!packInputNode || roughNode || !isRoughWanted || !roughModuleUrl) return;
  const { context } = packInputNode;
  try {
    await context.audioWorklet.addModule(roughModuleUrl);
  } catch (error) {
    console.warn('[Sound] The rough sound could not be loaded, packs keep their own', error);
    return;
  }
  if (volumeState.packInputNode !== packInputNode || volumeState.roughNode) return;
  volumeState.roughNode = new AudioWorkletNode(context, ROUGH_PROCESSOR, {
    numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [STEREO], channelCount: STEREO, channelCountMode: 'explicit',
  });
  routePack();
};

export { loadRoughNode };
