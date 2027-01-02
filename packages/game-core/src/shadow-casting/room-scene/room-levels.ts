/* @layer bridge-wasm @kind logic */
import { drawnFloors } from './drawn-floors';
import { enclosedLedges } from './enclosed-ledges';
import { joinedFloors } from './joined-floors';
import { ledgeCells } from './ledge-cells';
import { ledgeRims } from './ledge-rims';
import { nearestFloor } from './nearest-floor';
import { standLowWalls } from './low-walls';
import { openingCells } from './opening-cells';
import { roofTiles } from './roof-tiles';
import { LOWER_FLOOR, ROOF_HEIGHT, ROOM_CELLS, STANDING_HEIGHT } from './room-scene.constants';
import type { RoomFloors, RoomLevels, ShownTiles } from './room-scene.type';
import { wallCells } from './wall-cells';
import { wallDepths } from './wall-depths';
import { withoutThinRails } from './without-thin-rails';

const roomLevels = ({ pictures, kinds, isLower, covered, isBasin }: ShownTiles, known: RoomFloors | null): RoomLevels => {
  const floors = known && withoutThinRails(known, covered);
  const isRail = (cell: number): boolean => known?.isRail[cell] === true;
  const { isWall, isStanding } = wallCells(kinds, isRail);
  const lower = joinedFloors(kinds, isLower);
  const floorAt = (cell: number): number | null => {
    if (!floors) return lower[cell] ? LOWER_FLOOR : 0;
    if (floors.isStair[cell] && isStanding[cell] !== 1) return null;
    return floors.shown[cell] ?? nearestFloor(floors, cell);
  };
  const isWalked = (cell: number): boolean => kinds[cell] !== 'black' && (!floors || typeof floors.shown[cell] === 'number');
  const walkedAt = (cell: number): number | null => (isWalked(cell) ? floorAt(cell) : null);
  standLowWalls({ isWall, isStanding }, walkedAt);
  const isRoof = roofTiles(pictures, wallDepths(isWall)), openings = openingCells(isRoof);
  for (const cell of openings.flat()) isRoof[cell] = 0;
  const levels: RoomLevels = {
    isRoof, isStanding, isWall, isBasin, openings, below: floors?.below ?? [], ledges: [],
    tiles: Array.from({ length: ROOM_CELLS }, (_, cell) => {
      if (isWall[cell]) return isRoof[cell] ? ROOF_HEIGHT : null;
      if (kinds[cell] === 'black') return null;
      const floor = floorAt(cell);
      return floor === null ? null : floor + (isStanding[cell] ? STANDING_HEIGHT : 0);
    }),
  };
  const seen = floors ? ledgeCells(levels) : [], drawn = new Map(drawnFloors(seen, levels, pictures).map(({ cell, low }) => [cell, low]));
  for (const [cell, low] of drawn) levels.tiles[cell] = low;
  const ledges = seen.filter(({ cell }) => !drawn.has(cell)), rims = ledgeRims(ledges, levels);
  for (const { cell } of ledges) levels.tiles[cell] = 'cliff';
  for (const [cell, high] of rims) levels.tiles[cell] = high;
  for (const { cell, high } of enclosedLedges(ledges, levels.tiles)) levels.tiles[cell] = high;
  return { ...levels, ledges };
};

export { roomLevels };
