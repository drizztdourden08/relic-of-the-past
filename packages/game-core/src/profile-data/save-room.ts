/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const saveRoom = (files: FileStore, p: string, room: unknown): Promise<void> =>
  writeJson(files, profileDataPath(p, 'room'), room);

export { saveRoom };
