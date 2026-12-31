/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { Figure } from './figures.type';
import { ROOM_TILES } from './room-scene.constants';

const withoutFigures = (isStanding: Uint8Array, figures: readonly Figure[]): Uint8Array => {
  const others = isStanding.slice();
  for (const { cell, width, height } of figures) {
    for (let from = cell; from < cell + (height / TILE_PX) * ROOM_TILES; from += ROOM_TILES) others.fill(0, from, from + width / TILE_PX);
  }
  return others;
};

export { withoutFigures };
