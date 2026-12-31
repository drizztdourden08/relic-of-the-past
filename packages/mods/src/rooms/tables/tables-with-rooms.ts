/* @layer packages @kind logic */
import { datAssetNames } from '@rotp/asset-extraction';
import { addEntrances } from './add-entrances';
import { entranceCount } from './entrance-count';
import { entranceOf } from './entrance-of';
import { putEntrance } from './put-entrance';
import { putRoom } from './put-room';
import { roomBits } from './room-bits';
import { roomTablesOf } from './room-tables-of';
import type { BuiltTables, PlacedRoom } from './room-tables.type';

const tablesWithRooms = (dat: Uint8Array, rooms: readonly PlacedRoom[]): BuiltTables => {
  const tables = roomTablesOf(dat);
  const game = roomTablesOf(dat);
  const own = entranceCount(tables);
  addEntrances(tables);
  const unseen = rooms.map((placed) => {
    const { number, room: { like, door } } = placed;
    const without = putRoom(tables, placed, game);
    if (like === undefined) return without;
    const entrance = entranceOf(own, number);
    putEntrance(tables, { entrance, number, like });
    if (door !== undefined) tables.kOverworld_Entrance_Id[door] = entrance;
    return without;
  }).filter(({ types }) => types.length > 0);
  const names = datAssetNames(dat) ?? [];
  return { tables: Object.entries(tables).map(([name, bytes]) => ({ index: names.indexOf(name), bytes })), firstEntrance: own, unseen, rooms: roomBits(rooms.filter(({ room }) => room.like !== undefined).map(({ number }) => number)) };
};

export { tablesWithRooms };
