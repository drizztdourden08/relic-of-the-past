/* @layer packages @kind logic */
import { appendTo } from './append-to';
import { chestsOf } from './chests-of';
import { composeRoom } from './compose-room';
import { pointTo } from './point-to';
import { putChests } from './put-chests';
import { putHeader } from './put-header';
import { putPeople } from './put-people';
import { readGameRoom } from './read-game-room';
import { roomBytes } from './room-bytes';
import type { PlacedRoom, RoomTables } from './room-tables.type';
import { wordAt } from './word-at';

const putRoom = (tables: RoomTables, placed: PlacedRoom): void => {
  const { number, room } = placed;
  const from = room.like ?? number;
  const game = readGameRoom(tables.kDungeonRoom, wordAt(tables.kDungeonRoomOffs, from * 2));
  const composed = composeRoom(game, room, chestsOf(tables.kDungeonRoomChests, from));
  const { bytes, doorsAt } = roomBytes(composed.room);
  const at = appendTo(tables, 'kDungeonRoom', bytes);
  pointTo(tables, 'kDungeonRoomOffs', number, at);
  pointTo(tables, 'kDungeonRoomDoorOffs', number, at + doorsAt);
  putHeader(tables, placed, from);
  putChests(tables, number, composed.chests);
  if (room.like !== undefined || room.people !== undefined) putPeople(tables, number, room.people ?? []);
  if (room.like === undefined) return;
  pointTo(tables, 'kDungeonSecrets', number, appendTo(tables, 'kDungeonSecrets', [0xff, 0xff]));
  appendTo(tables, 'kDungeonPitsHurtPlayer', [number & 0xff, number >> 8]);
};

export { putRoom };
