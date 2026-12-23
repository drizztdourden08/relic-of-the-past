/* @layer renderer-lib @kind logic */
import { SRAM_BYTES } from '@rotp/game-core';
import { portSaveStore } from '../saves-store/port-save-store';
import { backupSram } from './backup-sram';
import type { SramCommit, SramCommitResult } from './sram-backups.type';
import { undoSramWrite } from './undo-sram-write';
import { writeSramChecked } from './write-sram-checked';

const commitSram = async ({ profileId, reason, slot, change, isLocked }: SramCommit): Promise<SramCommitResult> => {
  const stored = await portSaveStore.store().sram.read(profileId);
  const current = stored ?? new Uint8Array(SRAM_BYTES);
  const next = change(current);
  if (next === null || next.length < SRAM_BYTES) return { ok: false, failure: 'refused' };
  const backup = await backupSram(profileId, current, reason, slot);
  if (isLocked()) return { ok: false, failure: 'locked' };
  if (await writeSramChecked(profileId, next)) return { ok: true, bytes: next, backup };
  return { ok: false, failure: await undoSramWrite(profileId, stored) ? 'mismatch' : 'not-restored' };
};

export { commitSram };
