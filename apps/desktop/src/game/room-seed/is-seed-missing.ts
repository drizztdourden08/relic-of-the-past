/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { seedRun } from './seed-run';

const isSeedMissing = (): boolean =>
  !seedRun.isArmed && useProfilesStore.getState().active?.randomizer?.mode === 'online';

export { isSeedMissing };
