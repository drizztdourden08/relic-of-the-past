/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import { SPRITE_PACK_FILES, STORE_LIMITS } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import { SPRITE_JSON_INDENT, SPRITE_PACK_DATE } from '../sprite-pack.constants';
import type { SpritePackContent } from '../sprite-pack.type';
import { checkSpriteManifest } from './check-sprite-manifest';
import { picturesOfManifest } from './pictures-of-manifest';

const writeSpritePack = async (content: SpritePackContent): Promise<Uint8Array> => {
  const text = JSON.stringify(content.manifest, null, SPRITE_JSON_INDENT);
  const manifest = checkSpriteManifest(new TextEncoder().encode(text));
  const { sheets, previews } = picturesOfManifest(manifest);
  const options = { createFolders: false, date: SPRITE_PACK_DATE };

  const zip = new JSZip();
  zip.file(SPRITE_PACK_FILES.manifest, text, options);
  if (content.licenseText !== null) zip.file(SPRITE_PACK_FILES.license, content.licenseText, options);
  for (const name of [...sheets, ...previews]) {
    const bytes = content.sheets[name] ?? content.previews[name];
    if (!bytes) throw new SpritePackError('damaged', name);
    zip.file(name, bytes, options);
  }

  const packed = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  if (packed.length > STORE_LIMITS.packBytes.sprites) throw new SpritePackError('too-large');
  return packed;
};

export { writeSpritePack };
