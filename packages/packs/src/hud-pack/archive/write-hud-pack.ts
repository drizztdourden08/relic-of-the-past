/* @layer shared-storage @kind logic */
import JSZip from 'jszip';
import { HUD_PACK_FILES, STORE_LIMITS } from '@rotp/hub-contracts';
import { JSON_INDENT } from '../hud-pack.constants';
import type { HudPackContent } from '../hud-pack.type';
import { HudPackError } from '../problem/hud-pack-error';

const writeHudPack = async ({ manifest, layout, pictures, license }: HudPackContent): Promise<Uint8Array> => {
  const zip = new JSZip();
  const options = { createFolders: false };
  zip.file(HUD_PACK_FILES.manifest, JSON.stringify(manifest, null, JSON_INDENT), options);
  zip.file(HUD_PACK_FILES.layout, JSON.stringify(layout, null, JSON_INDENT), options);
  if (license !== '') zip.file(HUD_PACK_FILES.license, license, options);
  for (const [file, bytes] of pictures) zip.file(`${HUD_PACK_FILES.glyphs}${file}`, bytes, options);

  const packed = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  if (packed.length > STORE_LIMITS.packBytes.hud) throw new HudPackError('too-large');
  return packed;
};

export { writeHudPack };
