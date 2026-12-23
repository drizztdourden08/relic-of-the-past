/* @layer shared-game @kind logic */
import { canLower, lowerNames } from '../resolve/lower-names';
import { fitEntry } from './fit-entry';
import type { FitEntryInput, FitEntryOutput, FitStatus } from './fit.type';

const isMisfit = (status: FitStatus): boolean => status === 'too-long' || status === 'bad-glyph';

const fitWithFallback = (input: FitEntryInput): FitEntryOutput => {
  const first = fitEntry(input);
  let fit = first;
  let { index } = input;

  while (isMisfit(fit.result.status) && canLower(index, fit.result.names)) {
    index = lowerNames(index, fit.result.names);
    fit = fitEntry({ ...input, index });
  }

  return fit === first ? first : { tokens: fit.tokens, changed: true, result: first.result };
};

export { fitWithFallback, isMisfit };
