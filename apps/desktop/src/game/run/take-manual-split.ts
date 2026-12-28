/* @layer bridge-wasm @kind logic */
import { nextManualSplit } from '@rotp/run-record';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';

const takeManualSplit = (): void => {
  runJobNow((at) => {
    const { run } = useRunStore.getState();
    const id = run?.status === 'running' ? nextManualSplit(run) : null;
    if (id === null) return undefined;
    applyToRun({ kind: 'split', id, at });
    return persistRun();
  });
};

export { takeManualSplit };
