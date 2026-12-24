/* @layer renderer-lib @kind logic */
import type { GlyphPosition, HudLayout } from '@rotp/hud';
import type { GlyphPack } from '@rotp/input-mapping';
import { withGlyphPacks } from '@rotp/packs';
import { createCustomPack, importGlyphImage, readGlyphPictures } from '../custom-glyph-store';
import { importedGlyphPacks } from '../imported-huds';
import { fallbackPackId } from './fallback-pack-id';
import { usedGlyphPacks } from './used-glyph-packs';

const adoptPack = async (pack: GlyphPack): Promise<string> => {
  const own = await createCustomPack(pack.name, fallbackPackId(pack));
  for (const { position, fileKey, bytes } of await readGlyphPictures(pack)) {
    await importGlyphImage(own.id, position as GlyphPosition, fileKey, bytes);
  }
  return own.id;
};

const adoptGlyphSets = async (layout: HudLayout): Promise<HudLayout> => {
  const names = new Map<string, string>();
  for (const pack of usedGlyphPacks(layout, await importedGlyphPacks())) names.set(pack.id, await adoptPack(pack));
  return withGlyphPacks(layout, names);
};

export { adoptGlyphSets };
