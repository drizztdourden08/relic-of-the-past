/* @layer renderer-lib @kind logic */
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { readInputProfiles } from '@app/storage/profile-data-store';
import { activeProfileId } from '../active-profile';

const reloadSchemes = async (): Promise<void> => {
  const profileId = await activeProfileId();
  if (!profileId) return;
  const schemes = await readInputProfiles(profileId);
  const manager = getInputManager();
  manager.setProfiles(schemes);
  const active = schemes.find((scheme) => scheme.id === manager.getProfile()?.id);
  if (active) manager.setProfile(active);
};

export { reloadSchemes };
