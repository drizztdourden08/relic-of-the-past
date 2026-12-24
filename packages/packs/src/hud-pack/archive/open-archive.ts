/* @layer shared-storage @kind logic */
import { entryData, readZipDirectory } from '@rotp/hub-contracts';
import type { ZipEntry } from '@rotp/hub-contracts';
import { HUD_PACK_LIMITS } from '../hud-pack.constants';
import { HudPackError } from '../problem/hud-pack-error';
import { entryLimit } from './entry-limit';
import type { OpenArchive } from './open-archive.type';

const checkEntries = (entries: readonly ZipEntry[]): void => {
  if (entries.length > HUD_PACK_LIMITS.entries) throw new HudPackError('too-large');
  if (new Set(entries.map(({ name }) => name)).size !== entries.length) throw new HudPackError('damaged');
  for (const { name, bytes } of entries) {
    const limit = entryLimit(name);
    if (limit === null) throw new HudPackError('bad-file', name.slice(0, 80));
    if (bytes > limit) throw new HudPackError('too-large', name);
  }
  const total = entries.reduce((sum, { bytes }) => sum + bytes, 0);
  if (total > HUD_PACK_LIMITS.unpackedBytes) throw new HudPackError('too-large');
};

const isZipFile = (bytes: Uint8Array): boolean => bytes[0] === 0x50 && bytes[1] === 0x4b;

const openArchive = async (bytes: Uint8Array): Promise<OpenArchive> => {
  if (!isZipFile(bytes)) throw new HudPackError('not-a-pack');
  const source = {
    bytes: bytes.length,
    range: (start: number, length: number) => Promise.resolve(bytes.subarray(start, start + length)),
  };
  const entries = await readZipDirectory(source).catch(() => { throw new HudPackError('damaged'); });
  checkEntries(entries);
  const byName = new Map(entries.map((entry) => [entry.name, entry]));

  const read = async (name: string): Promise<Uint8Array | null> => {
    const entry = byName.get(name);
    if (!entry) return null;
    return entryData(source, entry).catch(() => { throw new HudPackError('damaged', name); });
  };
  return { names: [...byName.keys()], read };
};

export { openArchive };
