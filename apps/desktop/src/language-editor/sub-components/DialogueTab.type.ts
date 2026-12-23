/* @layer renderer-components @kind types */
import type { DialogueEntry, GlossaryTerm, SetStructure, LegacyVariable as Variable, LegacyVariableIndex as VariableIndex, GlyphMetrics, GlyphSheet } from '@rotp/languages';
import type { LanguageConfig } from '@rotp/asset-extraction';
import type { EntryIssueMap } from '../language-editor.type';
import type { EntryDraftActions } from '../behavior/entry-draft.type';
import type { EntryText } from '../behavior/entry-text';
import type { SetWork } from '../behavior/line-work';
import type { OriginalLookup } from '../behavior/original-lines';
import type { EntryViewMode, EntryViewState } from '@rotp/design/packs';

type EntryFilter = 'all' | 'unsaved' | 'warnings' | 'choices';

type DialogueRowShared = {
  cfg: LanguageConfig | null;
  glossary: GlossaryTerm[];
  variables: Variable[];
  variableIndex: VariableIndex;
  metrics: GlyphMetrics | null;
  sheet: GlyphSheet | null;
  text: EntryText;
  lines: EntryDraftActions;
  originalOf: OriginalLookup;
  highlight: string;
  structureMode: SetStructure;
  readOnly: boolean;
  onOpen: (id: number) => void;
  onClose: (id: number) => void;
  onModeChange: (id: number, mode: EntryViewMode) => void;
  onChangeStructureMode: (mode: SetStructure) => void;
};

type DialogueTabProps = DialogueRowShared & {
  entries: DialogueEntry[];
  total: number;
  issues: EntryIssueMap;
  query: string;
  filter: EntryFilter;
  work: SetWork;
  view: EntryViewState;
};

export type { DialogueRowShared, DialogueTabProps, EntryFilter };
