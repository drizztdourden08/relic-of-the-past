/* @layer bridge-wasm @kind logic */
import { indexWithRun, isLocked, realMsAt } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { saveRun, saveRunIndex } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';

const persistRecord = async (run: RunRecord): Promise<void> => {
  const { profileId, index } = useRunStore.getState();
  if (profileId === null) return;
  const now = Date.now();
  const next = indexWithRun(index, run, now);
  useRunStore.setState({ index: next });
  await saveRun(profileId, isLocked(run) ? run : { ...run, realMs: realMsAt(run, now) });
  await saveRunIndex(profileId, next);
};

export { persistRecord };
