/* @layer renderer-lib @kind logic */
import type { HudLayout } from '@rotp/hud';
import type { GlyphPack } from '@rotp/input-mapping';
import { layoutRefsOf } from '@rotp/packs';

const usedGlyphPacks = (layout: HudLayout, packs: readonly GlyphPack[]): GlyphPack[] => {
  const used = new Set(layoutRefsOf(layout).glyphPacks);
  return packs.filter((pack) => used.has(pack.id));
};

export { usedGlyphPacks };
