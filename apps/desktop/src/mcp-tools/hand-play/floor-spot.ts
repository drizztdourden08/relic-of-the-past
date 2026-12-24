/* @layer renderer-app @kind logic */
import type { GridPos, Point } from '@rotp/game-core';
import { tilePixel } from '@rotp/navigation';
import { SCREEN_TILES } from './hand-play.constants';
import type { FloorSpot } from './hand-play.type';

const floorSpot = (origin: Point, { row, col }: GridPos): FloorSpot => {
  const tile = { row: row % SCREEN_TILES, col };
  return { tile, position: tilePixel(origin, tile), floor: row < SCREEN_TILES ? 'upper' : 'lower' };
};

export { floorSpot };
