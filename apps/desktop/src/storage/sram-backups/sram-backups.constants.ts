/* @layer renderer-lib @kind constants */
import type { SramBackupReason } from './sram-backups.type';

const SRAM_FILE = 'sram.dat';
const SRAM_BACKUP_FOLDER = 'studio-backups';
const SRAM_BACKUP_KEEP = 10;
const SRAM_LOAD_BACKUP_KEEP = 5;
const SRAM_BACKUP_EXTENSION = 'srm';
const WHOLE_IMAGE_TAG = 'all';
const SRAM_BACKUP_ID_PARTS = 3;

const SRAM_BACKUP_REASONS: readonly SramBackupReason[] = [
  'before-create', 'before-rename', 'before-duplicate', 'before-erase', 'before-import', 'before-restore', 'before-save',
  'before-load',
];

export {
  SRAM_BACKUP_EXTENSION, SRAM_BACKUP_FOLDER, SRAM_BACKUP_ID_PARTS, SRAM_BACKUP_KEEP, SRAM_BACKUP_REASONS, SRAM_FILE,
  SRAM_LOAD_BACKUP_KEEP, WHOLE_IMAGE_TAG,
};
