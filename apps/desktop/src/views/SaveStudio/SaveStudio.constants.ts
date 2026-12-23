/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { SlotStatus, SramSlot } from '@rotp/game-core';
import type { SramBackupReason } from '@app/storage/sram-backups';
import type { SlotDialog } from './SaveStudio.type';

const LIST_STORAGE_KEY = 'save-studio.list';

const BACKUPS_PANEL = { storageKey: 'save-studio.backups', width: 320, minWidth: 256, maxWidth: 480 };

const SRAM_FILE_EXTENSIONS = ['srm', 'sav', 'dat'];

const EXPORT_EXTENSION = 'srm';

const EXPORT_SLOT: SramSlot = 0;

const HEARTS_OFFSET = 0x36c;

const HEART_UNITS = 8;

const RUPEES_OFFSET = 0x362;

const BYTE_BITS = 8;

const NO_DIALOG: SlotDialog = { type: 'none' };

const SLOT_STATUS: Record<SlotStatus, { tone: StatusTone; label: Message }> = {
  valid: { tone: 'success', label: msg('save-studio:status.valid') },
  'mirror-only': { tone: 'warning', label: msg('save-studio:status.mirror-only') },
  damaged: { tone: 'danger', label: msg('save-studio:status.damaged') },
  empty: { tone: 'neutral', label: msg('save-studio:status.empty') },
};

const BACKUP_REASONS: Record<SramBackupReason, Message> = {
  'before-create': msg('save-studio:backups.reason.before-create'),
  'before-rename': msg('save-studio:backups.reason.before-rename'),
  'before-duplicate': msg('save-studio:backups.reason.before-duplicate'),
  'before-erase': msg('save-studio:backups.reason.before-erase'),
  'before-import': msg('save-studio:backups.reason.before-import'),
  'before-restore': msg('save-studio:backups.reason.before-restore'),
  'before-save': msg('save-studio:backups.reason.before-save'),
};

export {
  BACKUPS_PANEL, BACKUP_REASONS, BYTE_BITS, EXPORT_EXTENSION, EXPORT_SLOT, HEARTS_OFFSET, HEART_UNITS, LIST_STORAGE_KEY, NO_DIALOG,
  RUPEES_OFFSET, SLOT_STATUS, SRAM_FILE_EXTENSIONS,
};
