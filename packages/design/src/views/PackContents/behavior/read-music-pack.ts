/* @layer renderer-components @kind logic */
import { readZipDirectory, entryData, STORE_LIMITS, MSUL_MANIFEST_NAME, parseManifest } from '@rotp/hub-contracts';
import { PackReadError } from '../../../packs/pack-read-error';
import type { PackSource } from '../../../packs/pack-source.type';
import type { MusicPack } from '../PackContents.type';

const readMusicPack = async (source: PackSource): Promise<MusicPack> => {
  const list = await readZipDirectory(source);
  const entry = list.find((item) => item.name === MSUL_MANIFEST_NAME);
  if (!entry) throw new PackReadError('tracks-missing');
  if (entry.bytes > STORE_LIMITS.manifestBytes) throw new PackReadError('tracks-too-large');
  const manifest = parseManifest(new TextDecoder().decode(await entryData(source, entry)));
  if (!manifest) throw new PackReadError('tracks-unreadable');
  return { manifest, entries: new Map(list.map((item) => [item.name, item])) };
};

export { readMusicPack };
