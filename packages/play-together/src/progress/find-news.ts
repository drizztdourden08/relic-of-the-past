/* @layer shared-together @kind logic */
import type { NewsQuestion, ProgressChange } from './progress.type';
import { sharedPlaces } from './shared-places';
import { sharedValue } from './shared-value';

const findNews = ({ block, record, counted, causes, choices }: NewsQuestion): ProgressChange[] =>
  sharedPlaces(choices).flatMap(({ at, merge }) => {
    const value = sharedValue(block, at);
    if (value === null) return [];
    if (merge === 'either') {
      const bits = value & ~record.merged(at);
      return bits === 0 ? [] : [{ at, value: bits, causes: [] }];
    }
    if (merge === 'highest') return value > record.merged(at) ? [{ at, value, causes: [] }] : [];
    const change = value - (counted.get(at) ?? value);
    return change === 0 ? [] : [{ at, value: change, causes }];
  });

export { findNews };
