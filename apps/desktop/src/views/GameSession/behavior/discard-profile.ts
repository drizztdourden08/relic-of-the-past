/* @layer renderer-appshell @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { CreateProfileResult, Profile } from '@app/profiles/types';
import { log } from '@app/log-bus';
import { CANCELLED } from './discard-profile.constants';

const discardProfile = async (profile: Profile): Promise<CreateProfileResult> => {
  await useProfilesStore.getState().remove(profile.id);
  log.app(`Creating "${profile.name}" was cancelled, the profile is removed`);
  return { success: false, error: CANCELLED, code: CANCELLED };
};

export { discardProfile };
