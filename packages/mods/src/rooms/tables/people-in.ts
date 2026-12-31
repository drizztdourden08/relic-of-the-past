/* @layer packages @kind logic */
import { END_OF_PEOPLE, PERSON_BYTES } from './room-tables.constants';
import type { RoomTables } from './room-tables.type';
import { wordAt } from './word-at';

const peopleIn = ({ kDungeonSprites: people, kDungeonSpriteOffs: starts }: RoomTables, room: number): number[] => {
  const types: number[] = [];
  for (let at = wordAt(starts, room * 2) + 1; at < people.length && people[at] !== END_OF_PEOPLE; at += PERSON_BYTES) types.push(people[at + 2] ?? 0);
  return types;
};

export { peopleIn };
