/* @layer renderer-lib @kind logic */
import { updateProfile } from '../profile-store';

const setProfileSpritePacks = async (profileId: string, spritePacks: readonly string[]): Promise<void> => {
  await updateProfile(profileId, { spritePacks: [...new Set(spritePacks)] });
};

export { setProfileSpritePacks };
