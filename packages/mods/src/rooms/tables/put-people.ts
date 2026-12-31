/* @layer packages @kind logic */
import type { ModRoom } from '../mod-room.type';
import { appendTo } from './append-to';
import { pointTo } from './point-to';
import { PEOPLE_BELOW } from './room-tables.constants';
import type { RoomTables } from './room-tables.type';

const putPeople = (tables: RoomTables, number: number, people: NonNullable<ModRoom['people']>): void => {
  const rows = people.flatMap(({ type, at: [x, y], below }) => [(y >> 1) | (below ? PEOPLE_BELOW : 0), x >> 1, type]);
  pointTo(tables, 'kDungeonSpriteOffs', number, appendTo(tables, 'kDungeonSprites', [0, ...rows, 0xff]));
};

export { putPeople };
