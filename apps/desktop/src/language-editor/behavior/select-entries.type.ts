/* @layer renderer-components @kind types */
import type { DialogueEntry } from '@rotp/languages';
import type { EntryIssueMap } from '../language-editor.type';
import type { EntryFilter } from '../sub-components/DialogueTab.type';
import type { SetWork } from './line-work';

type SelectParams = {
  entries: DialogueEntry[];
  filter: EntryFilter;
  issues: EntryIssueMap;
  work: SetWork;
};

export type { SelectParams };
