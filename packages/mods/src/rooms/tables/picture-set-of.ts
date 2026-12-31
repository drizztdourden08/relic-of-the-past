/* @layer packages @kind logic */
import { HEADER } from './room-tables.constants';
import type { RoomTables } from './room-tables.type';
import { wordAt } from './word-at';

const pictureSetOf = ({ kDungeonRoomHeaders: headers, kDungeonRoomHeadersOffs: starts }: RoomTables, room: number): number =>
  headers[wordAt(starts, room * 2) + HEADER.pictures] ?? 0;

export { pictureSetOf };
