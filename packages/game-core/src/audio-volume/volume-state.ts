/* @layer bridge-wasm @kind logic */
import { DEFAULT_VOLUME } from './audio-volume.constants';

const volumeState = {
  gainNode: null as GainNode | null,
  pendingVolume: null as number | null,
  lastRequestedVolume: DEFAULT_VOLUME,
  pendingPollId: null as ReturnType<typeof setInterval> | null,
  tap: null as AudioNode | null,
  keepLocal: true,
  connectedTap: null as AudioNode | null,
  isLocalConnected: false,
};

export { volumeState };
