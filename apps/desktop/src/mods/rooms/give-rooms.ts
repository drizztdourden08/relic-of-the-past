/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { entranceOf, roomBits, tablesWithRooms } from '@rotp/mods';
import { ASSETS, NO_ROOMS } from './give-rooms.constants';
import type { GivenRooms } from './give-rooms.type';
import { heldTables } from './held-tables';

const setTable = (module: EmscriptenModule, index: number, bytes: Uint8Array): void => {
  module.ccall('WasmSetModTable', 'number', ['number', 'array', 'number'], [index, bytes, bytes.length]);
};

const giveRooms = (module: EmscriptenModule, { rooms, taken }: GivenRooms): void => {
  const numbers = Object.values(taken);
  if (rooms.length === 0 && numbers.length === 0 && heldTables.indexes.length === 0) return;
  heldTables.indexes.forEach((index) => { setTable(module, index, new Uint8Array()); });
  const { tables, rooms: bits, firstEntrance } = rooms.length === 0 ? NO_ROOMS : tablesWithRooms(module.FS.readFile(ASSETS), rooms);
  tables.forEach(({ index, bytes }) => { setTable(module, index, bytes); });
  const inPlay = new Set(rooms.map(({ number }) => number));
  heldTables.indexes = tables.map(({ index }) => index);
  heldTables.entrances = Object.fromEntries(Object.entries(taken).filter(([, number]) => inPlay.has(number)).map(([key, number]) => [key, entranceOf(firstEntrance, number)]));
  module.ccall('WasmSetModRooms', null, ['number', 'number'], [bits, roomBits(numbers)]);
};

export { giveRooms };
