/* @layer renderer-app @kind logic */
import { getModule } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { giveRooms } from './give-rooms';
import { roomsToGive } from './rooms-to-give';

const handOverRooms = (): void => {
  const module = getModule();
  if (module === null || roomsToGive.current === null) return;
  try {
    giveRooms(module, roomsToGive.current);
  } catch (error) {
    log.app(`The rooms of the mods could not be placed: ${error instanceof Error ? error.message : String(error)}`, 'error');
  }
};

export { handOverRooms };
