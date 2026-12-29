/* @layer shared-together @kind logic */
import { addSteps } from './add-steps';
import { MAX_BYTE } from './progress.constants';
import type { Merge, PlaceQuestion, ProgressRecord, ProgressStep, ProgressTally, SharedPlace } from './progress.type';
import { ruleOf } from './rule-of';
import { sharedValue } from './shared-value';

const setTo = (at: number, value: number): ProgressStep[] => [{ kind: 'set', at, value: Math.min(value, ruleOf(at)?.most ?? MAX_BYTE) }];

const missingAt = (merge: Merge, { at, value, record, tally }: PlaceQuestion): ProgressStep[] => {
  switch (merge) {
    case 'either': {
      const bits = record.merged(at) & ~value;
      return bits === 0 ? [] : [{ kind: 'or', at, value: bits }];
    }
    case 'highest': return record.merged(at) > tally.reached(at) ? setTo(at, record.merged(at)) : [];
    case 'steps': return record.total(at) === tally.reached(at) ? [] : setTo(at, record.total(at));
    case 'change': return addSteps(at, record.total(at) - value);
    case 'latest': {
      const latest = record.latest(at) ?? value;
      return latest === value ? [] : setTo(at, latest);
    }
    case 'own': return [];
  }
};

const findMissing = (block: Uint8Array, record: ProgressRecord, tally: ProgressTally, places: readonly SharedPlace[]): ProgressStep[] =>
  places.flatMap(({ at, merge }) => {
    const value = sharedValue(block, at);
    return value === null ? [] : missingAt(merge, { at, value, record, tally });
  });

export { findMissing };
