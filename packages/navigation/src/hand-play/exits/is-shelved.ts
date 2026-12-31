/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { tilePixel } from '../tile-pixel';
import { SHELF_HIGH_PX, SHELF_WIDE_PX } from './exits.constants';
import type { ExitPass } from './exits.type';

const isShelved = (tile: GridPos, { ground, room }: Pick<ExitPass, 'ground' | 'room'>): boolean => {
  const door = tilePixel(ground.origin, tile);
  return (room?.shelves ?? []).some(({ x, y }) => Math.abs(x - door.x) <= SHELF_WIDE_PX && Math.abs(y - door.y) <= SHELF_HIGH_PX);
};

export { isShelved };
