/* @layer shared-game @kind types */
import type { GlossaryTerm, NameTable } from '../../types';

type NameCategory = 'character' | 'item' | 'place' | 'creature' | 'term' | 'custom';

type FormId = string;

type NameGrammar = {
  gender?: 'm' | 'f' | 'n';
  number?: 'sg' | 'pl';
  elides?: boolean;
};

type NameValue = {
  base: string;
  grammar?: NameGrammar;
  forms?: Record<FormId, string>;
};

type RecordLink = { kind: 'item' | 'place' | 'check' | 'screen'; id: string };

type NameDeclaration = {
  key: string;
  category: NameCategory;
  label: string;
  origin: 'builtin' | 'user';
  menuSlots: string[];
  records: RecordLink[];
  note?: string;
};

type EngineVariable = { kind: 'engine'; key: string; label: string; maxGlyphs: number };

type NameVariable = NameDeclaration & { kind: 'name'; value: NameValue };

type Variable = EngineVariable | NameVariable;

type SetNameVariable = NameVariable & { authored?: NameValue };

type Occurrence = {
  entryId: number;
  tokenIndex: number;
  at: number;
  text: string;
  variableKey: string;
  exists: boolean;
  match: 'exact' | 'case';
};

type Span = { from: number; to: number };

type Candidate = {
  variableKey: string;
  phrase: string;
  exists: boolean;
};

type NameTableData = {
  glossary: GlossaryTerm[];
  names: NameTable;
};

type ResolveMode = 'bake' | 'preview';

type ResolveOptions = {
  mode: ResolveMode;
  samples?: Record<string, string>;
};

type RunScan = {
  exact: number[];
  caseMiss: number[];
};

export type {
  Candidate,
  EngineVariable,
  FormId,
  NameCategory,
  NameDeclaration,
  NameGrammar,
  NameTableData,
  NameValue,
  NameVariable,
  Occurrence,
  RecordLink,
  ResolveOptions,
  RunScan,
  SetNameVariable,
  Span,
  Variable,
};
