/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useModsStore } from '@app/stores/mods-store';
import { saveOrder } from '../order/save-order';
import { startWatch } from '../start/start-watch';

const withNeeds = (modId: string, seen: readonly string[] = []): string[] => {
  const one = useModsStore.getState().found.find(({ id }) => id === modId);
  if (one?.ok !== true || seen.includes(modId)) return [];
  return [...one.mod.manifest.needs.flatMap(({ id }) => withNeeds(id, [...seen, modId])), modId];
};

const setModOn = async (modId: string, on: boolean): Promise<void> => {
  const now = useProfilesStore.getState().active?.mods ?? [];
  useModsStore.setState(({ stops }) => ({ stops: Object.fromEntries(Object.entries(stops).filter(([id]) => id !== modId)) }));
  const next = on ? [...new Set([...now, ...withNeeds(modId)])] : now.filter((id) => id !== modId);
  if (on) await startWatch.begin(next);
  await saveOrder(next);
};

export { setModOn };
