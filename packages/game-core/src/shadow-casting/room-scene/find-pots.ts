/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { POT_HEIGHT, POT_KINDS, POT_PX, TURNED } from './figures.constants';
import type { Figure, PixelsAt } from './figures.type';
import { potParts } from './pot-parts';
import { ROOM_TILES, TILE_NUMBER } from './room-scene.constants';

const findPots = (words: Uint16Array, pixelsAt: PixelsAt): Figure[] => {
  const size = { width: POT_PX, height: POT_PX }, next = POT_PX / TILE_PX - 1;
  const numberAt = (cell: number): number => (words[cell] ?? 0) & TILE_NUMBER, isTurned = (cell: number): boolean => ((words[cell] ?? 0) & TURNED) !== 0;
  return [...words.keys()].flatMap((cell): Figure[] => {
    const kind = POT_KINDS.get(numberAt(cell)), below = cell + ROOM_TILES;
    if (!kind || isTurned(cell) || !isTurned(cell + next) || numberAt(cell + next) !== numberAt(cell)) return [];
    if (numberAt(below) !== kind.below || numberAt(below + next) !== kind.below) return [];
    return [{ ...size, cell, tall: POT_HEIGHT, parts: potParts(pixelsAt(cell, size), kind) }];
  });
};

export { findPots };
