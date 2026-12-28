/* @layer shared-storage @kind logic */
import { entryData, readZipDirectory } from '@rotp/hub-contracts';
import type { ZipEntry } from '@rotp/hub-contracts';
import { SpritePackError } from '../problem/sprite-pack-error';
import { SPRITE_DETAIL_MAX, SPRITE_PACK_LIMITS } from '../sprite-pack.constants';
import { entryLimit } from './entry-limit';
import type { SpriteArchive } from './sprite-archive.type';
import { ZIP_MARK } from './sprite-archive.constants';

const refuseEntry = ({ name, bytes }: ZipEntry): void => {
  const limit = entryLimit(name);
  if (limit === null) throw new SpritePackError('bad-file', name.slice(0, SPRITE_DETAIL_MAX));
  if (bytes > limit) throw new SpritePackError('too-large', name);
};

const refuseEntries = (entries: readonly ZipEntry[]): void => {
  if (entries.length > SPRITE_PACK_LIMITS.entries) throw new SpritePackError('too-large');
  let unpacked = 0;
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.name)) throw new SpritePackError('damaged', entry.name.slice(0, SPRITE_DETAIL_MAX));
    seen.add(entry.name);
    refuseEntry(entry);
    unpacked += entry.bytes;
  }
  if (unpacked > SPRITE_PACK_LIMITS.unpackedBytes) throw new SpritePackError('too-large');
};

const openSpriteArchive = async (bytes: Uint8Array): Promise<SpriteArchive> => {
  if (ZIP_MARK.some((mark, at) => bytes[at] !== mark)) throw new SpritePackError('not-a-pack');
  const source = {
    bytes: bytes.length,
    range: (start: number, length: number) => Promise.resolve(bytes.subarray(start, start + length)),
  };
  const entries = await readZipDirectory(source).catch(() => { throw new SpritePackError('damaged'); });
  refuseEntries(entries);
  const entryOf = new Map(entries.map((entry) => [entry.name, entry]));

  return {
    names: [...entryOf.keys()],
    read: async (name) => {
      const entry = entryOf.get(name);
      if (!entry) return null;
      return entryData(source, entry).catch(() => { throw new SpritePackError('damaged', name); });
    },
  };
};

export { openSpriteArchive };
