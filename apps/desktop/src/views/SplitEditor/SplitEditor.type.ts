/* @layer renderer-components @kind types */
import type { ListedSplit, SplitLists } from '@rotp/run-record';

type ListsChange = (kept: SplitLists) => SplitLists;

type SplitsChange = (splits: readonly ListedSplit[]) => ListedSplit[];

interface SplitEditorState {
  draft: SplitLists | null;
  edit: (change: ListsChange) => void;
  editSplits: (change: SplitsChange) => void;
  save: () => Promise<void>;
}

interface SplitEditorDialogProps {
  open: boolean;
  onClose: () => void;
}

interface SplitListBarProps {
  draft: SplitLists;
  edit: (change: ListsChange) => void;
}

interface SplitListRowsProps {
  splits: readonly ListedSplit[];
  editSplits: (change: SplitsChange) => void;
}

interface SplitListRowProps {
  split: ListedSplit;
  editSplits: (change: SplitsChange) => void;
}

interface SplitEventPickerProps {
  editSplits: (change: SplitsChange) => void;
}

export type {
  ListsChange, SplitEditorDialogProps, SplitEditorState, SplitEventPickerProps, SplitListBarProps, SplitListRowProps,
  SplitListRowsProps, SplitsChange,
};
