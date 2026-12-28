/* @layer renderer-lib @kind logic */
import { loadRun } from '@app/storage/profile-data-store';
import { saveRunFile } from './save-run-file';

const saveStoredRun = async (profileId: string, runId: string): Promise<boolean> => {
  const run = await loadRun(profileId, runId);
  return run !== null && saveRunFile(run);
};

export { saveStoredRun };
