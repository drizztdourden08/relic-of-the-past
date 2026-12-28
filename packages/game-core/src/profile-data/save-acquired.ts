/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const saveAcquired = (files: FileStore, p: string, record: unknown): Promise<void> =>
  writeJson(files, profileDataPath(p, 'acquired'), record);

export { saveAcquired };
