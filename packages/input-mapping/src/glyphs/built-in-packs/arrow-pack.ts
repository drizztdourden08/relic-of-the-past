/* @layer shared-input @kind logic */
import { keyboardGlyphPath } from '../keyboard-glyph-path';
import { ARROW_KEYS } from './arrow-pack.constants';
import { builtInGlyphSource } from './built-in-glyph-source';
import { GENERIC_PACK_ID } from './built-in-packs.constants';
import type { GlyphPack } from '../../types/glyph-pack';
import type { GlyphTable } from './built-in-packs.type';

const arrowPack = (): GlyphPack => {
  const glyphs: GlyphTable = {};
  for (const [position, code] of ARROW_KEYS) {
    const assetPath = keyboardGlyphPath(code);
    if (assetPath) glyphs[position] = builtInGlyphSource(assetPath);
  }
  return { id: 'arrows', name: 'Arrows', builtIn: true, glyphs, fallbackPack: GENERIC_PACK_ID };
};

export { arrowPack };
