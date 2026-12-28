/* @layer renderer-lib @kind logic */
import type { GlyphPack, GlyphSource } from '@rotp/input-mapping';
import type { ModernSlot } from '@rotp/game-data';

const namedPackGlyph = (
  packId: string | undefined, position: ModernSlot['position'], packs: readonly GlyphPack[],
): GlyphSource | null => {
  if (packId === undefined || position === undefined) return null;
  return packs.find(({ id }) => id === packId)?.glyphs[position] ?? null;
};

export { namedPackGlyph };
