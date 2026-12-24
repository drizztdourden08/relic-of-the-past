/* @layer renderer-lib @kind logic */
import type { GlyphPack, GlyphSource } from '@rotp/input-mapping';
import { activeProfileId } from '../active-profile';
import { glyphFiles } from './glyph-files';
import type { GlyphPicture } from './glyph-picture.type';

const readGlyphPictures = async (pack: GlyphPack): Promise<GlyphPicture[]> => {
  const profileId = await activeProfileId();
  if (!profileId) return [];
  const sources = Object.entries<GlyphSource | undefined>(pack.glyphs);
  const read = await Promise.all(sources.map(async ([position, source]) => {
    if (source?.kind !== 'custom') return null;
    const bytes = await glyphFiles.store().readBytes(glyphFiles.imagePath(profileId, source.fileKey));
    return bytes ? { position, fileKey: source.fileKey, bytes } : null;
  }));
  return read.filter((picture) => picture !== null);
};

export { readGlyphPictures };
