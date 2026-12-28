/* @layer renderer-components @kind types */
import type { DialogueEntry, LanguageSet } from '@rotp/languages';
import type { SetFontAssets, SetVariables } from '../../behavior/language-behavior.type';
import type { SetNames } from '../../behavior/set-names';
import type { EntryWords } from '../entry';
import type { NamesListWords } from '../../../names';
import type { PreviewWords } from '../preview';

type BrowserTab = 'dialogue' | 'names';

type DialogueBrowserWords = {
  dialogueTab: string;
  namesTab: string;
  lineCount: (total: number) => string;
  shownCount: (shown: number, total: number) => string;
  searchLines: string;
  noLineMatches: string;
  noDialogue: string;
  searchNames: string;
  entry: EntryWords;
  preview: PreviewWords;
  nameList: NamesListWords;
};

type DialogueBrowserProps = {
  set: LanguageSet;
  font: SetFontAssets | null;
  words: DialogueBrowserWords;
  className?: string;
};

type DialogueListProps = {
  set: LanguageSet;
  font: SetFontAssets | null;
  vars: SetVariables;
  words: DialogueBrowserWords;
};

type NamesPaneProps = {
  dialogue: DialogueEntry[];
  names: SetNames;
  words: DialogueBrowserWords;
};

export type { BrowserTab, DialogueBrowserProps, DialogueBrowserWords, DialogueListProps, NamesPaneProps };
