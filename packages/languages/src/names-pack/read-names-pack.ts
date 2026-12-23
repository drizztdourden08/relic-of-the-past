/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { isZip, unzip } from '@rotp/roms';
import type { ArchiveEntry } from '@rotp/roms';
import { checkedPack } from './checked-pack';
import { NamesPackError } from './names-pack-error';
import { MAX_NAMES_FILE_BYTES, MAX_NAMES_JSON_BYTES } from './names-pack.constants';
import type { NamePackFile } from './names-pack.type';

const readEntries = async (bytes: Uint8Array): Promise<ArchiveEntry[]> => {
  if (!isZip(bytes)) throw new NamesPackError('not-a-pack', 'That file is not a names pack.');
  try {
    return await unzip(bytes);
  } catch {
    throw new NamesPackError('damaged', 'This names pack could not be opened. The archive is incomplete or damaged.');
  }
};

const parseNames = (entry: ArchiveEntry | undefined): unknown => {
  if (!entry) throw new NamesPackError('not-a-pack', `This archive has no ${NAMES_FILES.names}, so it is not a names pack.`);
  if (entry.bytes.length > MAX_NAMES_JSON_BYTES) throw new NamesPackError('too-large', 'This names pack is too large.');
  try {
    return JSON.parse(new TextDecoder().decode(entry.bytes)) as unknown;
  } catch {
    throw new NamesPackError('damaged', `This pack's ${NAMES_FILES.names} is not valid JSON.`);
  }
};

const readNamePack = async (bytes: Uint8Array): Promise<NamePackFile> => {
  if (bytes.length > MAX_NAMES_FILE_BYTES) throw new NamesPackError('too-large', 'This names pack is too large.');
  const entries = await readEntries(bytes);
  const pack = checkedPack(parseNames(entries.find((entry) => entry.name === NAMES_FILES.names)));
  const license = entries.find((entry) => entry.name === NAMES_FILES.license);
  return { pack, license: license ? new TextDecoder().decode(license.bytes) : '' };
};

export { readNamePack };
