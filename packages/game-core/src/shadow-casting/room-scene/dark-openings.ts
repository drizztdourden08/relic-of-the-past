/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import { deepOpening } from './deep-opening';
import { DARKEST_FLOOR, DOOR_NEAR, ROOM_TILES } from './room-scene.constants';
import type { ColorAt, RoomLevels, TilePixel } from './room-scene.type';

const darkOpenings = (levels: RoomLevels, lights: readonly RoomLight[], colorAt: ColorAt): TilePixel[] => levels.openings.flatMap((group) => {
  const [first = 0] = group, x = (first % ROOM_TILES) * TILE_PX, y = Math.floor(first / ROOM_TILES) * TILE_PX;
  const isDoor = lights.some((light) => light.kind === 'door' && Math.abs(light.x - x) < DOOR_NEAR && Math.abs(light.y - y) < DOOR_NEAR);
  return isDoor || Math.max(...colorAt(x, y)) >= DARKEST_FLOOR ? [] : deepOpening(group, levels, colorAt);
});

export { darkOpenings };
