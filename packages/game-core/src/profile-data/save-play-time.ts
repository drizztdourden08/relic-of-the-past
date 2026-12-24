/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const savePlayTime = (files: FileStore, p: string, ms: number): Promise<void> =>
  writeJson(files, profileDataPath(p, 'play-time'), { ms: Math.round(ms) });

export { savePlayTime };
