/* @layer packages @kind logic */
import { GAME_ROOMS } from '../mod-rooms.constants';
import { peopleIn } from './people-in';
import type { PeoplePictures } from './people-pictures.type';
import { pictureSetOf } from './picture-set-of';
import type { RoomTables } from './room-tables.type';

const allRooms = Array.from({ length: GAME_ROOMS }, (_, room) => room);

const peoplePictures = (game: RoomTables, types: readonly number[], own: number): PeoplePictures => {
  const setsWith = (type: number): number[] => allRooms.filter((room) => peopleIn(game, room).includes(type)).map((room) => pictureSetOf(game, room));
  const known = [...new Set(types)].map((type) => ({ type, sets: new Set(setsWith(type)) })).filter(({ sets }) => sets.size > 0);
  const showsHow = (set: number): number => known.filter(({ sets }) => sets.has(set)).length;
  const sets = [own, ...known.flatMap(({ sets: found }) => [...found])];
  const set = sets.reduce((best, one) => (showsHow(one) > showsHow(best) ? one : best), own);
  const shown = new Set(known.filter(({ sets: found }) => found.has(set)).map(({ type }) => type));
  return { set, unseen: [...new Set(types)].filter((type) => !shown.has(type)) };
};

export { peoplePictures };
