/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { alttpMsuConfig, installMsulPack } from '@rotp/msu';
import type { InstallResult } from '@rotp/msu';
import { platformFiles } from '../platform-files';
import { runImportJob } from '../import-job';
import type { ImportReport } from '../import-job';
import { copyMsulTracks } from './copy-msul-tracks';
import { deleteMsuPack } from './delete-msu-pack';
import { msulManifestZip } from './msul-manifest-zip';

const install = async (file: Blob, desiredName: string | undefined, report: ImportReport): Promise<InstallResult> => {
  const installed = await installMsulPack(alttpMsuConfig, platformFiles(), await msulManifestZip(file), { desiredName });
  const written = await copyMsulTracks(file, installed.pack, report).catch(async (error: unknown) => {
    await deleteMsuPack(installed.pack);
    throw error;
  });
  const missingFiles = installed.missingFiles.filter((name) => !written.has(name));
  return { ...installed, fileCount: written.size, missingFiles };
};

const installMsulFile = (file: Blob, desiredName?: string): Promise<InstallResult> =>
  runImportJob({
    kind: 'msu',
    title: msg('data-manager:jobs.import-music-pack'),
    work: (report) => install(file, desiredName, report),
  });

export { installMsulFile };
