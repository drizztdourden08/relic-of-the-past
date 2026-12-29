/* @layer bridge-wasm @kind logic */
import { DEFAULT_VOLUME } from './audio-volume.constants';
import type { MasterTap } from './audio-volume.type';

const volumeState = {
  gainNode: null as GainNode | null,
  packGainNode: null as GainNode | null,
  pendingVolume: null as number | null,
  lastRequestedVolume: DEFAULT_VOLUME,
  pendingPollId: null as ReturnType<typeof setInterval> | null,
  tap: null as MasterTap | null,
  keepLocal: true,
  connectedTap: null as MasterTap | null,
  isLocalConnected: false,
};

export { volumeState };
