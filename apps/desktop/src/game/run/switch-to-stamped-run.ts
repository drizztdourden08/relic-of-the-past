/* @layer bridge-wasm @kind logic */
import { applyRunEvent, isLocked, recoverRun } from '@rotp/run-record';
import type { RunRecord, StateStampRun } from '@rotp/run-record';
import { loadRun } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';
import { activateRun } from './activate-run';
import { closeActiveRun } from './close-active-run';

const loadedInto = (run: RunRecord, stamp: StateStampRun, at: number): RunRecord => {
  if (isLocked(run)) return run;
  const resumed = applyRunEvent(recoverRun(run), { kind: 'resumed', at });
  return applyRunEvent(resumed, { kind: 'state-loaded', at, splits: stamp.splits });
};

const switchToStampedRun = async (stamp: StateStampRun | undefined, at: number): Promise<void> => {
  const { profileId } = useRunStore.getState();
  await closeActiveRun(at);
  const other = stamp === undefined || profileId === null ? null : await loadRun(profileId, stamp.id);
  await activateRun(other === null || stamp === undefined ? null : loadedInto(other, stamp, at));
};

export { switchToStampedRun };
