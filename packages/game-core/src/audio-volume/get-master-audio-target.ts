/* @layer bridge-wasm @kind logic */
import { MS_PER_SECOND } from './audio-volume.constants';
import type { MasterAudioTarget } from './audio-volume.type';
import { getSDL2Audio } from './get-sdl2-audio';
import { initMasterVolume } from './init-master-volume';
import { volumeState } from './volume-state';

const getMasterAudioTarget = (): MasterAudioTarget | null => {
  const sdl2 = getSDL2Audio();
  if (!sdl2) return null;
  if (!volumeState.gainNode) initMasterVolume(volumeState.pendingVolume ?? volumeState.lastRequestedVolume);
  const { audioContext: ctx, scriptProcessorNode } = sdl2;
  return { ctx, node: volumeState.packInputNode ?? ctx.destination, bufferMs: (scriptProcessorNode.bufferSize / ctx.sampleRate) * MS_PER_SECOND };
};

export { getMasterAudioTarget };
