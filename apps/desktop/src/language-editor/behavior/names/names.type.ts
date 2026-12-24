/* @layer renderer-components @kind types */
import type { DialogueEntry, FitResult, GlossaryTerm, GlyphMetrics, GlyphReader, LanguageSet, SetNameVariable } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';
import type { EntryIssueMap } from '../../language-editor.type';
import type { PackedNames } from '../language-pack';
import type { SetApply } from '../set-edits.type';
import type { NameDrafts, NameIssue } from './name-drafts.type';

type NameUses = {
  counts: Record<string, number>;
  lines: Map<string, number[]>;
};

type SetIssuesParams = {
  set: LanguageSet | null;
  names: SetNames;
  metrics: GlyphMetrics | null;
  terms: GlossaryTerm[];
  issues: EntryIssueMap;
  nameIssues: NameIssue[];
};

type SetIssues = {
  fits: FitResult[];
  problems: ReadonlySet<string>;
  pending: boolean;
  blocking: number;
};

type IssueNames = { names: SetNames; packed: PackedNames };

type IssueRowsParams = IssueNames & { issues: EntryIssueMap; fits: FitResult[] };

type SnapshotChange = (reason: string, change: (from: LanguageSet) => LanguageSet) => Promise<boolean>;

type SetSnapshot = {
  undoable: string | null;
  failure: string | null;
  renamed: SetNameVariable[] | null;
  change: SnapshotChange;
  undo: () => void;
  undoKeeping: (names: readonly SetNameVariable[]) => void;
  cancelUndo: () => void;
  dismiss: () => void;
};

type NamesTabParams = {
  names: SetNames;
  uses: NameUses;
  problems: ReadonlySet<string>;
  found: ReadonlySet<string> | null;
  apply: SetApply;
};

type NameEditorParams = {
  nameKey: string | null;
  names: SetNames;
  reader: GlyphReader | null;
  drafts: NameDrafts;
  apply: SetApply;
  snapshot: SetSnapshot;
};

type NamePreviewParams = {
  nameKey: string | null;
  dialogue: DialogueEntry[];
  uses: NameUses;
  names: SetNames;
  metrics: GlyphMetrics | null;
  terms: GlossaryTerm[];
};

type ConversionParams = {
  set: LanguageSet | null;
  names: SetNames;
  snapshot: SetSnapshot;
};

type ConversionOutcome = { applied: number; skipped: number };

export type {
  ConversionOutcome, ConversionParams, IssueNames, IssueRowsParams, NameEditorParams, NamePreviewParams, NameUses, NamesTabParams,
  SetIssues, SetIssuesParams, SetSnapshot, SnapshotChange,
};
