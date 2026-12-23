/* @layer renderer-lib @kind types */
import type { SramSlot } from '@rotp/game-core';

type SramBackupReason =
  | 'before-create' | 'before-rename' | 'before-duplicate' | 'before-erase' | 'before-import' | 'before-restore' | 'before-save';

interface SramBackup {
  id: string;
  savedAt: number;
  reason: SramBackupReason;
  slot: SramSlot | null;
}

interface SramCommit {
  profileId: string;
  reason: SramBackupReason;
  slot: SramSlot | null;
  change: (current: Uint8Array) => Uint8Array | null;
}

type SramCommitFailure = 'refused' | 'mismatch';

type SramCommitResult =
  | { ok: true; bytes: Uint8Array; backup: SramBackup }
  | { ok: false; failure: SramCommitFailure };

export type { SramBackup, SramBackupReason, SramCommit, SramCommitFailure, SramCommitResult };
