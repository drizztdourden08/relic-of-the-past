/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { markFeet } from '../height-scene';
import type { RoomLevels } from './room-scene.type';
import { ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const markStandingFeet = (feet: Uint8Array, { isStanding, isWall }: RoomLevels): void => {
  for (const [cell, stands] of isStanding.entries()) {
    const below = cell + ROOM_TILES;
    if (stands === 0 || isStanding[below] !== 0 || isWall[below] !== 0) continue;
    const left = (cell % ROOM_TILES) * TILE_PX, bottom = (Math.floor(cell / ROOM_TILES) + 1) * TILE_PX - 1;
    for (let x = left; x < left + TILE_PX; x += 1) markFeet(feet, ROOM_SIDE, { x, bottom });
  }
};

export { markStandingFeet };
