/* @layer bridge-wasm @kind logic */
import type { StateStampRun } from '@rotp/run-record';
import { countStateNow } from './count-state-now';
import { onStateLoaded } from './on-state-loaded';
import { runJobNow } from './run-job-now';
import { runSession } from './run-session';

const noteStateLoaded = (stamp: StateStampRun | undefined): void => {
  countStateNow('load');
  if (runSession.on) runJobNow((at) => onStateLoaded(stamp, at));
};

export { noteStateLoaded };
