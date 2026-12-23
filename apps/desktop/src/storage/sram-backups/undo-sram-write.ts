/* @layer renderer-lib @kind logic */
import { log } from '../../log-bus';
import { platformFiles } from '../platform-files';
import { portSaveStore } from '../saves-store/port-save-store';
import { bytesEqual } from './bytes-equal';
import { sramBackupPath } from './sram-backup-path';
import { writeSramChecked } from './write-sram-checked';

const removeStarted = async (profileId: string): Promise<boolean> => {
  const files = platformFiles();
  const path = sramBackupPath.image(profileId);
  try {
    if (await files.exists(path)) await files.remove(path);
    return !(await files.exists(path));
  } catch (error) {
    log.app(`Removing the unfinished save file failed: ${error instanceof Error ? error.message : String(error)}`, 'error');
    return false;
  }
};

const isUntouched = async (profileId: string, stored: Uint8Array): Promise<boolean> => {
  try {
    return bytesEqual(await portSaveStore.store().sram.read(profileId), stored);
  } catch {
    return false;
  }
};

const undoSramWrite = async (profileId: string, stored: Uint8Array | null): Promise<boolean> => {
  if (stored === null) return removeStarted(profileId);
  return await isUntouched(profileId, stored) || writeSramChecked(profileId, stored);
};

export { undoSramWrite };
