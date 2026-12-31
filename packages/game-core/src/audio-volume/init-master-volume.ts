/* @layer bridge-wasm @kind logic */
import { applyMasterGain } from './apply-master-gain';
import { applyMasterRoute } from './apply-master-route';
import { PENDING_POLL_MS } from './audio-volume.constants';
import { armGestureResume } from './arm-gesture-resume';
import { clearPendingPoll } from './clear-pending-poll';
import { getSDL2Audio } from './get-sdl2-audio';
import { guardLateSound } from './guard-late-sound';
import { handleResumeGesture } from './handle-resume-gesture';
import { loadRoughNode } from './load-rough-node';
import { routePack } from './route-pack';
import { volumeState } from './volume-state';

const startPendingPoll = (): void => {
  clearPendingPoll();
  volumeState.pendingPollId = setInterval(() => {
    if (volumeState.pendingVolume === null) {
      clearPendingPoll();
      return;
    }
    const sdl2 = getSDL2Audio();
    if (sdl2) {
      const vol = volumeState.pendingVolume;
      volumeState.pendingVolume = null;
      clearPendingPoll();
      initMasterVolume(vol);
    }
  }, PENDING_POLL_MS);
};

const initMasterVolume = (volume: number): void => {
  volumeState.lastRequestedVolume = volume;
  const sdl2 = getSDL2Audio();
  if (!sdl2) {
    volumeState.pendingVolume = volume;
    startPendingPoll();
    return;
  }

  armGestureResume();
  handleResumeGesture();

  const { audioContext: ctx, scriptProcessorNode: source } = sdl2;

  if (volumeState.gainNode) {
    applyMasterGain(volume);
    return;
  }

  const gainNode = ctx.createGain();
  volumeState.gainNode = gainNode;
  volumeState.packGainNode = ctx.createGain();
  volumeState.packInputNode = ctx.createGain();
  volumeState.roughNode = null;
  routePack();
  void loadRoughNode();
  applyMasterGain(volume);
  source.disconnect();
  guardLateSound(sdl2).connect(gainNode);
  volumeState.connectedTap = null;
  volumeState.isLocalConnected = false;
  applyMasterRoute();
};

export { initMasterVolume };
