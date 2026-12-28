/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ArchiveEntry } from '@rotp/roms';
import type { MsuResult } from '@app/ipc/msu-contract';
import { platformFiles } from '../platform-files';
import { errorText, failureLine } from '../localized-error';
import { runImportJob } from '../import-job';
import type { ImportReport } from '../import-job';
import { isZipFile, walkZipFile } from './file-zip';
import { MSU_TRACK_PATTERN, NO_TRACKS_ERROR } from './msu-store.constants';
import type { MsuUpload } from './msu-store.type';

const isTrack = (name: string): boolean => MSU_TRACK_PATTERN.test(name);

const install = async (pack: string, { file, name }: MsuUpload, report: ImportReport): Promise<MsuResult> => {
  const store = async (track: ArchiveEntry, position: number, total: number): Promise<void> => {
    await platformFiles().writeBytes(`msu/${pack}/${track.name}`, track.bytes);
    report.count('copy', position, total);
  };
  if (await isZipFile(file)) {
    const fileCount = await walkZipFile(file, { accept: isTrack, onEntry: store });
    return fileCount === 0 ? { success: false, error: NO_TRACKS_ERROR } : { success: true, fileCount };
  }
  if (!isTrack(name)) return { success: false, error: NO_TRACKS_ERROR };
  await store({ name, bytes: new Uint8Array(await file.arrayBuffer()) }, 1, 1);
  return { success: true, fileCount: 1 };
};

const failureOf = (result: MsuResult): string | null => {
  if (result.success || result.error === undefined) return null;
  return failureLine(result.error);
};

const installMsuTracks = async (pack: string, read: (report: ImportReport) => Promise<MsuUpload>): Promise<MsuResult> => {
  try {
    return await runImportJob({
      kind: 'msu',
      title: msg('data-manager:jobs.import-music-pack'),
      work: async (report) => install(pack, await read(report), report),
      failureOf,
    });
  } catch (err) {
    return { success: false, error: errorText(err) };
  }
};

export { installMsuTracks };
