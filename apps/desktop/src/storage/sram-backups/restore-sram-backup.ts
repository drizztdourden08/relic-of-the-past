/* @layer renderer-lib @kind logic */
import { commitSram } from './commit-sram';
import { readSramBackup } from './read-sram-backup';
import type { SramCommitResult } from './sram-backups.type';

const restoreSramBackup = async (profileId: string, id: string, isLocked: () => boolean): Promise<SramCommitResult> => {
  const bytes = await readSramBackup(profileId, id);
  if (bytes === null) return { ok: false, failure: 'refused' };
  return commitSram({ profileId, reason: 'before-restore', slot: null, change: () => bytes, isLocked });
};

export { restoreSramBackup };
