/* @layer renderer-components @kind types */
import type { DialogueEntry, LanguageSet } from '@rotp/languages';
import type { SetFontAssets, SetVariables } from '../../behavior/language-behavior.type';
import type { SetNames } from '../../behavior/set-names';

type BrowserTab = 'dialogue' | 'names';

type DialogueBrowserProps = {
  set: LanguageSet;
  font: SetFontAssets | null;
  className?: string;
};

type DialogueListProps = {
  set: LanguageSet;
  font: SetFontAssets | null;
  vars: SetVariables;
};

type NamesPaneProps = {
  dialogue: DialogueEntry[];
  names: SetNames;
};

export type { BrowserTab, DialogueBrowserProps, DialogueListProps, NamesPaneProps };
