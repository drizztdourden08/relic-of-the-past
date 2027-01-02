/* @layer packages @kind logic */
import type { ModRoom, RoomPlace } from '../../rooms/mod-room.type';
import { START_ROOMS } from '../../rooms/start-rooms.constants';

const floorOf = (room: number): readonly number[] | null => {
  const [, , floor] = START_ROOMS.map((one) => one.split(' ')).find(([number = '']) => Number.parseInt(number, 16) === room) ?? [];
  return floor?.split(',').map(Number) ?? null;
};

const offFloor = ({ like, bare, people = [], chests }: ModRoom): { path: string; at: RoomPlace }[] => {
  const floor = like === undefined || bare ? null : floorOf(like);
  if (floor === null) return [];
  const [left = 0, top = 0, right = 0, bottom = 0] = floor;
  const isOff = ([x, y]: RoomPlace): boolean => x < left || y < top || x > right || y > bottom;
  const placesOf = (list: string, things: readonly { at: RoomPlace }[]): { path: string; at: RoomPlace }[] =>
    things.flatMap(({ at }, index) => (isOff(at) ? [{ path: `${list}.${index}`, at }] : []));
  return [...placesOf('people', people), ...placesOf('chests', chests)];
};

export { offFloor };
