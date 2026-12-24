/* @layer renderer-components @kind types */
import type { DialogueEntry, LegacyVariableIndex as VariableIndex } from '@rotp/languages';
import type { EntryWords } from '@rotp/design/packs';
import type { EntryIssueMap } from '../language-editor.type';
import type { EntryText } from './entry-text';
import type { SetWork } from './line-work';

type SelectionParams = {
  dialogue: DialogueEntry[];
  selected: number | null;
  text: EntryText;
  work: SetWork;
  variables: VariableIndex;
  issues: EntryIssueMap;
  words: EntryWords;
};

export type { SelectionParams };
