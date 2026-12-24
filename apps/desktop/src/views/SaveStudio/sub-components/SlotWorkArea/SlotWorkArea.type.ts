/* @layer renderer-components @kind types */
import type { ComponentType } from 'react';
import type { SramCopy } from '@app/storage/sram-backups';
import type { LiveApply } from '../../behavior/live-apply.type';
import type { SaveSession, StudioTabProps } from '../../behavior/studio-tab.type';
import type { FoundSlot, SlotActions, SlotDialog, SlotNotice, SlotRef } from '../../SaveStudio.type';

interface SlotWorkAreaProps {
  found: FoundSlot;
  backups: readonly SramCopy[];
  actions: SlotActions;
  session: SaveSession;
  live: LiveApply;
  onSave: () => void;
  onDialog: (dialog: SlotDialog) => void;
  onImport: (target: SlotRef) => void;
}

interface SlotBodyProps {
  found: FoundSlot;
  actions: SlotActions;
  session: SaveSession;
  Body: ComponentType<StudioTabProps> | null;
  focus: string | null;
  onGoTo: (fieldId: string) => void;
  tabOf: StudioTabProps['tabOf'];
  onDialog: (dialog: SlotDialog) => void;
  onImport: (target: SlotRef) => void;
}

interface SidePanelBodyProps {
  session: SaveSession;
  backups: readonly SramCopy[];
  locked: boolean;
  busy: boolean;
  onRestore: (backup: SramCopy) => void;
  onGoTo: (fieldId: string) => void;
}

interface PresetsLayerProps {
  open: boolean;
  session: SaveSession;
  onClose: () => void;
}

interface ManualSaveLayerProps {
  open: boolean;
  target: SlotRef;
  fileName: string | null;
  session: SaveSession;
  onClose: () => void;
}

interface DraftStatusProps {
  pending: number;
  warnings: number;
  notice: SlotNotice | null;
}

export type { DraftStatusProps, ManualSaveLayerProps, PresetsLayerProps, SidePanelBodyProps, SlotBodyProps, SlotWorkAreaProps };
