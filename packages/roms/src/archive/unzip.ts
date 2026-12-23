/* @layer shared-storage @kind logic */
import type { ArchiveEntry } from './archive.type';
import { walkZip } from './walk-zip';

const unzip = async (bytes: Uint8Array): Promise<ArchiveEntry[]> => {
  const out: ArchiveEntry[] = [];
  await walkZip(bytes, { onEntry: (entry) => { out.push(entry); } });
  return out;
};

export { unzip };
