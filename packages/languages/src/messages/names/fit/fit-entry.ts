/* @layer shared-game @kind logic */
import { splitLines } from '../../lines';
import type { GlossaryTerm, Token } from '../../types';
import { resolveBaselineNames } from '../resolve/resolve-baseline-names';
import { resolveNames } from '../resolve/resolve-names';
import { changedNames } from './changed-names';
import { checkGlyphs } from './check-glyphs';
import type { FitEntryInput, FitEntryOutput, FitResult, FitStatus } from './fit.type';
import { measureGlossary } from './measure-glossary';
import { rewrapEntry } from './rewrap-entry';
import { stageEngineRefs } from './stage-engine-refs';

const newOverflows = (input: FitEntryInput, resolved: Token[], glossary: GlossaryTerm[]): Set<number> => {
  const { tokens, index, rules, metrics } = input;
  const baseline = stageEngineRefs(resolveBaselineNames(tokens, index, rules));
  const before = splitLines(baseline, metrics, measureGlossary(baseline, glossary));
  const found = new Set<number>();
  for (const line of splitLines(resolved, metrics, glossary)) {
    const was = before[line.index];
    if (line.overflow && (was?.overflow !== true || line.widthPx > was.widthPx)) found.add(line.index);
  }
  return found;
};

const fitEntry = (input: FitEntryInput): FitEntryOutput => {
  const { entryId, tokens, index, rules, metrics } = input;
  const resolved = stageEngineRefs(resolveNames(tokens, index, rules));
  const glossary = measureGlossary(resolved, input.glossary);
  const changed = changedNames(tokens, index, rules);
  const names = [...new Set(changed.map((name) => name.key))];
  const report = (status: FitStatus, detail?: string, about: string[] = names): FitResult => ({
    where: { entryId }, status, names: about, ...(detail === undefined ? {} : { detail }),
  });
  if (changed.length === 0) return { tokens: resolved, changed: false, result: report('fits') };

  const strange = changed.filter((name) => checkGlyphs(name.text, metrics).length > 0);
  if (strange.length > 0) {
    const glyphs = [...new Set(strange.flatMap((name) => checkGlyphs(name.text, metrics)))];
    const about = [...new Set(strange.map((name) => name.key))];
    return { tokens: resolved, changed: true, result: report('bad-glyph', glyphs.join(' '), about) };
  }

  const over = newOverflows(input, resolved, glossary);
  if (over.size === 0) return { tokens: resolved, changed: true, result: report('fits') };

  const wrapped = rewrapEntry(resolved, { metrics, glossary }, over);
  return wrapped
    ? { tokens: wrapped, changed: true, result: report('rewrapped') }
    : { tokens: resolved, changed: true, result: report('too-long') };
};

export { fitEntry };
