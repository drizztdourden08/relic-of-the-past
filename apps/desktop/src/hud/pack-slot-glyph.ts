/* @layer renderer-lib @kind logic */
import { AUTO_PACK_ID, slotGlyph } from '@rotp/input-mapping';
import { PACK_SLOT_ORDER } from './pack-slot-glyph.constants';
import type { GlyphSource } from '@rotp/input-mapping';
import type { PackSlotGlyphInput } from './slot-content.type';

const packSlotGlyph = (input: PackSlotGlyphInput): GlyphSource | null => {
  const { slot, order, packId, family, packs } = input;
  const bound = slotGlyph(slot, packId, family, packs);
  if (packId === AUTO_PACK_ID) return bound;
  const position = slot.position ?? PACK_SLOT_ORDER[order % PACK_SLOT_ORDER.length];
  const chosen = packs.find((pack) => pack.id === packId);
  return (position ? chosen?.glyphs[position] : undefined) ?? bound;
};

export { packSlotGlyph };
