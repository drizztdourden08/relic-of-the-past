/* @layer packages @kind types */
import type { ModRoom, RoomPlace } from '../mod-room.type';
import type { ENTRANCE_TABLES, ROOM_TABLES } from './room-tables.constants';

type EntranceTable = (typeof ENTRANCE_TABLES)[number];

type TableName = (typeof ROOM_TABLES)[number] | EntranceTable;

type RoomTables = Record<TableName, Uint8Array>;

interface PlacedPerson {
  type: number;
  at: RoomPlace;
  below: boolean;
  code: number;
}

interface PlacedRoom {
  number: number;
  room: ModRoom;
  people?: readonly PlacedPerson[];
  items?: Readonly<Record<string, number>>;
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

export type { BuiltTables, ChestInRoom, EntranceTable, PlacedPerson, PlacedRoom, RoomTables, TableName, UnseenPeople };
