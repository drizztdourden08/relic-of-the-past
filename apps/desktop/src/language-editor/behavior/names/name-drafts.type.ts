/* @layer renderer-components @kind types */
import type { GlyphReader, NameTextIssue } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';

type NameDraft = { key: string; form: string; text: string };

type Drafts = Readonly<Record<string, NameDraft>>;

type HeldDrafts = { setId: string | null; drafts: Drafts };

type NameDrafts = {
  drafts: Drafts;
  textOf: (key: string | null, form: string) => string | null;
  keep: (draft: NameDraft) => void;
  drop: (key: string, form: string) => void;
  dropAll: (key: string) => void;
};

type NameProblem = { issue: NameTextIssue; letters: string; count: number };

type NameIssue = NameProblem & { key: string; label: string };

type NameIssuesParams = {
  drafts: Drafts;
  names: SetNames;
  reader: GlyphReader | null;
};

export type { Drafts, HeldDrafts, NameDraft, NameDrafts, NameIssue, NameIssuesParams, NameProblem };
