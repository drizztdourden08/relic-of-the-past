/* @layer bridge-wasm @kind logic */
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { useRunStore } from '../../stores/run-store';
import { applyToRun } from './apply-to-run';
import { persistRun } from './persist-run';
import { runJobNow } from './run-job-now';

const following: { stop: (() => void) | null } = { stop: null };

const notePause = (paused: boolean): void => {
  if (useRunStore.getState().run?.setup.race?.pauseStops !== true) return;
  runJobNow((at) => {
    applyToRun({ kind: paused ? 'closed' : 'resumed', at });
    return persistRun();
  });
};

const racePauses = {
  follow: (): void => { following.stop ??= getInputManager().onPauseChange(notePause); },
  forget: (): void => {
    following.stop?.();
    following.stop = null;
  },
};

export { racePauses };
