/* @layer bridge-wasm @kind logic */
import { roomGroups } from './room-groups';
import type { GroundKind } from './room-scene.type';

const floorParts = (kinds: readonly GroundKind[], isLower: Uint8Array): number[][] => {
  const isFloor = (cell: number): boolean => kinds[cell] === 'floor' || kinds[cell] === 'standing';
  return [0, 1]
    .flatMap((low) => roomGroups((cell) => isFloor(cell) && isLower[cell] === low))
    .sort((one, other) => other.length - one.length);
};

export { floorParts };
