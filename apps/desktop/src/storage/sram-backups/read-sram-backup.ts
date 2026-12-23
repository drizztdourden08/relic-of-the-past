/* @layer renderer-lib @kind logic */
import { platformFiles } from '../platform-files';
import { sramBackupPath } from './sram-backup-path';

const readSramBackup = (profileId: string, id: string): Promise<Uint8Array | null> =>
  platformFiles().readBytes(sramBackupPath.file(profileId, id));

export { readSramBackup };
