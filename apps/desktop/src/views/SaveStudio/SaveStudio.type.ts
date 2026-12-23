/* @layer renderer-components @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { SlotStatus, SramSlot } from '@rotp/game-core';
import type { Profile } from '@app/profiles/types';
import type { SramBackup } from '@app/storage/sram-backups';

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

interface StudioTabEntry {
  id: string;
  label: Message;
  order: number;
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
  restoreBackup: (profileId: string, backup: SramBackup) => Promise<boolean>;
}

type SramChange = (current: Uint8Array) => Uint8Array | null;

type SlotDialog =
  | { type: 'none' }
  | { type: 'create'; target: SlotRef }
  | { type: 'duplicate'; source: SlotRef }
  | { type: 'erase'; target: SlotRef }
  | { type: 'import'; target: SlotRef; source: ImportSource }
  | { type: 'invalid'; detail: string }
  | { type: 'restore'; profileId: string; backup: SramBackup };

export type {
  ExportResult, FoundSlot, ImportSource, ProfileSlots, RunningLockParams, SaveStudioProps, SlotActions, SlotDialog, SlotEntry, SlotFacts,
  SlotLibraryParams, SlotNotice, SlotRef, SramChange, SramTaskParams, StudioTabEntry,
};
