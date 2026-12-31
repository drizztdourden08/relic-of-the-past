/* @layer renderer-app @kind logic */
import { getModule } from '@rotp/game-core';
import { roomsInPlay } from '@rotp/mods';
import { log } from '@app/log-bus';
import { giveRooms } from './give-rooms';
import { placeLines } from './place-lines';
import { placeNamed } from './place-named';
import { placeTables } from './place-tables';
import { placedNames } from './placed-names';
import { worldToGive } from './world-to-give';

const handOverWorld = (): void => {
  const module = getModule(), world = worldToGive.current;
  if (module === null || world === null) return;
  const { mods, taken, isSeed } = world;
  try {
    placeTables(module, { mods, isSeed });
    const lines = placeLines(module, mods);
    const named = placeNamed(module, mods, lines);
    Object.assign(placedNames, { lines, ...named });
    giveRooms(module, { rooms: roomsInPlay({ mods, taken, isSeed, ...named }), taken });
  } catch (error) {
    log.app(`What the mods bring could not be placed: ${error instanceof Error ? error.message : String(error)}`, 'error');
  }
};

export { handOverWorld };
