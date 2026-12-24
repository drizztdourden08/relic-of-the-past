/* @layer shared-storage @kind logic */
import { DATA_MARK_RE, GLYPH_PACK_KEYS, IMAGE_KEY, SPRITE_KEYS } from './layout-refs.constants';
import { textsOf } from './texts-of';
import type { LayoutRefs } from './layout-refs.type';

const layoutRefsOf = (layout: unknown): LayoutRefs => {
  const named = textsOf(layout).filter(({ value }) => value !== '' && !DATA_MARK_RE.test(value));
  const valuesUnder = (matches: (key: string) => boolean): string[] =>
    [...new Set(named.filter(({ key }) => matches(key)).map(({ value }) => value))].sort();
  return {
    sprites: valuesUnder((key) => SPRITE_KEYS.has(key)),
    images: valuesUnder((key) => key === IMAGE_KEY),
    glyphPacks: valuesUnder((key) => GLYPH_PACK_KEYS.has(key)),
  };
};

export { layoutRefsOf };
