/* @layer shared-game @kind logic */
import { lowerNames } from '../resolve/lower-names';
import type { NameIndex } from '../resolve/name-index.type';
import { fitEntry } from './fit-entry';
import type { FitEntryInput, FitEntryOutput } from './fit.type';
import { isMisfit } from './is-misfit';

const isPackName = (index: NameIndex, key: string): boolean => {
  const layers = index.get(key)?.layers ?? [];
  return layers.length > 1 && layers[0]?.source.from === 'pack';
};

// The bake drops a pack name that does not fit, so the line falls back the same way here.
const fitWithPacks = (input: FitEntryInput): FitEntryOutput => {
  let { index } = input;
  let fit = fitEntry(input);

  while (isMisfit(fit.result.status)) {
    const { names } = fit.result;
    const current = index;
    if (!names.some((key) => isPackName(current, key))) break;
    index = lowerNames(index, names);
    fit = fitEntry({ ...input, index });
  }
  return fit;
};

export { fitWithPacks };
