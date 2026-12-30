/* @layer bridge-wasm @kind logic */
import { isWhole } from './is-whole';
import { puddleInRoom } from './puddle-in-room';
import { BITS_PER_NUMBER, LIST_LENGTH, ROOM } from './puddles.constants';
import type { Land, PuddleInputs } from './puddles.type';

const puddlesOf = (land: Land): PuddleInputs => {
  const { home: [left, top], width, height } = land.standing, list = new Float32Array(LIST_LENGTH);
  const firstCol = Math.floor(left / ROOM.x), firstRow = Math.floor(top / ROOM.y);
  const cols = Math.ceil((left + width) / ROOM.x) - firstCol, rows = Math.ceil((top + height) / ROOM.y) - firstRow;
  for (let room = 0; room < cols * rows; room += 1) {
    const puddle = puddleInRoom(firstCol + (room % cols), firstRow + Math.floor(room / cols)), at = Math.floor(room / BITS_PER_NUMBER);
    if (puddle && isWhole(land, puddle)) list[at] = (list[at] ?? 0) + 2 ** (room % BITS_PER_NUMBER);
  }
  return { vectors: { u_puddleRooms: [firstCol, firstRow, cols, rows] }, lists: { u_puddles: list } };
};

export { puddlesOf };
