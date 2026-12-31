/* @layer packages @kind logic */
import { findDatAsset } from '@rotp/asset-extraction';
import { ENTRANCE_TABLES, ROOM_TABLES } from './room-tables.constants';
import type { RoomTables } from './room-tables.type';

const roomTablesOf = (dat: Uint8Array): RoomTables => Object.fromEntries([...ROOM_TABLES, ...ENTRANCE_TABLES].map((name) => {
  const table = findDatAsset(dat, name);
  if (table === undefined) throw new Error(`The game has no table ${name}.`);
  return [name, table.slice()];
})) as RoomTables;

export { roomTablesOf };
