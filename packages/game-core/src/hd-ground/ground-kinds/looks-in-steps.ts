/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { BEHIND_BIT, PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { hasDryLand } from '../ground-surfaces';
import { correctedPictures } from './corrected-pictures';
import { LOOKS_PER_STEP, ROW_COLORS, WORD_SPAN } from './ground-kinds.constants';
import { groundBehind } from './ground-behind';
import type { LookRules, Looks, LooksWanted, TileLook } from './ground-kinds.type';
import { paletteFacts } from './palette-facts';
import { tileLook } from './tile-look';
import { withGround } from './with-ground';

const looksInSteps = (tiles: AreaTiles, { pairs, parts, hasDry }: LooksWanted): (() => Looks | null) => {
  const { cols, rows, stride, words, cgram: palette } = tiles;
  const cells = Array.from({ length: cols * rows }, (_, cell) => words[Math.floor(cell / cols) * stride + (cell % cols)] ?? 0), pictures = correctedPictures(tiles);
  for (const [cell, picture] of pictures.places) cells[cell] = (cells[cell] ?? 0) + (picture + 1) * WORD_SPAN;
  const inks = new Map<number, Uint8Array>(), hashes = new Map<number, number>(), known = new Map<number, TileLook>(), waiting = [...new Set(cells)];
  let rules: LookRules | null = null, done = 0;

  const layGround = (looks: TileLook[], cell: number, picture: Uint8Array): void => {
    const own = looks[cell], beside = [1, -1, 2, -2, cols, -cols].flatMap((step) => looks[cell + step] ?? []), ground = groundBehind(picture, [...beside, ...known.values()]);
    if (own && ground) looks[cell] = withGround(own, picture, ground);
  };

  const readRules = (): LookRules => {
    const tileOf = tileReader(tiles);
    for (const word of waiting) {
      const row = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) * ROW_COLORS, picture = Math.floor(word / WORD_SPAN) - 1;
      const { pixels, hash } = tileOf(word % WORD_SPAN);
      inks.set(word, picture < 0 ? pixels.map((pixel) => (pixel ? row + pixel : 0)) : pictures.pictureOf(picture).map((ink) => ink & ~BEHIND_BIT));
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
    if (done < waiting.length) {
      readSome(rules);
      return null;
    }
    const looks = cells.flatMap((word) => known.get(word) ?? []);
    for (const [cell, picture] of pictures.places) layGround(looks, cell, pictures.pictureOf(picture));
    return { facts: rules.facts, looks };
  };
};

export { looksInSteps };
