/* @layer renderer-lib @kind logic */
import { log } from '../../log-bus';
import { portSaveStore } from '../saves-store/port-save-store';
import { backupSram } from './backup-sram';
import { bytesEqual } from './bytes-equal';
import { listSramBackups } from './list-sram-backups';
import { readSramCopy } from './read-sram-copy';

const keepFilesBeforeLoad = async (profileId: string): Promise<void> => {
  try {
    const current = await portSaveStore.store().sram.read(profileId);
    if (current === null) return;
    const newest = (await listSramBackups(profileId))[0];
    if (newest !== undefined && bytesEqual(await readSramCopy(profileId, newest.id), current)) return;
    await backupSram(profileId, current, 'before-load');
  } catch (error) {
    log.app(`No backup of the save files before the load: ${error instanceof Error ? error.message : String(error)}`, 'error');
  }
};

export { keepFilesBeforeLoad };
