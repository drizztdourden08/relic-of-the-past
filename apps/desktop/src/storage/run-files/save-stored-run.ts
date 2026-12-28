/* @layer renderer-lib @kind logic */
import { runData } from '../run-data';
import { saveRunFile } from './save-run-file';

const saveStoredRun = async (profileId: string, runId: string): Promise<boolean> => {
  const run = await runData.load(profileId, runId);
  return run !== null && saveRunFile(run);
};

export { saveStoredRun };
