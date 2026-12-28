/* @layer shared-storage @kind logic */
import { SPRITE_PACK_FILES, STORE_LIMITS } from '@rotp/hub-contracts';
import { pngSize } from '../png/png-size';
import { SpritePackError } from '../problem/sprite-pack-error';
import { SPRITE_DETAIL_MAX, SPRITE_PREVIEW_MAX_SIDE } from '../sprite-pack.constants';
import type { SpritePackContent } from '../sprite-pack.type';
import { checkSpriteManifest } from './check-sprite-manifest';
import { openSpriteArchive } from './open-sprite-archive';
import { picturesOfManifest } from './pictures-of-manifest';
import type { SpriteArchive } from './sprite-archive.type';

const refuseStray = (archive: SpriteArchive, named: readonly string[]): void => {
  const known = new Set<string>([...Object.values(SPRITE_PACK_FILES), ...named]);
  const stray = archive.names.find((name) => !known.has(name));
  if (stray !== undefined) throw new SpritePackError('damaged', stray.slice(0, SPRITE_DETAIL_MAX));
};

const readPictures = async (archive: SpriteArchive, names: readonly string[], maxSide: number): Promise<Record<string, Uint8Array>> => {
  const pictures: Record<string, Uint8Array> = {};
  for (const name of names) {
    const bytes = await archive.read(name);
    if (!bytes) throw new SpritePackError('damaged', name);
    const size = pngSize(bytes);
    if (!size || Math.max(size.width, size.height) > maxSide) throw new SpritePackError('bad-picture', name);
    pictures[name] = bytes;
  }
  return pictures;
};

const readLicense = async (archive: SpriteArchive): Promise<string | null> => {
  const bytes = await archive.read(SPRITE_PACK_FILES.license);
  if (!bytes) return null;
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new SpritePackError('bad-file', SPRITE_PACK_FILES.license);
  }
};

const readSpritePack = async (bytes: Uint8Array): Promise<SpritePackContent> => {
  if (bytes.length > STORE_LIMITS.packBytes.sprites) throw new SpritePackError('too-large');
  const archive = await openSpriteArchive(bytes);
  const manifest = checkSpriteManifest(await archive.read(SPRITE_PACK_FILES.manifest));
  const { sheets, previews } = picturesOfManifest(manifest);
  refuseStray(archive, [...sheets, ...previews]);
  return {
    manifest,
    sheets: await readPictures(archive, sheets, SPRITE_PREVIEW_MAX_SIDE),
    previews: await readPictures(archive, previews, SPRITE_PREVIEW_MAX_SIDE),
    licenseText: await readLicense(archive),
  };
};

export { readSpritePack };
