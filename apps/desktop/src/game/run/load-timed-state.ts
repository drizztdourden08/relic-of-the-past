/* @layer bridge-wasm @kind logic */
import { readStamp } from '@rotp/game-core';
import { loadStateFromBuffer } from '../state-buffers';
import { noteStateLoaded } from './note-state-loaded';
import { stateLoadRefused } from './state-load-refused';

const loadTimedState = (buffer: ArrayBuffer): boolean => {
  if (stateLoadRefused()) return false;
  if (!loadStateFromBuffer(buffer)) return false;
  noteStateLoaded(readStamp(buffer)?.run);
  return true;
};

export { loadTimedState };
