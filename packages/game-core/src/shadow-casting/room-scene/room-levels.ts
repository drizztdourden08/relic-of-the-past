/* @layer bridge-wasm @kind logic */
import { roofTiles } from './roof-tiles';
import { roomGroups } from './room-groups';
import { LARGEST_THING, LOWER_FLOOR, ROOF_HEIGHT, ROOM_CELLS, THING_HEIGHT, THING_NATURES, WALL_NATURES } from './room-scene.constants';
import type { RoomLevels, ShownTiles } from './room-scene.type';
import { wallDepths } from './wall-depths';

const roomLevels = ({ words, natures, isLower }: ShownTiles): RoomLevels => {
  const isWall = Uint8Array.from(natures, (nature) => (WALL_NATURES.has(nature) ? 1 : 0));
  const isThing = Uint8Array.from(natures, (nature) => (THING_NATURES.has(nature) ? 1 : 0));
  for (const group of roomGroups((cell) => isWall[cell] === 1)) {
    if (group.length > LARGEST_THING) continue;
    for (const cell of group) {
      isWall[cell] = 0;
      isThing[cell] = 1;
    }
  }
  const isRoof = roofTiles(words, wallDepths(isWall));
  const floorAt = (cell: number): number => (isLower[cell] ? LOWER_FLOOR : 0);
  return {
    isRoof,
    tiles: Array.from({ length: ROOM_CELLS }, (_, cell) => {
      if (isWall[cell]) return isRoof[cell] ? ROOF_HEIGHT : null;
      return floorAt(cell) + (isThing[cell] ? THING_HEIGHT : 0);
    }),
  };
};

export { roomLevels };
