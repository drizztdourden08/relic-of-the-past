/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { readJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const loadRoomGreeting = (files: FileStore, p: string): Promise<unknown> =>
  readJson<unknown>(files, profileDataPath(p, 'room-greeting'), null);

export { loadRoomGreeting };
