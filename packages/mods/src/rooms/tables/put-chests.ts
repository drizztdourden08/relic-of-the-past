/* @layer packages @kind logic */
import { ROOM_LIMITS } from '../mod-rooms.constants';
import { appendTo } from './append-to';
import { CHEST } from './room-tables.constants';
import type { ChestInRoom, RoomTables } from './room-tables.type';
import { wordAt } from './word-at';

const putChests = (tables: RoomTables, room: number, chests: readonly ChestInRoom[]): void => {
  if (chests.length > ROOM_LIMITS.chests) throw new Error(`Room ${room} has more than ${ROOM_LIMITS.chests} chests.`);
  const { kDungeonRoomChests: table } = tables;
  const rows = Array.from({ length: table.length / CHEST.bytes }, (_, row) => table.subarray(row * CHEST.bytes, (row + 1) * CHEST.bytes));
  tables.kDungeonRoomChests = Uint8Array.from(rows.filter((row) => (wordAt(row, 0) & ~CHEST.bigBit) !== room).flatMap((row) => [...row]));
  appendTo(tables, 'kDungeonRoomChests', chests.flatMap(({ item, big }) => {
    const word = room | (big ? CHEST.bigBit : 0);
    return [word & 0xff, word >> 8, item];
  }));
};

export { putChests };
