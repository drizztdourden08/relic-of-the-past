/* @layer bridge-wasm @kind logic */
import { floorParts } from './floor-parts';
import { ROOM_CELLS, WIDEST_STAIR } from './room-scene.constants';
import type { GroundKind } from './room-scene.type';
import { widestBorder } from './widest-border';

const joinedFloors = (kinds: readonly GroundKind[], isLower: Uint8Array): Uint8Array => {
  const parts = floorParts(kinds, isLower);
  const partOf = new Int16Array(ROOM_CELLS).fill(-1);
  for (const [part, cells] of parts.entries()) for (const cell of cells) partOf[cell] = part;
  const joined = isLower.slice();
  for (const [part, cells] of parts.entries()) {
    const border = widestBorder(cells, partOf, part);
    const isStair = border !== null && border.length <= WIDEST_STAIR && border.length * 2 <= cells.length;
    const first = border && !isStair ? parts[border.part]?.[0] : undefined;
    if (first === undefined) continue;
    for (const cell of cells) joined[cell] = joined[first] ?? 0;
  }
  return joined;
};

export { joinedFloors };
