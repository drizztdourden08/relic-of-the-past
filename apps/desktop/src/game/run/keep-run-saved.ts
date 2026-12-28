/* @layer bridge-wasm @kind logic */
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { SLEEP_GAP_MS } from './run.constants';
import { runJobNow } from './run-job-now';
import { runSession } from './run-session';

const keepRunSaved = (): void => {
  const before = runSession.lastTick;
  const now = Date.now();
  runSession.lastTick = now;
  runSession.quitWritten = false;
  if (useRunStore.getState().run?.status !== 'running') return;
  runJobNow(() => {
    if (now - before > SLEEP_GAP_MS) {
      applyToRun({ kind: 'closed', at: before });
      applyToRun({ kind: 'resumed', at: now });
    }
    return persistRun();
  });
};

export { keepRunSaved };
