/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { LIFT, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';

const floorLift = (shade: Float32Array, { tiles, isRoof }: RoomLevels): number => {
  let sum = 0, pixels = 0;
  for (const [at, over] of shade.entries()) {
    const cell = Math.floor(at / ROOM_SIDE / TILE_PX) * ROOM_TILES + Math.floor((at % ROOM_SIDE) / TILE_PX);
    if (tiles[cell] === null || isRoof[cell] === 1) continue;
    sum += over;
    pixels += 1;
  }
  return pixels === 0 ? 1 : Math.min(LIFT.most, 1 / (1 - (LIFT.share * sum) / pixels));
};

export { floorLift };
