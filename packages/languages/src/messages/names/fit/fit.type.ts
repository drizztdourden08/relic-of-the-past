/* @layer shared-game @kind types */
import type { GlyphMetrics } from '../../layout/types';
import type { GlossaryTerm, Token } from '../../types';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameIndex } from '../resolve/name-index.type';

type FitStatus = 'fits' | 'rewrapped' | 'too-long' | 'bad-glyph';

type FitWhere = { entryId: number } | { menuSlot: string };

type FitResult = { where: FitWhere; status: FitStatus; names: string[]; detail?: string };

type FitContext = {
  index: NameIndex;
  rules: GrammarRules;
  metrics: GlyphMetrics;
  glossary: GlossaryTerm[];
};

type FitEntryInput = FitContext & { entryId: number; tokens: Token[] };

type FitEntryOutput = { tokens: Token[]; changed: boolean; result: FitResult };

type WrapContext = Pick<FitContext, 'metrics' | 'glossary'>;

type ChangedName = { key: string; text: string };

type MenuFit = {
  status: 'fits' | 'too-long' | 'bad-glyph';
  lines: string[];
  detail?: string;
};

export type {
  ChangedName, FitContext, FitEntryInput, FitEntryOutput, FitResult, FitStatus, FitWhere, MenuFit, WrapContext,
};
