/* @layer renderer-lib @kind logic */
import { commitSram } from './commit-sram';
import { readSramCopy } from './read-sram-copy';
import type { SramCommitResult } from './sram-backups.type';

const restoreSramCopy = async (profileId: string, id: string, isLocked: () => boolean): Promise<SramCommitResult> => {
  const bytes = await readSramCopy(profileId, id);
  if (bytes === null) return { ok: false, failure: 'refused' };
  return commitSram({ profileId, reason: 'before-restore', slot: null, change: () => bytes, isLocked });
};

export { restoreSramCopy };
