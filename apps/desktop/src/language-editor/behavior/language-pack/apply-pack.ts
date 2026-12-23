/* @layer renderer-components @kind logic */
import type { Profile } from '@drizztdourden08/brock-core';
import { extractAssets } from '@app/storage/assets-store';
import { updateProfile } from '@app/storage/profile-store';

const applyPack = async (profiles: readonly Profile[], packId: string | null): Promise<boolean> => {
  for (const profile of profiles) {
    await updateProfile(profile.id, { namePacks: packId === null ? [] : [packId] });
  }
  let built = true;
  for (const romFile of new Set(profiles.map((profile) => profile.romFile))) {
    const result = await extractAssets(romFile);
    built = built && result.success;
  }
  return built;
};

export { applyPack };
