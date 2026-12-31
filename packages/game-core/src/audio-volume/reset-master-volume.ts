/* @layer bridge-wasm @kind logic */
import { clearPendingPoll } from './clear-pending-poll';
import { disarmGestureResume } from './disarm-gesture-resume';
import { volumeState } from './volume-state';

const resetMasterVolume = (): void => {
  volumeState.gainNode = null;
  volumeState.packGainNode = null;
  volumeState.packInputNode = null;
  volumeState.roughNode = null;
  volumeState.connectedTap = null;
  volumeState.isLocalConnected = false;
  volumeState.pendingVolume = null;
  clearPendingPoll();
  disarmGestureResume();
};

export { resetMasterVolume };
