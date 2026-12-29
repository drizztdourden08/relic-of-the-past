/* @layer renderer-lib @kind logic */
import { MSUL_MANIFEST_NAME } from '@rotp/hub-contracts';
import { alttpMsuConfig, writeTrackFile } from '@rotp/msu';
import { platformFiles } from '../platform-files';
import type { ImportReport } from '../import-job';
import { walkZipFile } from './file-zip';

const copyMsulTracks = async (file: Blob, pack: string, report: ImportReport): Promise<Set<string>> => {
  const written = new Set<string>();
  await walkZipFile(file, {
    accept: (name) => name !== MSUL_MANIFEST_NAME,
    onEntry: async (entry, position, total) => {
      if (!written.has(entry.name)) await writeTrackFile(alttpMsuConfig, platformFiles(), pack, entry);
      written.add(entry.name);
      report.count('copy', position, total);
    },
  });
  return written;
};

export { copyMsulTracks };
