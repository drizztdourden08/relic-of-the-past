/* @layer renderer-components @kind types */
import type { ComponentType } from 'react';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { NewChange, SaveDraft, SaveField, SaveWarning, SettleLinks, WarnBlock } from '@rotp/game-core';
import type { FoundSlot, SlotActions, SlotMove, SlotRef } from '../SaveStudio.type';

/** A tab as another tab names it: for a button that jumps there. */
interface StudioTabRef {
  id: string;
  label: string;
}

interface StudioTabProps {
  block: Uint8Array;
  base: Uint8Array;
  readOnly: boolean;
  warnings: readonly SaveWarning[];
  change: (change: NewChange) => void;
  spritesBase: string;
  focus: string | null;
  onGoTo: (fieldId: string) => void;
  /** The tab a jump to the field lands on. */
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
  /** True when the draft takes no change: a file of a running profile that is not the file in play. */
  readOnly: boolean;
  dirty: boolean;
  pending: number;
  warnings: readonly SaveWarning[];
  canUndo: boolean;
  canRedo: boolean;
  change: (change: NewChange) => void;
  undo: () => void;
  redo: () => void;
  revert: () => void;
}

/** What a control that edits the draft needs: the block it reads, the lock, and where its change goes. */
interface FieldEditProps {
  block: Uint8Array;
  readOnly: boolean;
  change: (change: NewChange) => void;
}

type FieldChangeOf = (block: Uint8Array, field: SaveField, value: number) => NewChange;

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

export type {
  DraftSession, DraftSource, FieldChangeOf, FieldEditProps, PaneActionsParams, SaveDraftParams, SaveSession, StudioSessionParams, StudioTabDef, StudioTabProps,
  StudioTabRef,
};
