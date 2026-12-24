/* @layer shared-storage @kind logic */
import type { HudLayout } from '@rotp/hud';
import { GLYPH_PACK_KEYS } from './layout-refs.constants';

const renamed = (value: unknown, key: string, names: ReadonlyMap<string, string>): unknown => {
  if (typeof value === 'string') return GLYPH_PACK_KEYS.has(key) ? names.get(value) ?? value : value;
  if (typeof value !== 'object' || value === null) return value;
  if (Array.isArray(value)) return value.map((item) => renamed(item, key, names));
  return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, renamed(item, name, names)]));
};

const withGlyphPacks = (layout: HudLayout, names: ReadonlyMap<string, string>): HudLayout =>
  (names.size === 0 ? layout : renamed(layout, '', names) as HudLayout);

export { withGlyphPacks };
