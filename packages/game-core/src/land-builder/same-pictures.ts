/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';
import { TILE_NUMBER_MASK, TILE_WORDS } from '../shadow-casting/area-tiles/area-tiles.constants';

const usedNumbers = ({ cols, rows, stride, words }: AreaTiles): ReadonlySet<number> => {
  const used = new Set<number>();
  for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) used.add((words[row * stride + col] ?? 0) & TILE_NUMBER_MASK);
  return used;
};

const isUsedSame = (known: Uint16Array, tiles: AreaTiles): boolean => {
  const { vram, tileBase } = tiles;
  const isSame = (from: number): boolean => {
    for (let at = from; at < from + TILE_WORDS; at += 1) if (known[at] !== vram[tileBase + at]) return false;
    return true;
  };
  return [...usedNumbers(tiles)].every((number) => number * TILE_WORDS >= known.length || isSame(number * TILE_WORDS));
};

const samePictures = (known: Uint16Array, tiles: AreaTiles): boolean => known.every((word, at) => word === tiles.vram[tiles.tileBase + at]) || isUsedSame(known, tiles);

export { samePictures };
