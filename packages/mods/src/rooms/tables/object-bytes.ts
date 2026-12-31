/* @layer packages @kind logic */
import type { RoomPlace } from '../mod-room.type';
import type { ObjectBytes } from './game-room.type';
import { SECOND_KIND, THIRD_KIND } from './table-words.constants';

const objectBytes = (object: number, [x, y]: RoomPlace, size: number): ObjectBytes => {
  if (object < 0x100) return [(x << 2) | (size >> 2), (y << 2) | (size & 3), object];
  if (object < 0x200) return [SECOND_KIND | (x >> 4), ((x & 15) << 4) | (y >> 2), ((y & 3) << 6) | (object & 0x3f)];
  return [(x << 2) | (object & 3), (y << 2) | ((object >> 2) & 3), THIRD_KIND | ((object >> 4) & 7)];
};

export { objectBytes };
