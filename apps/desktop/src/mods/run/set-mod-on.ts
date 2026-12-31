/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { updateProfile } from '@app/storage/profile-store';

const setModOn = async (modId: string, on: boolean): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (active === null) return;
  const others = (active.mods ?? []).filter((id) => id !== modId);
  useModsStore.setState(({ stops }) => ({ stops: Object.fromEntries(Object.entries(stops).filter(([id]) => id !== modId)) }));
  await updateProfile(active.id, { mods: on ? [...others, modId] : others });
};

export { setModOn };
