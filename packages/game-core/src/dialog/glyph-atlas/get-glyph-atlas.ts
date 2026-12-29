/* @layer bridge-wasm @kind logic */
import { glyphSource } from '../letter-feed';
import type { GlyphAtlas } from './glyph-atlas.type';
import { BODY_ENTRY, CACHE_LIMIT } from './glyph-atlas.constants';
import { glyphAtlasCache } from './glyph-atlas-cache';
import { buildAtlas } from './build-atlas';

const getGlyphAtlas = (body?: number): GlyphAtlas | null => {
  const source = glyphSource();
  if (!source) return null;
  const live = source.palette;
  const palette = body === undefined ? live : live.map((word, entry) => (entry === BODY_ENTRY ? body : word));
  const key = `${source.key}:${palette.join(',')}`;
  const known = glyphAtlasCache.get(key);
  if (known) return known;
  const atlas = buildAtlas(source.tiles(), source.widths(), palette, key);
  if (glyphAtlasCache.size >= CACHE_LIMIT) glyphAtlasCache.clear();
  if (atlas) glyphAtlasCache.set(key, atlas);
  return atlas;
};

export { getGlyphAtlas };
