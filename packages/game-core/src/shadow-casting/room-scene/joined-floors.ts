/* @layer bridge-wasm @kind logic */
import { floorParts } from './floor-parts';
import { floorToJoin } from './floor-to-join';
import { ROOM_CELLS } from './room-scene.constants';
import type { GroundKind } from './room-scene.type';

const joinedFloors = (kinds: readonly GroundKind[], isLower: Uint8Array): Uint8Array => {
  const parts = floorParts(kinds, isLower);
  const partOf = new Int16Array(ROOM_CELLS).fill(-1);
  for (const [part, cells] of parts.entries()) for (const cell of cells) partOf[cell] = part;
  const joined = isLower.slice();
  for (const [part, cells] of parts.entries()) {
    const first = floorToJoin(parts, partOf, part)?.[0];
    if (first === undefined) continue;
    const level = joined[first] ?? 0;
    for (const cell of cells) joined[cell] = level;
  }
  return joined;
};

export { joinedFloors };
