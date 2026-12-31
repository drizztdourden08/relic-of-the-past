/* @layer bridge-wasm @kind logic */
import { TILE_PX, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { Figure, PixelsAt } from './figures.type';
import { findPots } from './find-pots';
import { findStatues } from './find-statues';
import { ROOM_TILES } from './room-scene.constants';

const findFigures = (tiles: AreaTiles, words: Uint16Array, isStanding: Uint8Array): Figure[] => {
  const tileOf = tileReader(tiles);
  const pixelsAt: PixelsAt = (cell, { width, height }) => Uint8Array.from({ length: width * height }, (_, at) => {
    const x = at % width, y = Math.floor(at / width), tile = cell + Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX);
    return tileOf(words[tile] ?? 0).pixels[(y % TILE_PX) * TILE_PX + (x % TILE_PX)] ?? 0;
  });
  return [...findPots(words, pixelsAt), ...findStatues(words, isStanding, pixelsAt)];
};

export { findFigures };
