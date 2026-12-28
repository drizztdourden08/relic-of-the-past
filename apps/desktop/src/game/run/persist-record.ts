/* @layer bridge-wasm @kind logic */
import { indexWithRun, isLocked, realMsAt } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { runData } from '../../storage/run-data';
import { useRunStore } from '../../stores/run-store';

const persistRecord = async (run: RunRecord): Promise<void> => {
  const { profileId, index } = useRunStore.getState();
  if (profileId === null) return;
  const now = Date.now();
  const next = indexWithRun(index, run, now);
  useRunStore.setState({ index: next });
  await runData.save(profileId, isLocked(run) ? run : { ...run, realMs: realMsAt(run, now) });
  await runData.saveIndex(profileId, next);
};

export { persistRecord };
