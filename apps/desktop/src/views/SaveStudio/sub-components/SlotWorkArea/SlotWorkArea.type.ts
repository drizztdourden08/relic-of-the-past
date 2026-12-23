/* @layer renderer-components @kind types */
import type { SramBackup } from '@app/storage/sram-backups';
import type { FoundSlot, SlotActions, SlotDialog, SlotRef } from '../../SaveStudio.type';

interface SlotWorkAreaProps {
  found: FoundSlot;
  backups: readonly SramBackup[];
  actions: SlotActions;
  onDialog: (dialog: SlotDialog) => void;
  onImport: (target: SlotRef) => void;
}

export type { SlotWorkAreaProps };
