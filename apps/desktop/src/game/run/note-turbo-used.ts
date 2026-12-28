/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { runJobNow } from './run-job-now';

const noteTurboUsed = (): void => {
  const { run } = useRunStore.getState();
  if (run === null || run.marks.includes('turbo')) return;
  runJobNow((at) => { applyToRun({ kind: 'mark', mark: 'turbo', at }); });
};

export { noteTurboUsed };
