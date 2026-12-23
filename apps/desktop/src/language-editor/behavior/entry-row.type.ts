/* @layer renderer-components @kind types */
import type { DialogueEntry, Token } from '@rotp/languages';
import type { EntryDraftActions } from './entry-draft.type';
import type { EntryText } from './entry-text';
import type { LineWork } from './line-work';
import type { OriginalLookup } from './original-lines';

type EntryRowParams = {
  entry: DialogueEntry;
  text: EntryText;
  work: LineWork;
  lines: EntryDraftActions;
  originalOf: OriginalLookup;
};

type LineActionParams = Pick<EntryRowParams, 'entry' | 'lines' | 'originalOf'>;

type LineActions = {
  onChangeTokens: (tokens: Token[]) => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onSave: () => void;
  onCancel: () => void;
};

export type { EntryRowParams, LineActionParams, LineActions };
