/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { BlockDoc, DialogueEntry, EntryIssue, RowFit, Token, LegacyVariableIndex as VariableIndex } from '@rotp/languages';
import type { DialogueContext, TriggerSourceRow } from '@rotp/game-data';
import type { EntryWords, NativeCode } from './entry-words.type';
import type { EntryLayout, EntryViewMode } from '../../behavior/language-behavior.type';

type MetaRow = {
  key: string;
  label: string;
  value: string;
  mono?: boolean;
  absent?: boolean;
};

type TriggerFacts = {
  by: TriggerSourceRow['by'] | null;
  who: string;
  where: string;
  native: NativeCode | null;
  alsoNames: string[];
  citation: string;
};

type MetaParams = {
  tokens: Token[];
  facts: TriggerFacts;
  context: DialogueContext | null;
  blocks: BlockDoc;
  lineCount: number;
  variables: VariableIndex;
  words: EntryWords;
};

type EntryRowModel = {
  id: number;
  idLabel: string;
  who: string;
  trigger: string;
  size: string;
  choice: string;
  choiceDetail: string;
  excerpt: string;
  issues: string[];
};

type EntryRowParams = {
  entry: DialogueEntry;
  blocks: BlockDoc;
  lineCount: number;
  variables: VariableIndex;
  issues?: EntryIssue[];
  words: EntryWords;
  highlight: string;
};

type EntryTally = {
  insertsName: boolean;
  digits: number;
  terms: string[];
  waits: number;
  pauses: number;
};

type FitChip = {
  label: string;
  variant: 'success' | 'warning' | 'danger';
  detail: string;
};

type EntryCardCollapsedProps = {
  model: EntryRowModel;
  rows: RowFit[];
  words: EntryWords;
  unsaved: boolean;
  highlight: string;
  onOpen: (id: number) => void;
};

type EntryListItemProps = {
  entry: DialogueEntry;
  layout: EntryLayout;
  variables: VariableIndex;
  issues?: EntryIssue[];
  open: boolean;
  mode: EntryViewMode;
  modes?: readonly EntryViewMode[];
  showFacts?: boolean;
  words?: EntryWords;
  unsaved?: boolean;
  highlight?: string;
  editor?: ReactNode;
  preview?: ReactNode;
  onOpen: (id: number) => void;
  onClose: (id: number) => void;
  onModeChange: (id: number, mode: EntryViewMode) => void;
};

type EntryMetaPanelProps = {
  rows: MetaRow[];
  issues: string[];
};

type EntryPanelProps = {
  idLabel: string;
  who: string;
  metaRows: MetaRow[] | null;
  issues: string[];
  mode: EntryViewMode;
  modes?: readonly EntryViewMode[];
  words: EntryWords;
  unsaved: boolean;
  onModeChange: (mode: EntryViewMode) => void;
  onClose: () => void;
  children: ReactNode;
};

type ReadViewProps = {
  prose: string;
  note?: string;
  emptyWords: string;
  highlight?: string;
};

type ViewModeSwitchProps = {
  value: EntryViewMode;
  modes?: readonly EntryViewMode[];
  labels: Record<EntryViewMode, string>;
  onChange: (mode: EntryViewMode) => void;
};

type EntryFactsProps = {
  entry: DialogueEntry;
  layout: EntryLayout;
  variables: VariableIndex;
  issues?: EntryIssue[];
  words?: EntryWords;
};

export type {
  EntryCardCollapsedProps, EntryFactsProps, EntryListItemProps, EntryMetaPanelProps, EntryPanelProps, EntryRowModel, EntryRowParams, EntryTally, FitChip, MetaParams,
  MetaRow, ReadViewProps, TriggerFacts, ViewModeSwitchProps,
};
