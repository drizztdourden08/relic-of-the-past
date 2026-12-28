/* @layer bridge-wasm @kind logic */
import { applyToRun } from './apply-to-run';
import { runJobNow } from './run-job-now';

const countRunReset = (): void => {
  runJobNow(() => { applyToRun({ kind: 'reset' }); });
};

export { countRunReset };
