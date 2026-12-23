/* @layer renderer-lib @kind logic */
import { SRAM_BYTES } from '@rotp/game-core';
import { portSaveStore } from '../saves-store/port-save-store';
import { backupSram } from './backup-sram';
import { bytesEqual } from './bytes-equal';
import type { SramCommit, SramCommitResult } from './sram-backups.type';

const currentSram = async (profileId: string): Promise<Uint8Array> =>
  (await portSaveStore.store().sram.read(profileId)) ?? new Uint8Array(SRAM_BYTES);

const commitSram = async ({ profileId, reason, slot, change }: SramCommit): Promise<SramCommitResult> => {
  const sram = portSaveStore.store().sram;
  const current = await currentSram(profileId);
  const next = change(current);
  if (next === null) return { ok: false, failure: 'refused' };
  const backup = await backupSram(profileId, current, reason, slot);
  await sram.write(profileId, next);
  const written = await sram.read(profileId);
  if (written !== null && bytesEqual(written, next)) return { ok: true, bytes: written, backup };
  await sram.write(profileId, current);
  return { ok: false, failure: 'mismatch' };
};

export { commitSram };
