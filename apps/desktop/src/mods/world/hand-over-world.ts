/* @layer renderer-app @kind logic */
import { getModule } from '@rotp/game-core';
import { roomsInPlay } from '@rotp/mods';
import { log } from '@app/log-bus';
import { giveRooms } from './give-rooms';
import { placeLines } from './place-lines';
import { placePeople } from './place-people';
import { placedNames } from './placed-names';
import { worldToGive } from './world-to-give';

const handOverWorld = (): void => {
  const module = getModule(), world = worldToGive.current;
  if (module === null || world === null) return;
  const { mods, taken, isSeed } = world;
  try {
    const lines = placeLines(module, mods);
    const people = placePeople(module, mods, lines);
    Object.assign(placedNames, { lines, people });
    giveRooms(module, { rooms: roomsInPlay({ mods, taken, isSeed, people }), taken });
  } catch (error) {
    log.app(`What the mods bring could not be placed: ${error instanceof Error ? error.message : String(error)}`, 'error');
  }
};

export { handOverWorld };
