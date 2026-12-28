/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { StateCounts } from '@rotp/run-record';
import { readJson } from '@drizztdourden08/brock-core';
import { readStateCounts } from '@rotp/run-record';
import { profileDataPath } from './profile-data-path';

const loadStateCounts = async (files: FileStore, p: string): Promise<StateCounts> =>
  readStateCounts(await readJson<unknown>(files, profileDataPath(p, 'state-counts'), null));

export { loadStateCounts };
