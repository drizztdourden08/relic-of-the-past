/* @layer bridge-wasm @kind logic */
import { closeRunNow } from './close-run-now';
import { runSession } from './run-session';

const closeRunOnLeave = (): void => {
  if (!runSession.quitWritten) closeRunNow();
};

export { closeRunOnLeave };
