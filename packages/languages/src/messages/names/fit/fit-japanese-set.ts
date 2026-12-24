/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import type { FitContext, FitResult } from './fit.type';
import { fitJapanese } from './fit-japanese';
import { japaneseReader } from './japanese-reader';
import { writableIndex } from './writable-index';

const fitJapaneseSet = (set: LanguageSet, { index, rules }: Pick<FitContext, 'index' | 'rules'>): FitResult[] => {
  const written = writableIndex(index, japaneseReader);
  return set.dialogue
    .map((entry) => fitJapanese({ entryId: entry.id, tokens: entry.tokens, index: written, rules }))
    .filter((fit) => fit.changed)
    .map((fit) => fit.result);
};

export { fitJapaneseSet };
