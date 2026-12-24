/* @layer shared-game @kind logic */
import type { GlyphMetrics } from '../layout/types';
import { fitJapanese } from '../names/fit/fit-japanese';
import { fitWithFallback } from '../names/fit/fit-with-fallback';
import type { FitResult } from '../names/fit/fit.type';
import { fontReader } from '../names/fit/font-reader';
import { japaneseReader } from '../names/fit/japanese-reader';
import { writableIndex } from '../names/fit/writable-index';
import { serializeTokens } from '../tokens/serialize-tokens';
import type { GlossaryTerm, LanguageSet } from '../types';
import { resolve } from '../variables/resolve';
import type { LegacyVariableIndex } from '../variables/types';
import { buildVariableIndex } from '../variables/variable-index';
import { variablesFromNameTables } from '../variables/variables-from-name-tables';
import { BAKE } from './compile.constants';
import type { BakedNamedTexts, NameBake } from './compile.type';
import { orderedDialogue } from './ordered-dialogue';

const literalTerms = (vars: LegacyVariableIndex): GlossaryTerm[] => {
  const terms: GlossaryTerm[] = [];
  for (const variable of vars.values()) {
    if (variable.value !== null) terms.push({ key: variable.key, value: variable.value });
  }
  return terms;
};

const bakedNamedTexts = (set: LanguageSet, bake: NameBake, metrics: GlyphMetrics | null): BakedNamedTexts => {
  const vars = buildVariableIndex(set.variables ?? variablesFromNameTables(set.glossary, set.names));
  const glossary = literalTerms(vars);
  const report: FitResult[] = [];
  const index = writableIndex(bake.index, metrics === null ? japaneseReader : fontReader(metrics));

  const texts = orderedDialogue(set).map((entry) => {
    const line = { entryId: entry.id, tokens: entry.tokens, index, rules: bake.rules };
    const fit = metrics === null ? fitJapanese(line) : fitWithFallback({ ...line, metrics, glossary });
    if (fit.changed && fit.result.status !== 'fits') report.push(fit.result);
    return serializeTokens(resolve(fit.tokens, vars, BAKE));
  });

  return { texts, report };
};

export { bakedNamedTexts };
