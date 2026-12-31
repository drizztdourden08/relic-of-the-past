/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';
import { TILE_NUMBER_MASK, TILE_WORDS } from '../shadow-casting/area-tiles/area-tiles.constants';

const isUsedSame = (known: Uint16Array, { cols, rows, stride, words, vram, tileBase }: AreaTiles): boolean => {
  const seen = new Uint8Array(TILE_NUMBER_MASK + 1);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const number = (words[row * stride + col] ?? 0) & TILE_NUMBER_MASK, from = number * TILE_WORDS;
      if (seen[number] === 1 || from >= known.length) continue;
      seen[number] = 1;
      for (let at = from; at < from + TILE_WORDS; at += 1) if (known[at] !== vram[tileBase + at]) return false;
    }
  }
  return true;
};

const samePictures = (known: Uint16Array, tiles: AreaTiles): boolean => known.every((word, at) => word === tiles.vram[tiles.tileBase + at]) || isUsedSame(known, tiles);

export { samePictures };
