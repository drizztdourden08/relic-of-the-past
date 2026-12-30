/* @layer shared-logic @kind logic */
import { FOOT, ROOMS_IN_ROW, ROOM_PLACES, ROOM_PX, TILE_PX } from './room-places.constants';
import type { RoomPlace, RoomSpot, TilePart } from './room-places.type';

interface Tile {
  x: number;
  y: number;
}

const tileUnder = ({ roomIndex, linkX, linkY }: RoomSpot): Tile | null => {
  if (linkX === undefined || linkY === undefined) return null;
  const [x, y] = [linkX + FOOT.x, linkY + FOOT.y];
  const room = Math.floor(y / ROOM_PX) * ROOMS_IN_ROW + Math.floor(x / ROOM_PX);
  return room === roomIndex ? { x: Math.floor((x % ROOM_PX) / TILE_PX), y: Math.floor((y % ROOM_PX) / TILE_PX) } : null;
};

const isIn = ([left, top, right, bottom]: TilePart, { x, y }: Tile): boolean => x >= left && x < right && y >= top && y < bottom;

const placeInRoom = (spot: RoomSpot): string | null => {
  const places = ROOM_PLACES[spot.roomIndex] ?? [];
  const [only] = places;
  if (only !== undefined && places.length === 1) return only.screenId;
  const tile = tileUnder(spot);
  if (tile === null) return null;
  const holds = ({ part, door }: RoomPlace): boolean => (part === undefined || isIn(part, tile)) && (door === undefined || door === spot.doorArea);
  return places.find(holds)?.screenId ?? null;
};

export { placeInRoom };
