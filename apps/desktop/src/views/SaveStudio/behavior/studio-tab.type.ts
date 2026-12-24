/* @layer renderer-components @kind types */
import type { ComponentType } from 'react';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { ChangeRequest, LabelArgs, SaveDraft, SaveField, SaveWarning, SettleLinks, WarnBlock } from '@rotp/game-core';
import type { CheckId, CheckRecord } from '@rotp/game-data';
import type { WriteRefusal } from '@rotp/navigation';
import type { FoundSlot, SlotActions, SlotMove, SlotRef } from '../SaveStudio.type';

interface StudioTabRef {
  id: string;
  label: string;
}

interface StudioTabProps {
  block: Uint8Array;
  base: Uint8Array;
  readOnly: boolean;
  warnings: readonly SaveWarning[];
  change: (change: ChangeRequest) => void;
  spritesBase: string;
  focus: string | null;
  onGoTo: (fieldId: string) => void;
  tabOf: (fieldId: string) => StudioTabRef | null;
}

interface StudioTabDef {
  id: string;
  label: Message;
  order: number;
  Component: ComponentType<StudioTabProps> | null;
  owns: (field: SaveField) => boolean;
}

interface DraftSource {
  key: string;
  block: Uint8Array;
}

interface DraftSession {
  key: string;
  draft: SaveDraft;
}

interface SaveDraftParams {
  source: DraftSource | null;
  settle: readonly SettleLinks[];
  warn: readonly WarnBlock[];
  readOnly: boolean;
}

interface SaveSession {
  draft: SaveDraft | null;
  readOnly: boolean;
  dirty: boolean;
  pending: number;
  warnings: readonly SaveWarning[];
  canUndo: boolean;
  canRedo: boolean;
  change: (change: ChangeRequest) => void;
  undo: () => void;
  redo: () => void;
  revert: () => void;
}

interface SaveAskParams {
  warnings: readonly SaveWarning[];
  dirty: boolean;
  save: () => Promise<boolean>;
}

interface SaveAsk {
  open: boolean;
  warnings: readonly SaveWarning[];
  confirm: () => void;
  cancel: () => void;
}

interface FieldEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: ChangeRequest) => void;
}

type FieldChangeOf = (block: Uint8Array, field: SaveField, value: number) => ChangeRequest;

interface PaneActionsParams {
  found: FoundSlot;
  actions: SlotActions;
  session: SaveSession;
  onSave: () => void;
  onPresets: () => void;
}

interface StudioSessionParams {
  images: ReadonlyMap<string, Uint8Array | null> | null;
  selected: SlotRef | null;
  locked: boolean;
  saveFile: SlotActions['saveFile'];
  onMove: (move: SlotMove) => void;
}

type CheckRefusals = ReadonlyMap<CheckId, WriteRefusal>;

interface ChecksChangeParams {
  checks: readonly CheckRecord[];
  done: boolean;
  block: Uint8Array;
  labelKey: string;
  labelArgs?: LabelArgs;
}

export type {
  CheckRefusals, ChecksChangeParams, DraftSession, DraftSource, FieldChangeOf, FieldEditProps, PaneActionsParams, SaveAsk, SaveAskParams,
  SaveDraftParams, SaveSession, StudioSessionParams, StudioTabDef, StudioTabProps, StudioTabRef,
};
