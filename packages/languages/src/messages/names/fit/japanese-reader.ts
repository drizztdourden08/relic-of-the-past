/* @layer shared-game @kind logic */
import { japaneseGlyphOf } from '@rotp/asset-extraction';
import type { GlyphReader } from './glyph-reader.type';

const japaneseReader: GlyphReader = (text, at) => (japaneseGlyphOf(text.charAt(at)) === null ? 0 : 1);

export { japaneseReader };
