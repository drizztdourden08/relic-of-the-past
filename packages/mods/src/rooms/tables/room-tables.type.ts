/* @layer packages @kind types */
import type { ModRoom } from '../mod-room.type';
import type { ENTRANCE_TABLES, ROOM_TABLES } from './room-tables.constants';

type EntranceTable = (typeof ENTRANCE_TABLES)[number];

type TableName = (typeof ROOM_TABLES)[number] | EntranceTable;

type RoomTables = Record<TableName, Uint8Array>;

interface PlacedRoom {
  number: number;
  room: ModRoom;
}

interface ChestInRoom {
  item: number;
  big: boolean;
}

interface UnseenPeople {
  number: number;
  types: readonly number[];
}

interface BuiltTables {
  tables: readonly { index: number; bytes: Uint8Array }[];
  rooms: number;
  firstEntrance: number;
  unseen: readonly UnseenPeople[];
}

export type { BuiltTables, ChestInRoom, EntranceTable, PlacedRoom, RoomTables, TableName, UnseenPeople };
