/* @layer bridge-wasm @kind logic */
import { DEFAULT_VOLUME } from './audio-volume.constants';
import type { MasterTap } from './audio-volume.type';

const volumeState = {
  gainNode: null as GainNode | null,
  packGainNode: null as GainNode | null,
  packInputNode: null as GainNode | null,
  roughNode: null as AudioWorkletNode | null,
  roughModuleUrl: '',
  isRoughWanted: false,
  onRoughFailure: null as ((error: unknown) => void) | null,
  pendingVolume: null as number | null,
  lastRequestedVolume: DEFAULT_VOLUME,
  pendingPollId: null as ReturnType<typeof setInterval> | null,
  tap: null as MasterTap | null,
  keepLocal: true,
  connectedTap: null as MasterTap | null,
  isLocalConnected: false,
};

export { volumeState };
