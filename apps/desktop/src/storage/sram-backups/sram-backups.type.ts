/* @layer renderer-lib @kind types */
import type { SramSlot } from '@rotp/game-core';

type SramBackupReason =
  | 'before-create' | 'before-rename' | 'before-duplicate' | 'before-erase' | 'before-import' | 'before-restore' | 'before-save'
  | 'before-load';

interface SramCopy {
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
  isLocked: () => boolean;
}

type SramCommitFailure = 'refused' | 'locked' | 'mismatch' | 'not-restored';

type SramCommitResult =
  | { ok: true; bytes: Uint8Array; backup: SramCopy }
  | { ok: false; failure: SramCommitFailure };

export type { SramBackupReason, SramCommit, SramCommitFailure, SramCommitResult, SramCopy };
