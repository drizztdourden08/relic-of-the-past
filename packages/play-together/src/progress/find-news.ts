/* @layer shared-together @kind logic */
import { newValue } from './new-value';
import { START_CAUSE } from './progress.constants';
import type { NewsQuestion, ProgressChange } from './progress.type';
import { sharedValue } from './shared-value';

const findNews = ({ block, record, tally, causes, places, isFirst }: NewsQuestion): ProgressChange[] => {
  const own = isFirst ? [START_CAUSE] : [];
  return places.flatMap(({ at, merge }) => {
    const value = sharedValue(block, at);
    if (value === null || merge === 'own') return [];
    const news = newValue(merge, { at, value, record, tally }, causes.length > 0);
    return news === null ? [] : [{ at, value: news, causes: merge === 'change' || merge === 'steps' ? causes : own }];
  });
};

export { findNews };
