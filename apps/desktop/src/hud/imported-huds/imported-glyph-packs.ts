/* @layer renderer-lib @kind logic */
import type { GlyphPack } from '@rotp/input-mapping';
import { glyphPackOfSet } from './glyph-pack-of-set';
import { listImportedHuds } from './list-imported-huds';

const importedGlyphPacks = async (): Promise<GlyphPack[]> =>
  (await listImportedHuds()).flatMap(({ glyphSets }) => glyphSets.map(glyphPackOfSet));

export { importedGlyphPacks };
