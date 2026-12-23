/* @layer renderer-components @kind types */
import type { SramSlot } from '@rotp/game-core';
import type { ImportSource, ProfileSlots, SlotActions, SlotDialog, SlotEntry, SlotRef } from '../../SaveStudio.type';

interface SlotDialogsProps {
  dialog: SlotDialog;
  groups: readonly ProfileSlots[];
  actions: SlotActions;
  onClose: () => void;
}

interface NewFileDialogProps {
  file: number;
  onCreate: (name: string) => void;
  onClose: () => void;
}

interface DuplicateDialogProps {
  source: SlotRef;
  groups: readonly ProfileSlots[];
  onDuplicate: (target: SlotRef) => void;
  onClose: () => void;
}

interface ImportDialogProps {
  source: ImportSource;
  file: number;
  replaced: SlotEntry | null;
  onImport: (from: SramSlot) => void;
  onClose: () => void;
}

interface ConfirmDialogsProps {
  dialog: SlotDialog;
  groups: readonly ProfileSlots[];
  onErase: (target: SlotRef) => void;
  onRestore: () => void;
  onClose: () => void;
}

export type { ConfirmDialogsProps, DuplicateDialogProps, ImportDialogProps, NewFileDialogProps, SlotDialogsProps };
