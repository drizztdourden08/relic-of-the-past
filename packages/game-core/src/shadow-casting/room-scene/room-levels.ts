/* @layer bridge-wasm @kind logic */
import { joinedFloors } from './joined-floors';
import { ledgeCells } from './ledge-cells';
import { ledgeRims } from './ledge-rims';
import { nearestFloor } from './nearest-floor';
import { roofTiles } from './roof-tiles';
import { roomGroups } from './room-groups';
import { LARGEST_STANDING, LOWER_FLOOR, ROOF_HEIGHT, ROOM_CELLS, STANDING_HEIGHT } from './room-scene.constants';
import type { RoomFloors, RoomLevels, ShownTiles } from './room-scene.type';
import { wallDepths } from './wall-depths';
import { withoutThinRails } from './without-thin-rails';

const roomLevels = ({ pictures, kinds, isLower, covered, isBasin }: ShownTiles, known: RoomFloors | null): RoomLevels => {
  const floors = known && withoutThinRails(known, covered);
  const isRail = (cell: number): boolean => floors?.isRail[cell] === true;
  const isWall = Uint8Array.from(kinds, (kind, cell) => (kind === 'wall' && !isRail(cell) ? 1 : 0));
  const isStanding = Uint8Array.from(kinds, (kind) => (kind === 'standing' ? 1 : 0));
  for (const group of roomGroups((cell) => isWall[cell] === 1)) {
    if (group.length > LARGEST_STANDING) continue;
    for (const cell of group) {
      isWall[cell] = 0;
      isStanding[cell] = 1;
    }
  }
  const isRoof = roofTiles(pictures, wallDepths(isWall));
  const lower = joinedFloors(kinds, isLower);
  const floorAt = (cell: number): number | null => {
    if (!floors) return lower[cell] ? LOWER_FLOOR : 0;
    if (floors.isStair[cell] && isStanding[cell] !== 1) return null;
    return floors.shown[cell] ?? nearestFloor(floors, cell);
  };
  const levels: RoomLevels = {
    isRoof, isStanding, isWall, isBasin, below: floors?.below ?? [], ledges: [],
    tiles: Array.from({ length: ROOM_CELLS }, (_, cell) => {
      if (isWall[cell]) return isRoof[cell] ? ROOF_HEIGHT : null;
      if (kinds[cell] === 'black') return null;
      const floor = floorAt(cell);
      return floor === null ? null : floor + (isStanding[cell] ? STANDING_HEIGHT : 0);
    }),
  };
  const ledges = floors ? ledgeCells(levels) : [], rims = ledgeRims(ledges, levels);
  for (const { cell } of ledges) levels.tiles[cell] = 'cliff';
  for (const [cell, high] of rims) levels.tiles[cell] = high;
  return { ...levels, ledges };
};

export { roomLevels };
