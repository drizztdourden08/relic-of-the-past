/* @layer renderer-lib @kind logic */
import { SRAM_SLOTS } from '@rotp/game-core';
import type { SramSlot } from '@rotp/game-core';
import { SRAM_BACKUP_EXTENSION, SRAM_BACKUP_ID_PARTS, SRAM_BACKUP_REASONS, WHOLE_IMAGE_TAG } from './sram-backups.constants';
import type { SramBackup, SramBackupReason } from './sram-backups.type';

const slotOfTag = (tag: string): SramSlot | null | undefined =>
  (tag === WHOLE_IMAGE_TAG ? null : SRAM_SLOTS.find((slot) => String(slot) === tag));

const reasonOf = (text: string): SramBackupReason | undefined => SRAM_BACKUP_REASONS.find((reason) => reason === text);

const compose = (savedAt: number, reason: SramBackupReason, slot: SramSlot | null): string =>
  `${savedAt}.${reason}.${slot ?? WHOLE_IMAGE_TAG}`;

const parse = (fileName: string): SramBackup | null => {
  const suffix = `.${SRAM_BACKUP_EXTENSION}`;
  if (!fileName.endsWith(suffix)) return null;
  const id = fileName.slice(0, -suffix.length);
  const parts = id.split('.');
  if (parts.length !== SRAM_BACKUP_ID_PARTS) return null;
  const savedAt = Number(parts[0]);
  const reason = reasonOf(parts[1] ?? '');
  const slot = slotOfTag(parts[2] ?? '');
  if (!Number.isSafeInteger(savedAt) || reason === undefined || slot === undefined) return null;
  return { id, savedAt, reason, slot };
};

const sramBackupId = { compose, parse };

export { sramBackupId };
