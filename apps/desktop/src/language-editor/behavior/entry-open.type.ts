/* @layer renderer-components @kind types */
import type { EntryViewMode, EntryViewState } from '@rotp/design/packs';
import type { SetWork } from './line-work';

type EntryOpenState = {
  view: EntryViewState;
  selected: number | null;
  open: (id: number) => void;
  close: (id: number) => void;
  setMode: (id: number, mode: EntryViewMode) => void;
};

type EntryOpenParams = { work: SetWork };

export type { EntryOpenParams, EntryOpenState };
