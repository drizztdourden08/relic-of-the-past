/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { zipEntries } from '@rotp/roms';
import type { ZipEntry } from '@rotp/roms';
import { exportedHeader } from './exported-header';
import { setFilePath } from './paths';
import { REQUIRED_PAYLOAD, RLANG_HEADER_ENTRY, payloadNames } from './rlang-format';

const exportRlang = async (files: FileStore, id: string): Promise<Uint8Array> => {
  const header = await exportedHeader(files, id);

  const entries: ZipEntry[] = [{ name: RLANG_HEADER_ENTRY, bytes: header }];
  for (const name of payloadNames()) {
    const bytes = await files.readBytes(setFilePath(id, name));
    if (bytes) entries.push({ name, bytes });
    else if (REQUIRED_PAYLOAD.includes(name)) throw new Error(`Language set "${id}" is missing ${name}.`);
  }
  return zipEntries(entries, { store: false });
};

export { exportRlang };
