/* @layer renderer-components @kind types */
import type { EntryIssue, GlossaryTerm, GlyphMetrics, GlyphSheet, LanguageSet, SetStructure, TextGroupId, Token, LegacyVariable as Variable } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';
import type { EntryText } from './behavior/entry-text';
import type { LanguagePackState } from './behavior/language-pack';
import type { SetWork } from './behavior/line-work';
import type { SetApply } from './behavior/set-edits.type';

type EntryIssueMap = Record<number, EntryIssue[]>;

type LanguageEditorActions = {
  apply: SetApply;
  setEntryTokens: (id: number, tokens: Token[]) => void;
  setEntryNote: (id: number, note: string) => void;
  setStructureMode: (mode: SetStructure) => void;
  setTextValue: (group: TextGroupId, key: string, value: string) => void;
  saveNow: () => Promise<void>;
};

type LanguageEditorState = LanguageEditorActions & {
  set: LanguageSet | null;
  loading: boolean;
  error: string | null;
  dirty: boolean;
  saving: boolean;
  saveError: string | null;
  issues: EntryIssueMap;
  variables: Variable[];
  terms: GlossaryTerm[];
  names: SetNames;
  pack: LanguagePackState;
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
  text: EntryText;
  work: SetWork;
  unsavedLines: number;
  unkept: boolean;
};

export type {
  EntryIssueMap,
  LanguageEditorState,
};
