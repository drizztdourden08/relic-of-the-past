/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { isZip, unzip } from '@rotp/roms';
import type { ArchiveEntry } from '@rotp/roms';
import { MAX_NAMES_JSON_BYTES } from './names-pack.constants';
import type { NamePack, NamePackFile } from './names-pack.type';
import { MAX_REPORTED } from './read-names-pack.constants';
import { validateNamesPack } from './validate-names-pack';

const readEntries = async (bytes: Uint8Array): Promise<ArchiveEntry[]> => {
  if (!isZip(bytes)) throw new Error('That file is not a names pack. A .rnames file is an archive, and this one is not.');
  try {
    return await unzip(bytes);
  } catch {
    throw new Error('This names pack could not be opened. The archive appears to be incomplete or damaged.');
  }
};

const parseNames = (entry: ArchiveEntry | undefined): unknown => {
  if (!entry) throw new Error(`This archive has no ${NAMES_FILES.names}, so it is not a names pack.`);
  try {
    return JSON.parse(new TextDecoder().decode(entry.bytes)) as unknown;
  } catch {
    throw new Error(`This pack's ${NAMES_FILES.names} is not valid JSON. The file may be damaged.`);
  }
};

const readNamePack = async (bytes: Uint8Array): Promise<NamePackFile> => {
  const entries = await readEntries(bytes);
  const names = entries.find((entry) => entry.name === NAMES_FILES.names);
  if (names && names.bytes.length > MAX_NAMES_JSON_BYTES) throw new Error('This names pack is too large to import.');
  const parsed = parseNames(names);
  const issues = validateNamesPack(parsed);
  if (issues.length > 0) {
    const found = issues.slice(0, MAX_REPORTED).map((issue) => `${issue.path}: ${issue.message}`);
    throw new Error(`This names pack cannot be used. ${found.join('; ')}`);
  }
  const license = entries.find((entry) => entry.name === NAMES_FILES.license);
  return { pack: parsed as NamePack, license: license ? new TextDecoder().decode(license.bytes) : '' };
};

export { readNamePack };
