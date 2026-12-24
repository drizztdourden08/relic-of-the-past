/* @layer shared-asset-extraction @kind logic */
import type { GlyphIdentify } from '../font.type';
import { glyphKey } from '../glyph-key';
import { looksChanged } from '../looks-changed';
import { CYRILLIC_MIN_KNOWN, CYRILLIC_OF_LATIN, KNOWN_DRAWINGS } from './cyrillic.constants';
import { glyphHash } from './glyph-hash';

const drawnLetters = (input: GlyphIdentify): Map<number, string> => {
  const found = new Map<number, string>();
  for (let glyph = 0; glyph < input.glyphLimit; glyph += 1) {
    const token = KNOWN_DRAWINGS.get(glyphHash(glyphKey(input.tiles, glyph)));
    if (token !== undefined) found.set(glyph, token);
  }
  return found;
};

/** The letters of a font known to hold Cyrillic, by glyph; empty for every other font. */
const cyrillicGlyphs = (input: GlyphIdentify, keys: ReadonlyMap<string, string>): ReadonlyMap<number, string> => {
  const found = drawnLetters(input);
  if (found.size < CYRILLIC_MIN_KNOWN) return new Map();
  for (let glyph = 0; glyph < input.glyphLimit; glyph += 1) {
    if (found.has(glyph)) continue;
    const match = keys.get(glyphKey(input.tiles, glyph));
    const token = looksChanged(input, glyph, match) ? match : input.alphabet[glyph];
    const twin = token === undefined ? undefined : CYRILLIC_OF_LATIN.get(token);
    if (twin !== undefined) found.set(glyph, twin);
  }
  return found;
};

export { cyrillicGlyphs };
