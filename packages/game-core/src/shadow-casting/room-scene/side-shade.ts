/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { IsPixel } from './room-scene.type';
import { ROOM_TILES, SIDE_LENGTH, SIDE_SOFT_PX, SIDE_TAPS, SIDE_WAY } from './room-scene.constants';

const sideShade = (isStanding: Uint8Array, isOpen: IsPixel, { x, y }: { x: number; y: number }): number => {
  const stands = (atX: number, atY: number): boolean =>
    isStanding[Math.floor(atY / TILE_PX) * ROOM_TILES + Math.floor(atX / TILE_PX)] === 1 && !isOpen(Math.floor(atX), Math.floor(atY));
  const isHit = (atX: number, atY: number): boolean => {
    for (let reach = 0; reach <= SIDE_LENGTH; reach += 1) if (stands(atX - SIDE_WAY.across * reach, atY - SIDE_WAY.down * reach)) return true;
    return false;
  };
  const hits = SIDE_TAPS.flatMap((across) => SIDE_TAPS.map((down) => isHit(x + across * SIDE_SOFT_PX, y + down * SIDE_SOFT_PX))).filter(Boolean);
  return hits.length / SIDE_TAPS.length ** 2;
};

export { sideShade };
