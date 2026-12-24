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

type MenuOnlyValue = { base?: undefined; forms: { menu: string } };

type PackNameValue = NameValue | MenuOnlyValue;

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

type Span = { from: number; to: number };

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
  EngineVariable,
  FormId,
  MenuOnlyValue,
  NameCategory,
  NameDeclaration,
  NameGrammar,
  NameTableData,
  NameValue,
  NameVariable,
  PackNameValue,
  RecordLink,
  ResolveOptions,
  RunScan,
  SetNameVariable,
  Span,
  Variable,
};
