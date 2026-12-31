/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { getModule } from '@rotp/game-core';
import { roomsInPlay } from '@rotp/mods';
import { log } from '@app/log-bus';
import { useModsStore } from '@app/stores/mods-store';
import { giveRooms } from './give-rooms';

const giveProfileRooms = (): void => {
  const module = getModule();
  const { active } = useProfilesStore.getState();
  if (module === null || active === null) return;
  const { found, asked } = useModsStore.getState();
  const mods = (asked?.ids ?? []).flatMap((id) => found.flatMap((one) => (one.ok && one.id === id ? [one.mod] : [])));
  const taken = active.modRooms ?? {};
  try {
    giveRooms(module, { rooms: roomsInPlay({ mods, taken, isSeed: active.randomizer !== undefined }), taken });
  } catch (error) {
    log.app(`The rooms of the mods could not be placed: ${error instanceof Error ? error.message : String(error)}`, 'error');
  }
};

export { giveProfileRooms };
