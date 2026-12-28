/* @layer renderer-lib @kind logic */
import { AUTO_PACK_ID, BUTTON_ICON_PATHS, slotGlyph } from '@rotp/input-mapping';
import { GAMECUBE_ICON } from './controller-content/controller-content.constants';
import { PACK_SLOT_ORDER } from './pack-slot-glyph.constants';
import type { GlyphSource } from '@rotp/input-mapping';
import type { PackSlotGlyphInput } from './slot-content.type';

const gamecubeGlyph = ({ icon }: PackSlotGlyphInput['slot']): GlyphSource | null => {
  const assetPath = icon?.key?.startsWith(GAMECUBE_ICON) ? BUTTON_ICON_PATHS[icon.key] : undefined;
  return assetPath ? { kind: 'built-in', assetPath } : null;
};

const packSlotGlyph = (input: PackSlotGlyphInput): GlyphSource | null => {
  const { slot, order, packId, family, packs } = input;
  const bound = slotGlyph(slot, packId, family, packs);
  if (packId === AUTO_PACK_ID) return gamecubeGlyph(slot) ?? bound;
  const position = slot.position ?? PACK_SLOT_ORDER[order % PACK_SLOT_ORDER.length];
  const chosen = packs.find((pack) => pack.id === packId);
  return (position ? chosen?.glyphs[position] : undefined) ?? bound;
};

export { packSlotGlyph };
