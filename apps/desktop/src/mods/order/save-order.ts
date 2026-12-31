/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { loadOrder } from '@rotp/mods';
import { updateProfile } from '@app/storage/profile-store';
import { useModsStore } from '@app/stores/mods-store';

const saveOrder = async (ids: readonly string[], modRooms?: Record<string, number>): Promise<void> => {
  const { active } = useProfilesStore.getState();
  if (active === null) return;
  const { found } = useModsStore.getState();
  const mods = ids.flatMap((id) => found.flatMap((one) => (one.ok && one.id === id ? [one.mod] : [])));
  await updateProfile(active.id, { mods: loadOrder(mods).map(({ id }) => id), ...(modRooms === undefined ? {} : { modRooms }) });
};

export { saveOrder };
