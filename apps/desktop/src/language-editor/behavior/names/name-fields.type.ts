/* @layer renderer-components @kind types */
import type { GlyphReader, GrammarRules, NameDeclaration, NameValue } from '@rotp/languages';
import type { NameDrafts } from './name-drafts.type';

type NameFieldsParams = {
  nameKey: string | null;
  value: NameValue | null;
  declaration: NameDeclaration | null;
  rules: GrammarRules;
  reader: GlyphReader | null;
  drafts: NameDrafts;
};

export type { NameFieldsParams };
