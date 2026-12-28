/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { RunRecord } from '@rotp/run-record';
import { readJson } from '@drizztdourden08/brock-core';
import { isRunRecord } from '@rotp/run-record';
import { profileDataPath } from './profile-data-path';

const loadRun = async (files: FileStore, p: string, runId: string): Promise<RunRecord | null> => {
  const kept = await readJson<unknown>(files, profileDataPath(p, `runs/${runId}`), null);
  return isRunRecord(kept) ? kept : null;
};

export { loadRun };
