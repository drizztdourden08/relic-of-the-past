/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { hasDryLand } from '../ground-surfaces';
import type { GroundParts, Pairs } from '../ground-surfaces';
import { LOOKS_PER_STEP, ROW_COLORS } from './ground-kinds.constants';
import type { LookRules, PaletteFacts, TileLook } from './ground-kinds.type';
import { paletteFacts } from './palette-facts';
import { tileLook } from './tile-look';

interface LooksWanted {
  pairs: Pairs;
  parts: GroundParts;
  hasDry: boolean | null;
}

interface Looks {
  looks: TileLook[];
  facts: PaletteFacts;
}

const looksInSteps = (tiles: AreaTiles, { pairs, parts, hasDry }: LooksWanted): (() => Looks | null) => {
  const { cols, rows, stride, words, cgram: palette } = tiles;
  const cells = Array.from({ length: cols * rows }, (_, cell) => words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0);
  const inks = new Map<number, Uint8Array>(), known = new Map<number, TileLook>(), waiting = [...new Set(cells)];
  let rules: LookRules | null = null, done = 0;

  const readRules = (): LookRules => {
    const tileOf = tileReader(tiles);
    for (const word of waiting) {
      const row = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) * ROW_COLORS;
      inks.set(word, tileOf(word).pixels.map((pixel) => (pixel ? row + pixel : 0)));
    }
    const facts = paletteFacts(palette, hasDry ?? hasDryLand(cells.flatMap((word) => inks.get(word) ?? [])));
    return { facts, palette, pairs, parts };
  };

  const readSome = (own: LookRules): void => {
    for (const word of waiting.slice(done, done + LOOKS_PER_STEP)) known.set(word, tileLook(inks.get(word) ?? new Uint8Array(), own));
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
