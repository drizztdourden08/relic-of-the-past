/* @layer renderer-app @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { roomBits, tablesWithRooms } from '@rotp/mods';
import { heldTables } from './held-tables';
import type { GivenRooms } from './give-rooms.type';

const ASSETS = '/zelda3_assets.dat';

const setTable = (module: EmscriptenModule, index: number, bytes: Uint8Array): void => {
  module.ccall('WasmSetModTable', 'number', ['number', 'array', 'number'], [index, bytes, bytes.length]);
};

const giveRooms = (module: EmscriptenModule, { rooms, taken }: GivenRooms): void => {
  heldTables.indexes.forEach((index) => { setTable(module, index, new Uint8Array()); });
  heldTables.indexes = [];
  if (rooms.length === 0 && taken.length === 0) return;
  const built = rooms.length === 0 ? { tables: [], rooms: 0 } : tablesWithRooms(module.FS.readFile(ASSETS), rooms);
  built.tables.forEach(({ index, bytes }) => { setTable(module, index, bytes); });
  heldTables.indexes = built.tables.map(({ index }) => index);
  module.ccall('WasmSetModRooms', null, ['number', 'number'], [built.rooms, roomBits(taken)]);
};

export { giveRooms };
