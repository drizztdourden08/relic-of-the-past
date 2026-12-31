/* @layer bridge-wasm @kind logic */
import { decodeTile, tileHash } from '../../shadow-casting/area-tiles';
import { cleanTile } from './clean-tile';
import { ANIMATED_FROM, ANIMATED_TO, CLEAN_TILES, TILE_WORDS } from './clean-tiles.constants';

const ROWS_OF = new Map(CLEAN_TILES.flatMap(({ frames, rows }) => frames.map((frame) => [frame, rows] as const)));

const cleanFireTiles = (vram: Uint16Array, tileBase: number): (() => void) => {
  const before: { start: number; words: Uint16Array }[] = [];
  for (let number = ANIMATED_FROM; number < ANIMATED_TO; number += 1) {
    const rows = ROWS_OF.get(tileHash(decodeTile(vram, tileBase, number)));
    if (!rows) continue;
    const start = tileBase + number * TILE_WORDS;
    before.push({ start, words: vram.slice(start, start + TILE_WORDS) });
    cleanTile(vram, start, rows);
  }
  return () => { for (const { start, words } of before) vram.set(words, start); };
};

export { cleanFireTiles };
