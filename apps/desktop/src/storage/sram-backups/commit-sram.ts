/* @layer renderer-lib @kind logic */
import { SRAM_BYTES } from '@rotp/game-core';
import { portSaveStore } from '../saves-store/port-save-store';
import { backupSram } from './backup-sram';
import { writeSramChecked } from './write-sram-checked';
import type { SramCommit, SramCommitResult } from './sram-backups.type';

const currentSram = async (profileId: string): Promise<Uint8Array> =>
  (await portSaveStore.store().sram.read(profileId)) ?? new Uint8Array(SRAM_BYTES);

const commitSram = async ({ profileId, reason, slot, change, isLocked }: SramCommit): Promise<SramCommitResult> => {
  const current = await currentSram(profileId);
  const next = change(current);
  if (next === null || next.length < SRAM_BYTES) return { ok: false, failure: 'refused' };
  const backup = await backupSram(profileId, current, reason, slot);
  if (isLocked()) return { ok: false, failure: 'locked' };
  if (await writeSramChecked(profileId, next)) return { ok: true, bytes: next, backup };
  return { ok: false, failure: await writeSramChecked(profileId, current) ? 'mismatch' : 'not-restored' };
};

export { commitSram };
