/* @layer shared-game @kind logic */
import type { GlyphMetrics } from '../layout/types';
import { fitWithFallback } from '../names/fit/fit-with-fallback';
import type { FitResult } from '../names/fit/fit.type';
import { resolveNames } from '../names/resolve/resolve-names';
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

  const texts = orderedDialogue(set).map((entry) => {
    if (metrics === null) return serializeTokens(resolve(resolveNames(entry.tokens, bake.index, bake.rules), vars, BAKE));
    const fit = fitWithFallback({ ...bake, metrics, glossary, entryId: entry.id, tokens: entry.tokens });
    if (fit.changed && fit.result.status !== 'fits') report.push(fit.result);
    return serializeTokens(resolve(fit.tokens, vars, BAKE));
  });

  return { texts, report };
};

export { bakedNamedTexts };
