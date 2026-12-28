/* @layer bridge-wasm @kind logic */
import { bestRun } from '@rotp/run-record';
import type { RunRecord } from '@rotp/run-record';
import { loadRun } from '../../storage/profile-data-store';
import { useRunStore } from '../../stores/run-store';
import { BEST_RUN_CANDIDATES } from './run.constants';

const loadBestRun = async (to: RunRecord): Promise<RunRecord | null> => {
  const { profileId, index } = useRunStore.getState();
  if (profileId === null) return null;
  const ids = index.runs.filter(({ id, status }) => status === 'finished' && id !== to.id).slice(-BEST_RUN_CANDIDATES);
  const loaded = await Promise.all(ids.map(({ id }) => loadRun(profileId, id)));
  return bestRun(loaded.filter((run) => run !== null), to);
};

export { loadBestRun };
