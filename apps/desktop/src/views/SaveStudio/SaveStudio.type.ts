/* @layer renderer-components @kind types */
import type { ByteWrite, SaveDraft, SlotStatus, SramSlot } from '@rotp/game-core';
import type { Profile } from '@app/profiles/types';
import type { SramBackup, SramCommitResult } from '@app/storage/sram-backups';

interface SaveStudioProps {
  profiles: readonly Profile[];
  isGameRunning: boolean;
  runningProfileId: string | null;
}

interface SlotRef {
  profileId: string;
  slot: SramSlot;
}

interface SlotFacts {
  hearts: number;
  rupees: number;
}

interface SlotEntry {
  slot: SramSlot;
  status: SlotStatus;
  name: string | null;
  facts: SlotFacts | null;
  mirrorMatches: boolean;
}

interface ProfileSlots {
  profile: Profile;
  locked: boolean;
  slots: readonly SlotEntry[];
}

interface FoundSlot {
  group: ProfileSlots;
  entry: SlotEntry;
}

interface SlotNotice {
  ok: boolean;
  message: string;
}

interface ImportSource {
  fileName: string;
  bytes: Uint8Array;
  files: readonly SlotEntry[];
}

interface SlotExportParams {
  fail: (message: string) => boolean;
  setNotice: (notice: SlotNotice | null) => void;
}

interface SaveCommitParams {
  target: SlotRef | null;
  draft: SaveDraft | null;
  saveFile: (target: SlotRef, writes: readonly ByteWrite[]) => Promise<boolean>;
}

interface SlotMove {
  target: SlotRef;
  create: boolean;
}

interface SlotLeaveParams {
  selected: SlotRef | null;
  dirty: boolean;
  save?: () => Promise<boolean>;
  onMove: (move: SlotMove) => void;
}

interface ExportResult {
  saved: boolean;
  name: string;
  error: string | null;
}

interface RunningLockParams {
  isGameRunning: boolean;
  runningProfileId: string | null;
}

interface SlotLibraryParams {
  profiles: readonly Profile[];
  isGameRunning: boolean;
  isLocked: (profileId: string) => boolean;
}

interface SramTaskParams {
  isLocked: (profileId: string) => boolean;
  onChanged: () => void;
}

interface SlotActions {
  busy: boolean;
  notice: SlotNotice | null;
  clearNotice: () => void;
  createFile: (target: SlotRef, name: string) => Promise<boolean>;
  renameFile: (target: SlotRef, name: string) => Promise<boolean>;
  duplicateFile: (source: SlotRef, target: SlotRef) => Promise<boolean>;
  eraseFile: (target: SlotRef) => Promise<boolean>;
  importFile: (target: SlotRef, source: ImportSource, from: SramSlot) => Promise<boolean>;
  exportFile: (source: SlotRef, name: string | null) => Promise<void>;
  saveFile: (target: SlotRef, writes: readonly ByteWrite[]) => Promise<boolean>;
  restoreBackup: (profileId: string, backup: SramBackup) => Promise<boolean>;
}

type SramChange = (current: Uint8Array) => Uint8Array | null;

type SramTask = (isLocked: () => boolean) => Promise<SramCommitResult>;

type SlotDialog =
  | { type: 'none' }
  | { type: 'create'; target: SlotRef }
  | { type: 'duplicate'; source: SlotRef }
  | { type: 'erase'; target: SlotRef }
  | { type: 'import'; target: SlotRef; source: ImportSource }
  | { type: 'invalid'; detail: string }
  | { type: 'restore'; profileId: string; backup: SramBackup };

export type {
  ExportResult, FoundSlot, ImportSource, ProfileSlots, RunningLockParams, SaveCommitParams, SaveStudioProps, SlotActions,
  SlotDialog, SlotEntry, SlotExportParams, SlotFacts, SlotLeaveParams, SlotLibraryParams, SlotMove, SlotNotice, SlotRef, SramChange,
  SramTask, SramTaskParams,
};
