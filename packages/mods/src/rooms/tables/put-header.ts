/* @layer packages @kind logic */
import { appendTo } from './append-to';
import { pointTo } from './point-to';
import { HEADER } from './room-tables.constants';
import type { PlacedRoom, RoomTables } from './room-tables.type';
import { wordAt } from './word-at';

const putHeader = (tables: RoomTables, { number, room }: PlacedRoom, from: number): void => {
  const at = wordAt(tables.kDungeonRoomHeadersOffs, from * 2);
  const header = [...tables.kDungeonRoomHeaders.slice(at, at + HEADER.bytes)];
  const look = header[HEADER.look] ?? 0;
  if (room.dark !== undefined) header[HEADER.look] = room.dark ? look | HEADER.darkBit : look & ~HEADER.darkBit;
  if (room.like !== undefined) header.fill(0, HEADER.firstTag, HEADER.secondTag + 1);
  pointTo(tables, 'kDungeonRoomHeadersOffs', number, appendTo(tables, 'kDungeonRoomHeaders', header));
};

export { putHeader };
