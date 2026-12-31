/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { hasDryLand } from '../ground-surfaces';
import { LOOKS_PER_STEP, ROW_COLORS } from './ground-kinds.constants';
import type { LookRules, Looks, LooksWanted, TileLook } from './ground-kinds.type';
import { paletteFacts } from './palette-facts';
import { tileLook } from './tile-look';

const looksInSteps = (tiles: AreaTiles, { pairs, parts, hasDry }: LooksWanted): (() => Looks | null) => {
  const { cols, rows, stride, words, cgram: palette } = tiles;
  const cells = Array.from({ length: cols * rows }, (_, cell) => words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0);
  const inks = new Map<number, Uint8Array>(), hashes = new Map<number, number>(), known = new Map<number, TileLook>(), waiting = [...new Set(cells)];
  let rules: LookRules | null = null, done = 0;

  const readRules = (): LookRules => {
    const tileOf = tileReader(tiles);
    for (const word of waiting) {
      const row = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) * ROW_COLORS;
      const { pixels, hash } = tileOf(word);
      inks.set(word, pixels.map((pixel) => (pixel ? row + pixel : 0)));
      hashes.set(word, hash);
    }
    const facts = paletteFacts(palette, hasDry ?? hasDryLand(cells.flatMap((word) => inks.get(word) ?? []), parts));
    return { facts, palette, pairs, parts };
  };

  const readSome = (own: LookRules): void => {
    for (const word of waiting.slice(done, done + LOOKS_PER_STEP)) known.set(word, { hash: hashes.get(word) ?? 0, ...tileLook(inks.get(word) ?? new Uint8Array(), own) });
    done += LOOKS_PER_STEP;
  };

  return () => {
    if (!rules) {
      rules = readRules();
      return null;
    }
    if (done >= waiting.length) return { facts: rules.facts, looks: cells.flatMap((word) => known.get(word) ?? []) };
    readSome(rules);
    return null;
  };
};

export { looksInSteps };
