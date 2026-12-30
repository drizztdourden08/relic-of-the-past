/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { FloorBeside, StandingBase } from './room-scene.type';
import { BASE_DEPTH, ROOM_CELLS, ROOM_TILES } from './room-scene.constants';

const standingBases = (isStanding: Uint8Array, { isFloor, isOpen }: FloorBeside): StandingBase[] => {
  const bases: StandingBase[] = [];
  const bottomOf = (x: number, below: number): number | null => {
    let bottom = below;
    while (isOpen(x, bottom - 1)) bottom -= 1;
    return isFloor(x, bottom - 1) ? null : bottom;
  };
  const isThing = (x: number, y: number): boolean => isStanding[Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX)] === 1;
  let open: StandingBase | null = null;
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const col = cell % ROOM_TILES, isFront = isStanding[cell] === 1 && isStanding[cell + ROOM_TILES] !== 1;
    const below = (Math.floor(cell / ROOM_TILES) + 1) * TILE_PX;
    if (col === 0) open = null;
    for (let x = col * TILE_PX; x < (col + 1) * TILE_PX; x += 1) {
      const bottom = isFront ? bottomOf(x, below) : null;
      if (bottom === null || !isThing(x, bottom - 1)) {
        open = null;
        continue;
      }
      const base: StandingBase = open && open.bottom === bottom ? open : { left: x, right: x, top: bottom - BASE_DEPTH, bottom };
      if (base !== open) bases.push(base);
      base.right = x + 1;
      open = base;
    }
  }
  return bases;
};

export { standingBases };
