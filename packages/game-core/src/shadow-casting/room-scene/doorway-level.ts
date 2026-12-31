/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import { FLOOR_BEFORE, ROOM_TILES, WAYS } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const doorwayLevel = ({ x, y, faces }: RoomLight, { tiles, isRoof, isStanding }: RoomLevels): number => {
  const [, down] = WAYS.get(faces) ?? [0, 0];
  const cells = Array.from({ length: Math.ceil(FLOOR_BEFORE.to / TILE_PX) }, (_, step) => Math.floor(y / TILE_PX + down * step) * ROOM_TILES + Math.floor(x / TILE_PX));
  const level = cells.filter((cell) => isRoof[cell] !== 1 && isStanding[cell] !== 1).map((cell) => tiles[cell]).find((tile) => typeof tile === 'number');
  return typeof level === 'number' ? level : 0;
};

export { doorwayLevel };
