/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeJson } from '@drizztdourden08/brock-core';
import { profileDataPath } from './profile-data-path';

const saveRoomGreeting = (files: FileStore, p: string, greeting: unknown): Promise<void> =>
  writeJson(files, profileDataPath(p, 'room-greeting'), greeting);

export { saveRoomGreeting };
