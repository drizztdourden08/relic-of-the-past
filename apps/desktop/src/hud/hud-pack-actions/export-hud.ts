/* @layer renderer-lib @kind logic */
import type { HudPackMeta } from '@rotp/hub-contracts';
import { checkShippable } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import { BUILT_IN_GLYPH_PACKS } from '@rotp/input-mapping';
import type { GlyphPack } from '@rotp/input-mapping';
import { contentOfSource, slugHudPackId, writeHudPack } from '@rotp/packs';
import type { HudPackPictureSet } from '@rotp/packs';
import { LocalizedError } from '@app/storage/localized-error';
import { allGlyphPacks, readGlyphPictures } from '../custom-glyph-store';
import { exportRefusal } from './export-refusal';
import { fallbackPackId } from './fallback-pack-id';
import { HudNotShippableError } from './hud-not-shippable-error';
import { usedGlyphPacks } from './used-glyph-packs';
import { withProblemText } from './with-problem-text';

const setOfPack = async (pack: GlyphPack): Promise<HudPackPictureSet> => ({
  id: pack.id,
  name: pack.name,
  fallbackPack: fallbackPackId(pack),
  pictures: (await readGlyphPictures(pack)).map(({ position, bytes }) => ({ position, bytes })),
});

const exportHud = (layout: HudLayout, facts: Omit<HudPackMeta, 'id'>): Promise<Uint8Array> => withProblemText(async () => {
  const refusal = await exportRefusal(layout);
  if (refusal) throw new LocalizedError(refusal);
  const problems = checkShippable(layout);
  if (problems.length > 0) throw new HudNotShippableError(problems);
  const shipped = new Set(BUILT_IN_GLYPH_PACKS.map((pack) => pack.id));
  const own = (await allGlyphPacks()).filter((pack) => !shipped.has(pack.id));
  const glyphSets = await Promise.all(usedGlyphPacks(layout, own).map(setOfPack));
  const meta = { ...facts, id: slugHudPackId(facts.name) };
  return writeHudPack(contentOfSource({ meta, layout, glyphSets }));
});

export { exportHud };
