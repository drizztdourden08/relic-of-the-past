/* @layer renderer-lib @kind logic */
import { savesDir } from '@rotp/game-core/save-paths';
import { SRAM_BACKUP_EXTENSION, SRAM_BACKUP_FOLDER } from './sram-backups.constants';

const dir = (profileId: string): string => `${savesDir(profileId)}/${SRAM_BACKUP_FOLDER}`;

const file = (profileId: string, id: string): string => `${dir(profileId)}/${id}.${SRAM_BACKUP_EXTENSION}`;

const sramBackupPath = { dir, file };

export { sramBackupPath };
