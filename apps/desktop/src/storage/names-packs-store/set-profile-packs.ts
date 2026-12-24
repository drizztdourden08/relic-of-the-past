/* @layer renderer-lib @kind logic */
import { changeText, settleAssets } from '../assets-store';
import { updateProfile } from '../profile-store';
import type { ProfilePacks } from './profile-packs.type';

const setProfilePacks = async (changes: readonly ProfilePacks[]): Promise<boolean> => {
  const romFiles = [...new Set(changes.map(({ profile }) => profile.romFile))];
  await changeText(async () => {
    for (const { profile, namePacks } of changes) await updateProfile(profile.id, { namePacks });
  }, romFiles);
  let built = true;
  for (const romFile of romFiles) {
    const result = await settleAssets(romFile);
    built = built && result.success;
  }
  return built;
};

export { setProfilePacks };
