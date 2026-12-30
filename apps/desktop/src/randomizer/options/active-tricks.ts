/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { tricksOfProfile } from './tricks-of-profile';

const activeTricks = (): readonly string[] => tricksOfProfile(useProfilesStore.getState().active);

export { activeTricks };
