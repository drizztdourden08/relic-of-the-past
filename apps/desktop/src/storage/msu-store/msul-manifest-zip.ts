/* @layer renderer-lib @kind logic */
import { MSUL_MANIFEST_NAME } from '@rotp/hub-contracts';
import { zipEntries } from '@rotp/roms';
import type { ArchiveEntry } from '@rotp/roms';
import { isZipFile, walkZipFile } from './file-zip';
import { DAMAGED_ZIP, NOT_A_ZIP } from './msul-manifest-zip.constants';

const msulManifestZip = async (file: Blob): Promise<Uint8Array> => {
  if (!await isZipFile(file)) return NOT_A_ZIP;
  const found: ArchiveEntry[] = [];
  try {
    await walkZipFile(file, { accept: (name) => name === MSUL_MANIFEST_NAME, onEntry: (entry) => { found.push(entry); } });
  } catch {
    return DAMAGED_ZIP;
  }
  return zipEntries(found.slice(0, 1));
};

export { msulManifestZip };
