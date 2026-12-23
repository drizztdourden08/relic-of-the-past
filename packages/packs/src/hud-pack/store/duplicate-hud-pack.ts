/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { BasedOn } from '@rotp/game-data';
import { HUD_PACK_FILES, HUD_PACK_TEXT_LIMITS } from '@rotp/hub-contracts';
import { checkLayout } from '../archive/check-layout';
import { checkManifest } from '../archive/check-manifest';
import { parseJson } from '../archive/parse-json';
import { pictureFilesOf } from '../archive/picture-files-of';
import { HudPackError } from '../problem/hud-pack-error';
import { COPY_WORD } from './duplicate-hud-pack.constants';
import { hudPackPath } from './hud-pack-path';
import { pickFreeHudPackId } from './pick-free-hud-pack-id';
import { saveHudPack } from './save-hud-pack';

const duplicateHudPack = async (files: FileStore, sourceId: string, source: BasedOn): Promise<string> => {
  const bytesOf = async (file: string): Promise<Uint8Array> => {
    const bytes = await files.readBytes(hudPackPath(sourceId, file));
    if (!bytes) throw new HudPackError('missing', sourceId);
    return bytes;
  };
  const manifest = checkManifest(parseJson(await bytesOf(HUD_PACK_FILES.manifest), 'bad-manifest'));
  const layout = checkLayout(parseJson(await bytesOf(HUD_PACK_FILES.layout), 'bad-layout'));
  const pictures = new Map<string, Uint8Array>();
  for (const file of pictureFilesOf(manifest)) pictures.set(file, await bytesOf(`${HUD_PACK_FILES.glyphs}${file}`));

  const id = await pickFreeHudPackId(files, `${sourceId}-copy`);
  const name = `${manifest.name.slice(0, HUD_PACK_TEXT_LIMITS.short - COPY_WORD.length)}${COPY_WORD}`;
  const license = await files.readText(hudPackPath(sourceId, HUD_PACK_FILES.license)) ?? '';
  const basedOn = manifest.basedOn ?? source;
  await saveHudPack(files, id, { manifest: { ...manifest, name, basedOn }, layout, pictures, license });
  return id;
};

export { duplicateHudPack };
