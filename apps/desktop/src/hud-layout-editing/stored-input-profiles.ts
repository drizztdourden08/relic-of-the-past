/* @layer renderer-components @kind logic */
import type { InputProfile } from '@rotp/input-mapping';
import { defaultInputProfile } from '@app/input/touch-pad/default-input-profile';
import { touchPadAllowed } from '@app/input/touch-pad/touch-pad-allowed';
import { readInputProfiles } from '@app/storage/profile-data-store';

const storedInputProfiles = async (profileId: string): Promise<InputProfile[]> => {
  const stored = await readInputProfiles(profileId);
  return stored.length === 0 && touchPadAllowed() ? [defaultInputProfile()] : stored;
};

export { storedInputProfiles };
