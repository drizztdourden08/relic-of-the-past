/* @layer bridge-wasm @kind logic */
import { TILE_PX, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { potParts } from './pot-parts';
import { POT_KINDS, POT_PX, TURNED } from './pots.constants';
import type { Pot } from './pots.type';
import { ROOM_TILES, TILE_NUMBER } from './room-scene.constants';

const findPots = (tiles: AreaTiles, words: Uint16Array): Pot[] => {
  const tileOf = tileReader(tiles), numberAt = (cell: number): number => (words[cell] ?? 0) & TILE_NUMBER;
  const pixelsAt = (cell: number): Uint8Array => Uint8Array.from({ length: POT_PX * POT_PX }, (_, at) => {
    const x = at % POT_PX, y = Math.floor(at / POT_PX), tile = cell + Math.floor(y / TILE_PX) * ROOM_TILES + Math.floor(x / TILE_PX);
    return tileOf(words[tile] ?? 0).pixels[(y % TILE_PX) * TILE_PX + (x % TILE_PX)] ?? 0;
  });
  const isTurned = (cell: number): boolean => ((words[cell] ?? 0) & TURNED) !== 0;
  return [...words.keys()].flatMap((cell): Pot[] => {
    const kind = POT_KINDS.get(numberAt(cell)), below = cell + ROOM_TILES;
    if (!kind || isTurned(cell) || !isTurned(cell + 1) || numberAt(cell + 1) !== numberAt(cell)) return [];
    if (numberAt(below) !== kind.below || numberAt(below + 1) !== kind.below) return [];
    return [{ cell, parts: potParts(pixelsAt(cell), kind) }];
  });
};

export { findPots };
