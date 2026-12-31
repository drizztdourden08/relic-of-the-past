/* @layer packages @kind logic */
import type { RoomPlace } from '../mod-room.type';
import type { ObjectBytes } from './game-room.type';
import { SECOND_KIND, THIRD_KIND } from './table-words.constants';

const objectOfBytes = ([a, b, c]: ObjectBytes): { object: number; at: RoomPlace } => {
  if ((a & SECOND_KIND) === SECOND_KIND) return { object: 0x100 | (c & 0x3f), at: [((a & 3) << 4) | (b >> 4), ((b & 15) << 2) | (c >> 6)] };
  const at: RoomPlace = [a >> 2, b >> 2];
  return c >= THIRD_KIND ? { object: 0xf80 | ((c & 7) << 4) | ((b & 3) << 2) | (a & 3), at } : { object: c, at };
};

export { objectOfBytes };
