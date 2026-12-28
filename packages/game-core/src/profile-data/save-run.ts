/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { RunRecord } from '@rotp/run-record';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const saveRun = (files: FileStore, p: string, run: RunRecord): Promise<void> => writeJson(files, profileDataPath(p, `runs/${run.id}`), run);

export { saveRun };
