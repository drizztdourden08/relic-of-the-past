/* @layer renderer-lib @kind logic */
import { BUILT_IN_GLYPH_PACKS, GENERIC_PACK_ID } from '@rotp/input-mapping';
import type { GlyphPack } from '@rotp/input-mapping';

const fallbackPackId = ({ fallbackPack }: GlyphPack): string =>
  BUILT_IN_GLYPH_PACKS.find((pack) => pack.id === fallbackPack)?.id ?? GENERIC_PACK_ID;

export { fallbackPackId };
