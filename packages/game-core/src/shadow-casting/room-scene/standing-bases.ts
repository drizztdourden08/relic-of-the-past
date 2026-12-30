/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { IsPixel, StandingBase } from './room-scene.type';
import { BASE_DEPTH, ROOM_CELLS, ROOM_TILES } from './room-scene.constants';

const standingBases = (isStanding: Uint8Array, isFloor: IsPixel): StandingBase[] => {
  const bases: StandingBase[] = [];
  let open: StandingBase | null = null;
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const col = cell % ROOM_TILES, isFront = isStanding[cell] === 1 && isStanding[cell + ROOM_TILES] !== 1;
    const bottom = (Math.floor(cell / ROOM_TILES) + 1) * TILE_PX;
    if (col === 0) open = null;
    for (let x = col * TILE_PX; x < (col + 1) * TILE_PX; x += 1) {
      if (!isFront || isFloor(x, bottom - 1)) {
        open = null;
        continue;
      }
      if (!open) bases.push(open = { left: x, right: x, top: bottom - BASE_DEPTH, bottom });
      open.right = x + 1;
    }
  }
  return bases;
};

export { standingBases };
