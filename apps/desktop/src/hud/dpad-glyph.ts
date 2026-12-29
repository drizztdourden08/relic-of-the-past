/* @layer renderer-lib @kind logic */
import { AUTO_PACK_ID, resolveDpad } from '@rotp/input-mapping';
import type { DpadGlyph, GlyphPack } from '@rotp/input-mapping';
import type { HudControllerKind } from '@rotp/hud';
import { DPAD_PACK_OF_KIND } from './dpad-glyph.constants';

const dpadGlyph = (kind: HudControllerKind, packId: string, packs: readonly GlyphPack[]): DpadGlyph | null => {
  const own = DPAD_PACK_OF_KIND[kind];
  if (!own) return null;
  return (packId === AUTO_PACK_ID ? null : resolveDpad(packId, packs)) ?? resolveDpad(own, packs);
};

export { dpadGlyph };
