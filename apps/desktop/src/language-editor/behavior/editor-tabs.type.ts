/* @layer renderer-components @kind types */
import type { TextGroup } from '@rotp/languages';

type EditorTabsParams = {
  dialogueCount: number;
  nameCount: number;
  issueCount: number;
  groups: TextGroup[];
};

export type { EditorTabsParams };
