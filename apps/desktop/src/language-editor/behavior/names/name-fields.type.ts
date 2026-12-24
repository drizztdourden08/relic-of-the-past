/* @layer renderer-components @kind types */
import type { GlyphReader, GrammarRules, NameDeclaration, NameEntry, NameValue } from '@rotp/languages';
import type { NameDrafts } from './name-drafts.type';

type NameFieldsParams = {
  nameKey: string | null;
  entry: NameEntry | null;
  value: NameValue | null;
  declaration: NameDeclaration | null;
  rules: GrammarRules;
  reader: GlyphReader | null;
  drafts: NameDrafts;
};

type BaseHelp = { from: 'empty' | 'menu-only'; original: string };

export type { BaseHelp, NameFieldsParams };
