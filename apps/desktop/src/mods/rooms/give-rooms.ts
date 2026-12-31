/* @layer renderer-app @kind logic */
import { lightRooms } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { entranceOf, roomBits, tablesWithRooms } from '@rotp/mods';
import { log } from '@app/log-bus';
import { ASSETS, NO_ROOMS, NOTHING_GIVEN } from './give-rooms.constants';
import type { GivenRooms } from './give-rooms.type';
import { heldTables } from './held-tables';
import { lightRoomsOf } from './light-rooms-of';
import { unseenText } from './unseen-text';

const setTable = (module: EmscriptenModule, index: number, bytes: Uint8Array): void => {
  module.ccall('WasmSetModTable', 'number', ['number', 'array', 'number'], [index, bytes, bytes.length]);
};

const giveRooms = (module: EmscriptenModule, { rooms, taken }: GivenRooms): void => {
  if (heldTables.module !== module) {
    Object.assign(heldTables, { module, given: NOTHING_GIVEN, indexes: [], entrances: {} });
    lightRooms.added = new Map();
  }
  const given = JSON.stringify({ rooms, taken });
  if (given === heldTables.given) return;
  const { tables, rooms: bits, firstEntrance, unseen } = rooms.length === 0 ? NO_ROOMS : tablesWithRooms(module.FS.readFile(ASSETS), rooms);
  heldTables.indexes.forEach((index) => { setTable(module, index, new Uint8Array()); });
  tables.forEach(({ index, bytes }) => { setTable(module, index, bytes); });
  module.ccall('WasmSetModRooms', null, ['number', 'number'], [bits, roomBits(Object.values(taken))]);
  lightRooms.added = lightRoomsOf(rooms);
  unseen.forEach((people) => { log.app(unseenText(people), 'warn'); });
  const inPlay = new Set(rooms.map(({ number }) => number));
  const entrances = Object.entries(taken).filter(([, number]) => inPlay.has(number)).map(([key, number]): [string, number] => [key, entranceOf(firstEntrance, number)]);
  Object.assign(heldTables, { given, indexes: tables.map(({ index }) => index), entrances: Object.fromEntries(entrances) });
};

export { giveRooms };
