/* @layer renderer-components @kind types */
import type { DialogueEntry, Token } from '@rotp/languages';
import type { SetWork } from './line-work';

type EntryDraftParams = {
  setId: string | null;
  entries: DialogueEntry[];
  work: SetWork;
  startOf: (entry: DialogueEntry) => Token[];
  onCommit: (id: number, tokens: Token[]) => void;
};

type EntryDraftActions = {
  setTokens: (id: number, tokens: Token[]) => void;
  commit: (id: number) => void;
  cancel: (id: number) => void;
  undo: (id: number) => void;
  redo: (id: number) => void;
};

export type { EntryDraftActions, EntryDraftParams };
