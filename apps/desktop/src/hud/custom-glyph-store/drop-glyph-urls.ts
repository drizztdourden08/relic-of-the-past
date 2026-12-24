/* @layer renderer-lib @kind logic */
import type { GlyphPack } from '@rotp/input-mapping';
import { customFileKeys } from './custom-file-keys';
import { glyphUrlCache } from './glyph-url-cache';

const dropGlyphUrls = (packs: readonly GlyphPack[]): void => {
  packs.flatMap(customFileKeys).forEach(glyphUrlCache.drop);
};

export { dropGlyphUrls };
