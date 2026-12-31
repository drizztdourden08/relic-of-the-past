/* @layer renderer-app @kind logic */
import type { Profile } from '@app/profiles/types';
import { updateProfile } from '@app/storage/profile-store';
import { useModsStore } from '@app/stores/mods-store';
import { startWatch } from './start-watch';

let checked: Promise<void> | undefined;

const check = async ({ id, mods = [] }: Pick<Profile, 'id' | 'mods'>): Promise<void> => {
  const fresh = await startWatch.crashed();
  if (fresh === null) return;
  useModsStore.setState({ crashed: fresh });
  if (mods.some((one) => fresh.includes(one))) await updateProfile(id, { mods: mods.filter((one) => !fresh.includes(one)) });
};

const checkStart = (profile: Pick<Profile, 'id' | 'mods'>): Promise<void> => {
  checked ??= check(profile);
  return checked;
};

export { checkStart };
