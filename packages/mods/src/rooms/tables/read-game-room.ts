/* @layer packages @kind logic */
import type { GameRoom } from './game-room.type';
import { objectsAt } from './objects-at';
import { DOORS_FOLLOW, END_OF_LIST, LAYERS } from './table-words.constants';
import { wordAt } from './word-at';

const readGameRoom = (data: Uint8Array, start: number): GameRoom => {
  const [floor = 0, layout = 0] = data.subarray(start, start + 2);
  let at = start + 2;
  const doors: number[] = [];
  const next = (): number => {
    const word = wordAt(data, at);
    at += 2;
    return word;
  };
  const layers = Array.from({ length: LAYERS }, () => {
    const { objects, end } = objectsAt(data, at);
    at = end;
    if (next() === DOORS_FOLLOW) for (let door = next(); door !== END_OF_LIST; door = next()) doors.push(door);
    return objects;
  });
  return { floor, layout, layers, doors };
};

export { readGameRoom };
