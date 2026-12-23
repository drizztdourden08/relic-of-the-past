/* @layer renderer-lib @kind logic */
import type { GlyphPack, GlyphSource } from '@rotp/input-mapping';
import type { InstalledGlyphSet } from '@rotp/packs';

const glyphPackOfSet = (set: InstalledGlyphSet): GlyphPack => {
  const { id, name, fallbackPack, pictures } = set;
  const glyphs = Object.entries(pictures)
    .map(([position, fileKey]): [string, GlyphSource] => [position, { kind: 'custom', fileKey }]);
  return { id, name, builtIn: true, fallbackPack, glyphs: Object.fromEntries(glyphs) as GlyphPack['glyphs'] };
};

export { glyphPackOfSet };
