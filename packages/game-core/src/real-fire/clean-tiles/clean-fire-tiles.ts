/* @layer bridge-wasm @kind logic */
import { cleanTile } from './clean-tile';
import { CLEAN_TILES, TILE_WORDS } from './clean-tiles.constants';

const cleanFireTiles = (vram: Uint16Array, tileBase: number): (() => void) => {
  const before = [...CLEAN_TILES].map(([number, rows]) => {
    const start = tileBase + number * TILE_WORDS, words = vram.slice(start, start + TILE_WORDS);
    cleanTile(vram, start, rows);
    return { start, words };
  });
  return () => { for (const { start, words } of before) vram.set(words, start); };
};

export { cleanFireTiles };
