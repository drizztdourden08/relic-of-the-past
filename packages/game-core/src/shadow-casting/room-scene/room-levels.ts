/* @layer bridge-wasm @kind logic */
import { joinedFloors } from './joined-floors';
import { openingCells } from './opening-cells';
import { roofTiles } from './roof-tiles';
import { roomGroups } from './room-groups';
import { LARGEST_STANDING, LOWER_FLOOR, ROOF_HEIGHT, ROOM_CELLS, STANDING_HEIGHT } from './room-scene.constants';
import type { RoomLevels, ShownTiles } from './room-scene.type';
import { wallDepths } from './wall-depths';

const roomLevels = ({ pictures, kinds, isLower }: ShownTiles): RoomLevels => {
  const isWall = Uint8Array.from(kinds, (kind) => (kind === 'wall' ? 1 : 0));
  const isStanding = Uint8Array.from(kinds, (kind) => (kind === 'standing' ? 1 : 0));
  for (const group of roomGroups((cell) => isWall[cell] === 1)) {
    if (group.length > LARGEST_STANDING) continue;
    for (const cell of group) {
      isWall[cell] = 0;
      isStanding[cell] = 1;
    }
  }
  const isRoof = roofTiles(pictures, wallDepths(isWall)), openings = openingCells(isRoof);
  for (const cell of openings.flat()) isRoof[cell] = 0;
  const lower = joinedFloors(kinds, isLower);
  const floorAt = (cell: number): number => (lower[cell] ? LOWER_FLOOR : 0);
  return {
    isRoof, isStanding, isWall, openings,
    tiles: Array.from({ length: ROOM_CELLS }, (_, cell) => {
      if (isWall[cell]) return isRoof[cell] ? ROOF_HEIGHT : null;
      if (kinds[cell] === 'black') return null;
      return floorAt(cell) + (isStanding[cell] ? STANDING_HEIGHT : 0);
    }),
  };
};

export { roomLevels };
