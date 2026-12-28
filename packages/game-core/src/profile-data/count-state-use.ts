/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { StateCountKind, StateCounts } from '@rotp/run-record';
import { writeJson } from '@drizztdourden08/brock-core';
import { countState } from '@rotp/run-record';
import { loadStateCounts } from './load-state-counts';
import { profileDataPath } from './profile-data-path';

const countStateUse = async (files: FileStore, p: string, kind: StateCountKind, at: number): Promise<StateCounts> => {
  const counts = countState(await loadStateCounts(files, p), kind, at);
  await writeJson(files, profileDataPath(p, 'state-counts'), counts);
  return counts;
};

export { countStateUse };
