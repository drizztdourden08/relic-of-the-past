/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';

const refreshProfiles = async (): Promise<void> => {
  const { active, refresh, setActive } = useProfilesStore.getState();
  const current = (await refresh()).find(({ id }) => id === active?.id);
  if (current) setActive(current);
};

export { refreshProfiles };
