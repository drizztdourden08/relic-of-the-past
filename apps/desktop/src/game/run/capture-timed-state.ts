/* @layer bridge-wasm @kind logic */
import { captureStateBuffer } from '@rotp/game-core';
import { noteStateSaved } from './note-state-saved';
import { stateSaveRefused } from './state-save-refused';

const captureTimedState = (): ArrayBuffer | null => {
  if (stateSaveRefused()) return null;
  const state = captureStateBuffer();
  if (state) noteStateSaved();
  return state;
};

export { captureTimedState };
