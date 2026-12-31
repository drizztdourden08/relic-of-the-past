/* @layer packages @kind logic */
import type { GameRoom, ObjectBytes } from './game-room.type';
import { DOORS_FOLLOW, END_OF_LIST, LAYERS, OBJECT_BYTES } from './table-words.constants';
import { wordAt } from './word-at';

const readGameRoom = (data: Uint8Array, start: number): GameRoom => {
  let at = start + 2;
  const layers: ObjectBytes[][] = [];
  const doors: number[] = [];
  const next = (): number => {
    const word = wordAt(data, at);
    at += 2;
    return word;
  };
  while (layers.length < LAYERS) {
    const objects: ObjectBytes[] = [];
    while (wordAt(data, at) !== END_OF_LIST && wordAt(data, at) !== DOORS_FOLLOW) {
      objects.push([data[at] ?? 0, data[at + 1] ?? 0, data[at + 2] ?? 0]);
      at += OBJECT_BYTES;
    }
    layers.push(objects);
    if (next() === DOORS_FOLLOW) for (let door = next(); door !== END_OF_LIST; door = next()) doors.push(door);
  }
  return { floor: data[start] ?? 0, layout: data[start + 1] ?? 0, layers, doors };
};

export { readGameRoom };
