/* @layer bridge-wasm @kind logic */
import { wasmGetRunFrames, wasmSetRunClock } from '@rotp/game-core';
import { useRunStore } from '../../stores/run-store';
import { closeRunNow } from './close-run-now';
import { runSession } from './run-session';

const setRunClock = (on: boolean): void => {
  if (runSession.on === on) return;
  if (!on) closeRunNow();
  runSession.on = on;
  wasmSetRunClock(on);
  runSession.lastFrames = on ? wasmGetRunFrames() : runSession.lastFrames;
  useRunStore.setState(on ? { enabled: true } : { enabled: false, run: null, best: null });
};

export { setRunClock };
