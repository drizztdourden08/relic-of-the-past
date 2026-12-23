/* @layer renderer-lib @kind logic */
import type { SramSlot } from '@rotp/game-core';
import { platformFiles } from '../platform-files';
import { bytesEqual } from './bytes-equal';
import { listSramBackups } from './list-sram-backups';
import { pruneSramBackups } from './prune-sram-backups';
import { sramBackupId } from './sram-backup-id';
import { sramBackupPath } from './sram-backup-path';
import type { SramBackup, SramBackupReason } from './sram-backups.type';

const backupSram = async (
  profileId: string, bytes: Uint8Array, reason: SramBackupReason, slot: SramSlot | null = null,
): Promise<SramBackup> => {
  const files = platformFiles();
  await files.mkdir(sramBackupPath.dir(profileId));
  const newest = (await listSramBackups(profileId))[0];
  const savedAt = Math.max(Date.now(), (newest?.savedAt ?? 0) + 1);
  const backup: SramBackup = { id: sramBackupId.compose(savedAt, reason, slot), savedAt, reason, slot };
  const path = sramBackupPath.file(profileId, backup.id);
  await files.writeBytes(path, bytes);
  if (!bytesEqual(await files.readBytes(path), bytes)) throw new Error(`The backup ${path} did not read back as written`);
  await pruneSramBackups(profileId);
  return backup;
};

export { backupSram };
