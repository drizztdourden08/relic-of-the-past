/* @layer renderer-components @kind logic */
import { fitEntry, resolveNames, rewrapEntry } from '@rotp/languages';
import type { Token } from '@rotp/languages';
import { measurableGlossary } from '../../editor/line-shape';
import type { EntryTextParams, FittedText } from './entry-text.type';

const fittedText = (tokens: Token[], params: EntryTextParams): FittedText => {
  const { names, metrics, terms } = params;
  const { index, rules } = names;
  if (!tokens.some((token) => token.t === 'ref')) return { measured: tokens, start: tokens, read: tokens };
  if (metrics === null) return { measured: tokens, start: tokens, read: resolveNames(tokens, index, rules) };

  const fit = fitEntry({ entryId: 0, tokens, index, rules, metrics, glossary: terms });
  if (!fit.changed) return { measured: tokens, start: tokens, read: fit.tokens };
  if (fit.result.status !== 'rewrapped') return { measured: fit.tokens, start: tokens, read: fit.tokens };

  const start = rewrapEntry(tokens, { metrics, glossary: measurableGlossary(tokens, terms) }) ?? tokens;
  return { measured: fit.tokens, start, read: fit.tokens };
};

export { fittedText };
