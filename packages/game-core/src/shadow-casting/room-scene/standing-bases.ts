/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { FloorBeside, StandingBase } from './room-scene.type';
import { BASE_DEPTH, ROOM_CELLS, ROOM_TILES } from './room-scene.constants';
import { thingBottom } from './thing-bottom';

const standingBases = (isStanding: Uint8Array, floor: FloorBeside): StandingBase[] => {
  const bases: StandingBase[] = [], bottomAt = thingBottom(isStanding, floor);
  let open: StandingBase | null = null;
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const col = cell % ROOM_TILES;
    if (col === 0) open = null;
    for (let x = col * TILE_PX; x < (col + 1) * TILE_PX; x += 1) {
      const bottom = bottomAt(cell, x);
      if (bottom === null) {
        open = null;
        continue;
      }
      const base: StandingBase = open?.bottom === bottom ? open : { left: x, right: x, top: bottom - BASE_DEPTH, bottom };
      if (base !== open) bases.push(base);
      base.right = x + 1;
      open = base;
    }
  }
  return bases;
};

export { standingBases };
