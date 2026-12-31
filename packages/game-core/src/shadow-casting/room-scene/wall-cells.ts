/* @layer bridge-wasm @kind logic */
import { roomGroups } from './room-groups';
import { LARGEST_STANDING } from './room-scene.constants';
import type { GroundKind, RoomLevels } from './room-scene.type';

const wallCells = (kinds: readonly GroundKind[], isRail: (cell: number) => boolean): Pick<RoomLevels, 'isWall' | 'isStanding'> => {
  const isWall = Uint8Array.from(kinds, (kind, cell) => (kind === 'wall' && !isRail(cell) ? 1 : 0));
  const isStanding = Uint8Array.from(kinds, (kind) => (kind === 'standing' ? 1 : 0));
  for (const cell of roomGroups((at) => isWall[at] === 1).filter((group) => group.length <= LARGEST_STANDING).flat()) {
    isWall[cell] = 0;
    isStanding[cell] = 1;
  }
  return { isWall, isStanding };
};

export { wallCells };
