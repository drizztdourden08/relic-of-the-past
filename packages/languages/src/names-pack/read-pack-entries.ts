/* @layer shared-storage @kind logic */
import { NAMES_FILES, entryData, readZipDirectory } from '@rotp/hub-contracts';
import type { ZipEntry } from '@rotp/hub-contracts';
import { NamesPackError } from './names-pack-error';
import { MAX_NAMES_JSON_BYTES } from './names-pack.constants';
import type { PackEntries } from './pack-entries.type';

const opened = async <T>(work: Promise<T>): Promise<T> => {
  try {
    return await work;
  } catch {
    throw new NamesPackError('damaged', 'This names pack could not be opened. The archive is incomplete or damaged.');
  }
};

const isFile = ({ name }: ZipEntry, file: string): boolean => name.split('/').pop() === file;

const readPackEntries = async (bytes: Uint8Array): Promise<PackEntries> => {
  const source = {
    bytes: bytes.length,
    range: (start: number, length: number) => Promise.resolve(bytes.subarray(start, start + length)),
  };
  const entries = await opened(readZipDirectory(source));
  const unpacked = entries.reduce((sum, entry) => sum + entry.bytes, 0);
  if (unpacked > MAX_NAMES_JSON_BYTES) throw new NamesPackError('too-large', 'This names pack is too large.');

  const read = async (file: string): Promise<Uint8Array | null> => {
    const entry = entries.find((one) => isFile(one, file));
    return entry ? opened(entryData(source, entry)) : null;
  };
  return { names: await read(NAMES_FILES.names), license: await read(NAMES_FILES.license) };
};

export { readPackEntries };
