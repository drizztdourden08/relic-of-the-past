/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message, MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { SaveWarning, SlotStatus, SramSlot } from '@rotp/game-core';
import type { SramBackupReason, SramCopy } from '@app/storage/sram-backups';
import type { SlotDialog } from './SaveStudio.type';

const LIST_STORAGE_KEY = 'save-studio.list';

const LIST_WIDTH = 256;

const SIDE_PANEL = { storageKey: 'save-studio.side', width: 288, minWidth: 256, maxWidth: 480 };

const NO_WARNINGS: readonly SaveWarning[] = [];

const NO_BACKUPS: readonly SramCopy[] = [];

const ROOM_WORD_BYTES = 2;

const KEY_MARK = ':';

const REFUSAL_KEY_PREFIX = 'save-studio-checks:refusal.';

const CHECK_DONE_KEY: MessageKey = 'save-studio-checks:change.done';

const CHECK_NOT_DONE_KEY: MessageKey = 'save-studio-checks:change.not-done';

const DUNGEON_NUMBER_KEY: MessageKey = 'save-fields:dungeon.number';

const ON_KEY: MessageKey = 'save-studio-changes:value.on';

const OFF_KEY: MessageKey = 'save-studio-changes:value.off';

const LINKED_KEY: MessageKey = 'save-studio-changes:changes.linked';

const WARNING_KEYS: Record<'range' | 'choice' | 'other', MessageKey> = {
  range: 'save-studio-changes:warnings.out-of-range.range',
  choice: 'save-studio-changes:warnings.out-of-range.choice',
  other: 'save-studio-changes:warnings.other',
};

const PALACE_STEP = 2;

const SEWERS_PALACE_INDEX = 0;

const SEWERS_REGION_ID = 'region-172';

const HEX_RADIX = 16;

const OFFSET_DIGITS = 3;

const SRAM_FILE_EXTENSIONS = ['srm', 'sav', 'dat'];

const EXPORT_EXTENSION = 'srm';

const EXPORT_SLOT: SramSlot = 0;

const CAPACITY_FIELD_ID = 'counter.health-capacity';

const HEART_UNITS = 8;

const RUPEES_FIELD_ID = 'counter.rupees';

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
  'before-load': msg('save-studio:backups.reason.before-load'),
};

export {
  BACKUP_REASONS, CAPACITY_FIELD_ID, CHECK_DONE_KEY, CHECK_NOT_DONE_KEY, DUNGEON_NUMBER_KEY, EXPORT_EXTENSION, EXPORT_SLOT,
  HEART_UNITS, HEX_RADIX, KEY_MARK, LINKED_KEY, LIST_STORAGE_KEY, LIST_WIDTH, NO_BACKUPS, NO_DIALOG, NO_WARNINGS, OFFSET_DIGITS, OFF_KEY,
  ON_KEY, PALACE_STEP, REFUSAL_KEY_PREFIX, ROOM_WORD_BYTES, RUPEES_FIELD_ID, SEWERS_PALACE_INDEX, SEWERS_REGION_ID, SIDE_PANEL, SLOT_STATUS,
  SRAM_FILE_EXTENSIONS, WARNING_KEYS,
};
