/* @layer renderer-components @kind logic */
import type { Profile } from '@drizztdourden08/brock-core';
import { setProfilePacks } from '@app/storage/names-packs-store';

const applyPack = (profiles: readonly Profile[], packId: string | null): Promise<boolean> => {
  const namePacks = packId === null ? [] : [packId];
  return setProfilePacks(profiles.map((profile) => ({ profile, namePacks })));
};

export { applyPack };
