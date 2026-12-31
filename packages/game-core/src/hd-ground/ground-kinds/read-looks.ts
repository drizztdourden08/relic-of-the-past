/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { ROW_COLORS } from './ground-kinds.constants';
import type { TileLook } from './ground-kinds.type';
import { paletteFacts } from './palette-facts';
import { tileLook } from './tile-look';

const readLooks = (tiles: AreaTiles): TileLook[] => {
  const { cols, rows, stride, words } = tiles, facts = paletteFacts(tiles.cgram), tileOf = tileReader(tiles);
  const known = new Map<number, TileLook>();
  const lookOf = (word: number): TileLook => {
    const row = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) * ROW_COLORS;
    const before = known.get(word);
    if (before) return before;
    const { pixels, hash } = tileOf(word), look = { hash, ...tileLook(pixels.map((pixel) => (pixel ? row + pixel : 0)), facts) };
    known.set(word, look);
    return look;
  };
  return Array.from({ length: cols * rows }, (_, cell) => lookOf(words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0));
};

export { readLooks };
