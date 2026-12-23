/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import { sramBackupId } from './sram-backup-id';
import { sramBackupPath } from './sram-backup-path';
import type { SramBackup } from './sram-backups.type';

const listSramBackups = async (profileId: string): Promise<SramBackup[]> => {
  const files = platformFiles();
  const dir = sramBackupPath.dir(profileId);
  if (!(await files.exists(dir))) return [];
  const names = await files.list(dir);
  return names
    .map((name) => sramBackupId.parse(name))
    .filter((backup) => backup !== null)
    .sort((a, b) => b.savedAt - a.savedAt);
};

export { listSramBackups };
