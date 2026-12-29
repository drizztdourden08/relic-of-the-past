/* @layer renderer-components @kind logic */
import type { InputProfile } from '@rotp/input-mapping';
import { defaultInputProfile } from '@app/input/touch-pad/default-input-profile';
import { readInputProfiles } from '@app/storage/profile-data-store';

const storedInputProfiles = async (profileId: string): Promise<InputProfile[]> => {
  const stored = await readInputProfiles(profileId);
  return stored.length === 0 ? [defaultInputProfile()] : stored;
};

export { storedInputProfiles };
