/* @layer shared-game @kind logic */
import { HAN, HIRAGANA, KATAKANA } from './word-edges.constants';
import type { GlyphKind } from './word-edges.type';

const glyphKind = (glyph: string | undefined): GlyphKind => {
  if (glyph === undefined) return 'other';
  if (KATAKANA.test(glyph)) return 'katakana';
  if (HIRAGANA.test(glyph)) return 'hiragana';
  return HAN.test(glyph) ? 'han' : 'other';
};

export { glyphKind };
