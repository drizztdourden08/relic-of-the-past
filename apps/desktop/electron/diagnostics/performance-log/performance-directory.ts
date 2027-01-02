/* @layer electron-main @kind logic */
import { join } from 'node:path';
import { PROFILE_ID } from './limits.constants';

const performanceDirectory = (profilesDir: string, profileId: string): string => {
  if (typeof profileId !== 'string' || !PROFILE_ID.test(profileId)) throw new Error('Invalid performance log profile');
  return join(profilesDir, profileId, 'performance');
};

export { performanceDirectory };
