/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import { listSramBackups } from './list-sram-backups';
import { sramBackupPath } from './sram-backup-path';
import { SRAM_BACKUP_KEEP, SRAM_LOAD_BACKUP_KEEP } from './sram-backups.constants';

const pruneSramBackups = async (profileId: string): Promise<void> => {
  const files = platformFiles();
  const backups = await listSramBackups(profileId);
  const stale = [
    ...backups.filter(({ reason }) => reason !== 'before-load').slice(SRAM_BACKUP_KEEP),
    ...backups.filter(({ reason }) => reason === 'before-load').slice(SRAM_LOAD_BACKUP_KEEP),
  ];
  await Promise.all(stale.map((backup) => files.remove(sramBackupPath.file(profileId, backup.id))));
};

export { pruneSramBackups };
