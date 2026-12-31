/* @layer packages @kind logic */
import type { ObjectBytes } from './game-room.type';
import { DOORS_FOLLOW, END_OF_LIST, OBJECT_BYTES } from './table-words.constants';
import { wordAt } from './word-at';

const isEnd = (word: number): boolean => word === END_OF_LIST || word === DOORS_FOLLOW;

const objectsAt = (data: Uint8Array, start: number): { objects: ObjectBytes[]; end: number } => {
  const objects: ObjectBytes[] = [];
  let end = start;
  while (end < data.length && !isEnd(wordAt(data, end))) {
    const [first = 0, second = 0, third = 0] = data.subarray(end, end + OBJECT_BYTES);
    objects.push([first, second, third]);
    end += OBJECT_BYTES;
  }
  return { objects, end };
};

export { objectsAt };
