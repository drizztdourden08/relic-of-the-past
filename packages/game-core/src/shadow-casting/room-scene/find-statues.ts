/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { STATUES, TURNED } from './figures.constants';
import type { Figure, PixelsAt } from './figures.type';
import { ROOM_TILES, STANDING_HEIGHT, TILE_NUMBER } from './room-scene.constants';
import { statueParts } from './statue-parts';

const findStatues = (words: Uint16Array, isStanding: Uint8Array, pixelsAt: PixelsAt): Figure[] => {
  const isTile = (cell: number, number: number, turned: number): boolean => ((words[cell] ?? 0) & (TILE_NUMBER | TURNED)) === (number | turned);
  return [...words.keys()].flatMap((cell): Figure[] => {
    const kind = STATUES.get((words[cell] ?? 0) & TILE_NUMBER);
    if (!kind || isStanding[cell] !== 1) return [];
    const { half, left } = kind, right = cell + half.length * 2 - 1;
    const isWhole = half.every((number, at) => isTile(cell + at, number, 0) && isTile(right - at, number, TURNED));
    if (!isWhole || !left.every((number, at) => isTile(cell + at * ROOM_TILES, number, 0))) return [];
    const size = { width: half.length * 2 * TILE_PX, height: left.length * TILE_PX };
    return [{ ...size, cell, tall: STANDING_HEIGHT, parts: statueParts(pixelsAt(cell, size), size) }];
  });
};

export { findStatues };
