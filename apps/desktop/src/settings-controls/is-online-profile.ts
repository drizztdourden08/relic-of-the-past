/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { runKindOfProfile } from '@app/game/randomizer-client';

const isOnlineProfile = (): boolean => runKindOfProfile(useProfilesStore.getState().active?.randomizer) === 'online';

export { isOnlineProfile };
