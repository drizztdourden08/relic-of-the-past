/* @layer renderer-lib @kind logic */
import { BUILT_IN_GLYPH_PACKS } from '@rotp/input-mapping';
import type { GlyphPack } from '@rotp/input-mapping';
import { importedGlyphPacks } from '../imported-huds';
import { readCustomPacks } from './read-custom-packs';

const allGlyphPacks = async (): Promise<GlyphPack[]> => [
  ...BUILT_IN_GLYPH_PACKS,
  ...(await importedGlyphPacks()),
  ...(await readCustomPacks()),
];

export { allGlyphPacks };
