/* @layer bridge-wasm @kind logic */
import { applyToRun } from './apply-to-run';
import { countStateNow } from './count-state-now';
import { runJobNow } from './run-job-now';

const noteStateSaved = (): void => {
  countStateNow('save');
  runJobNow(() => { applyToRun({ kind: 'state-saved' }); });
};

export { noteStateSaved };
