/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { RunIndex } from '@rotp/run-record';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const saveRunIndex = (files: FileStore, p: string, index: RunIndex): Promise<void> => writeJson(files, profileDataPath(p, 'runs'), index);

export { saveRunIndex };
