/* @layer renderer-components @kind types */
import type { LanguageSet, Token } from '@rotp/languages';
import type { EntryText } from './entry-text';
import type { SetWork } from './line-work';

type UnsavedLinesParams = {
  set: LanguageSet | null;
  readOnly: boolean;
  text: EntryText;
  setEntryTokens: (id: number, tokens: Token[]) => void;
  saveSet: () => Promise<void>;
};

type UnsavedLines = {
  work: SetWork;
  unsavedLines: number;
  saveNow: () => Promise<void>;
};

export type { UnsavedLines, UnsavedLinesParams };
