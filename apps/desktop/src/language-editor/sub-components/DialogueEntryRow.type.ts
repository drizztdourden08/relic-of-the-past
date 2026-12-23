/* @layer renderer-components @kind types */
import type { DialogueEntry, EntryIssue } from '@rotp/languages';
import type { EntryViewMode, EntryWords, PreviewWords } from '@rotp/design/packs';
import type { LineWork } from '../behavior/line-work';
import type { DialogueRowShared } from './DialogueTab.type';

type DialogueEntryRowProps = DialogueRowShared & {
  entry: DialogueEntry;
  issues: EntryIssue[] | undefined;
  work: LineWork;
  open: boolean;
  mode: EntryViewMode;
  words: EntryWords;
  previewWords: PreviewWords;
};

export type { DialogueEntryRowProps };
