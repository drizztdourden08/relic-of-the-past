/* @layer renderer-lib @kind logic */
import { AUTO_PACK_ID, BUTTON_ICON_PATHS } from '@rotp/input-mapping';
import type { GlyphPack, GlyphSource } from '@rotp/input-mapping';
import type { HudControllerKind } from '@rotp/hud';
import { GAMECUBE_PACK_ID, SNES_PACK_ID, SNES_PAD_FACE, SNES_PAD_PACK_ID } from './own-pack-of.constants';
import type { PackInUse } from './own-pack-of.type';

const faceGlyphs = (): GlyphPack['glyphs'] => Object.fromEntries(
  Object.entries(SNES_PAD_FACE).flatMap(([position, key]): [string, GlyphSource][] => {
    const assetPath = BUTTON_ICON_PATHS[key];
    return assetPath ? [[position, { kind: 'built-in', assetPath }]] : [];
  }),
);

const ownPackOf = (kind: HudControllerKind, use: PackInUse): PackInUse => {
  const { packId, packs } = use;
  if (kind === 'gamecube' && packId === AUTO_PACK_ID) return { packId: GAMECUBE_PACK_ID, packs };
  const usual = packs.find(({ id }) => id === SNES_PACK_ID);
  if (kind !== 'snes' || packId !== AUTO_PACK_ID || !usual) return use;
  const pad: GlyphPack = { ...usual, id: SNES_PAD_PACK_ID, glyphs: { ...usual.glyphs, ...faceGlyphs() } };
  return { packId: pad.id, packs: [...packs, pad] };
};

export { ownPackOf };
