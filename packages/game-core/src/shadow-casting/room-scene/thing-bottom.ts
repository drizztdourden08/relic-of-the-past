/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { FloorBeside } from './room-scene.type';
import { ROOM_TILES } from './room-scene.constants';

const thingBottom = (isStanding: Uint8Array, { isFloor, isOpen }: FloorBeside): ((cell: number, x: number) => number | null) => {
  const isThing = (x: number, y: number): boolean => isStanding[Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX)] === 1;
  return (cell, x) => {
    if (isStanding[cell] !== 1 || isStanding[cell + ROOM_TILES] === 1) return null;
    let bottom = (Math.floor(cell / ROOM_TILES) + 1) * TILE_PX;
    while (isOpen(x, bottom - 1)) bottom -= 1;
    return isFloor(x, bottom - 1) || !isThing(x, bottom - 1) ? null : bottom;
  };
};

export { thingBottom };
