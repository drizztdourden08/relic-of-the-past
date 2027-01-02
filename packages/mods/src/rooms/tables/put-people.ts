/* @layer packages @kind logic */
import { appendTo } from './append-to';
import { pointTo } from './point-to';
import { PEOPLE_BELOW } from './room-tables.constants';
import type { PlacedPerson, RoomTables } from './room-tables.type';

const rowOf = ({ type, at: [x, y], below, code }: PlacedPerson): number[] =>
  [(y >> 1) | ((code & 0x18) << 2) | (below ? PEOPLE_BELOW : 0), (x >> 1) | ((code & 7) << 5), type];

const putPeople = (tables: RoomTables, number: number, people: readonly PlacedPerson[]): void => {
  pointTo(tables, 'kDungeonSpriteOffs', number, appendTo(tables, 'kDungeonSprites', [0, ...people.flatMap(rowOf), 0xff]));
};

export { putPeople };
