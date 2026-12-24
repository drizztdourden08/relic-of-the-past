/* @layer shared-storage @kind logic */
import { HUD_PACK_FILES } from '@rotp/hub-contracts';
import type { HudPackGlyphSet } from '@rotp/hub-contracts';
import { GLYPH_SET_JOIN } from './hud-pack-store.constants';
import type { InstalledGlyphSet } from './hud-pack-store.type';
import { hudPackLayoutId } from './hud-pack-layout-id';
import { hudPackPath } from './hud-pack-path';

const installedGlyphSets = (packId: string, sets: readonly HudPackGlyphSet[]): InstalledGlyphSet[] =>
  sets.map(({ id, name, fallbackPack, pictures }) => ({
    id: `${hudPackLayoutId(packId)}${GLYPH_SET_JOIN}${id}`,
    name,
    fallbackPack,
    pictures: Object.fromEntries(Object.entries(pictures)
      .map(([position, file]) => [position, hudPackPath(packId, `${HUD_PACK_FILES.glyphs}${file}`)])),
  }));

export { installedGlyphSets };
