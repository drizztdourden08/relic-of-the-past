/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toast, useProfilesStore } from '@drizztdourden08/brock-react';
import { roomNumbersForAll } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { saveOrder } from '../order/save-order';
import { startWatch } from '../start/start-watch';

const withNeeds = (modId: string, seen: readonly string[] = []): string[] => {
  const one = useModsStore.getState().found.find(({ id }) => id === modId);
  if (one?.ok !== true || seen.includes(modId)) return [];
  return [...one.mod.manifest.needs.flatMap(({ id }) => withNeeds(id, [...seen, modId])), modId];
};

const roomsFor = (ids: readonly string[]): Record<string, number> | null => {
  const mods = useModsStore.getState().found.flatMap((one) => (one.ok ? [one.mod] : []));
  const taken = useProfilesStore.getState().active?.modRooms ?? {};
  return roomNumbersForAll({ taken, mods: mods.filter(({ id }) => ids.includes(id)), installed: mods.map(({ id }) => id) });
};

const turnOff = (modId: string, now: readonly string[]): Promise<void> => saveOrder(now.filter((id) => id !== modId));

const turnOn = async (modId: string, now: readonly string[]): Promise<void> => {
  const next = [...new Set([...now, ...withNeeds(modId)])];
  const rooms = roomsFor(next);
  if (rooms === null) {
    toast(msg('mods:rooms-full'));
    return;
  }
  await startWatch.begin(next);
  await saveOrder(next, rooms);
};

const setModOn = async (modId: string, on: boolean): Promise<void> => {
  const now = useProfilesStore.getState().active?.mods ?? [];
  useModsStore.setState(({ stops }) => ({ stops: Object.fromEntries(Object.entries(stops).filter(([id]) => id !== modId)) }));
  await (on ? turnOn : turnOff)(modId, now);
};

export { setModOn };
