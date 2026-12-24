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

const bakeDropsPackName = (index: NameIndex, { result }: FitEntryOutput): boolean =>
  isMisfit(result.status) && result.names.some((key) => isPackName(index, key));

const fitWithPacks = (input: FitEntryInput): FitEntryOutput => {
  let { index } = input;
  let fit = fitEntry(input);

  while (bakeDropsPackName(index, fit)) {
    index = lowerNames(index, fit.result.names);
    fit = fitEntry({ ...input, index });
  }
  return fit;
};

export { fitWithPacks };
