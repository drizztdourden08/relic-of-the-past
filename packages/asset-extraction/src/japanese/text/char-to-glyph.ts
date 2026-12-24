/* @layer shared-asset-extraction @kind logic */
import { japaneseGlyphOf } from './japanese-glyph-of';

const charToGlyph = (char: string): number => {
  const glyph = japaneseGlyphOf(char);
  if (glyph === null) throw new Error(`charToGlyph: '${char}' has no glyph in the Japanese font`);
  return glyph;
};

export { charToGlyph };
