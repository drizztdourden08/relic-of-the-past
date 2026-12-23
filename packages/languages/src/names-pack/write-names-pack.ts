/* @layer shared-storage @kind logic */
import { NAMES_FILES } from '@rotp/hub-contracts';
import { zipEntries } from '@rotp/roms';
import type { ZipEntry } from '@rotp/roms';
import type { NamePack } from './names-pack.type';
import { validateNamesPack } from './validate-names-pack';
import { JSON_INDENT } from './write-names-pack.constants';

const writeNamePack = async (pack: NamePack, license = ''): Promise<Uint8Array> => {
  const first = validateNamesPack(pack)[0];
  if (first) throw new Error(`This names pack cannot be saved. ${first.path}: ${first.message}`);

  const encoder = new TextEncoder();
  const entries: ZipEntry[] = [{ name: NAMES_FILES.names, bytes: encoder.encode(JSON.stringify(pack, null, JSON_INDENT)) }];
  if (license !== '') entries.push({ name: NAMES_FILES.license, bytes: encoder.encode(license) });
  return zipEntries(entries, { store: false });
};

export { writeNamePack };
