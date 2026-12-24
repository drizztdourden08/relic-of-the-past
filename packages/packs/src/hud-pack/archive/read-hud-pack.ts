/* @layer shared-storage @kind logic */
import { HUD_PACK_FILES, STORE_LIMITS } from '@rotp/hub-contracts';
import type { HudPackContent } from '../hud-pack.type';
import { HudPackError } from '../problem/hud-pack-error';
import { checkLayout } from './check-layout';
import { checkManifest } from './check-manifest';
import { openArchive } from './open-archive';
import type { OpenArchive } from './open-archive.type';
import { parseJson } from './parse-json';
import { pictureExtension } from './picture-extension';
import { pictureFilesOf } from './picture-files-of';

const checkPictureNames = (archive: OpenArchive, files: readonly string[]): void => {
  const { glyphs } = HUD_PACK_FILES;
  const named = new Set([glyphs, ...files.map((file) => `${glyphs}${file}`)]);
  const stray = archive.names.find((name) => name.startsWith(glyphs) && !named.has(name));
  if (stray !== undefined) throw new HudPackError('damaged', stray.slice(0, 80));
};

const readPictures = async (archive: OpenArchive, files: readonly string[]): Promise<Map<string, Uint8Array>> => {
  const pictures = new Map<string, Uint8Array>();
  for (const file of files) {
    const bytes = await archive.read(`${HUD_PACK_FILES.glyphs}${file}`);
    if (!bytes || pictureExtension(bytes) === null) throw new HudPackError('bad-picture', file);
    pictures.set(file, bytes);
  }
  return pictures;
};

const readHudPack = async (bytes: Uint8Array): Promise<HudPackContent> => {
  if (bytes.length > STORE_LIMITS.packBytes.hud) throw new HudPackError('too-large');
  const archive = await openArchive(bytes);

  const manifestBytes = await archive.read(HUD_PACK_FILES.manifest);
  if (!manifestBytes) throw new HudPackError('not-a-pack');
  const manifest = checkManifest(parseJson(manifestBytes, 'bad-manifest'));
  const pictureFiles = pictureFilesOf(manifest);
  checkPictureNames(archive, pictureFiles);

  const layoutBytes = await archive.read(HUD_PACK_FILES.layout);
  if (!layoutBytes) throw new HudPackError('bad-layout');
  const layout = checkLayout(parseJson(layoutBytes, 'bad-layout'));

  const license = await archive.read(HUD_PACK_FILES.license);
  return {
    manifest,
    layout,
    pictures: await readPictures(archive, pictureFiles),
    license: license ? new TextDecoder().decode(license) : '',
  };
};

export { readHudPack };
