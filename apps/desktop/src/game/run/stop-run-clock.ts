/* @layer bridge-wasm @kind logic */
import { disarmRunEvents } from '@rotp/game-core';
import { RUN_STORE_AT_REST, useRunStore } from '../../stores/run-store';
import { closeRunNow } from './close-run-now';
import { runSession } from './run-session';
import { setRunClock } from './set-run-clock';

const stopRunClock = async (): Promise<void> => {
  if (runSession.saveTimer === null) return;
  clearInterval(runSession.saveTimer);
  runSession.saveTimer = null;
  window.removeEventListener('pagehide', closeRunNow);
  disarmRunEvents();
  await runSession.queue;
  setRunClock(false);
  await runSession.queue;
  useRunStore.setState({ ...RUN_STORE_AT_REST });
};

export { stopRunClock };
