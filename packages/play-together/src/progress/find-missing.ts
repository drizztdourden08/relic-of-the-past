/* @layer shared-together @kind logic */
import { addSteps } from './add-steps';
import { MAX_BYTE } from './progress.constants';
import type { Merge, PlaceQuestion, ProgressRecord, ProgressStep, ProgressTally, SharedPlace } from './progress.type';
import { ruleOf } from './rule-of';
import { sharedValue } from './shared-value';

const setTo = (at: number, value: number): ProgressStep[] => [{ kind: 'set', at, value: Math.min(value, ruleOf(at)?.most ?? MAX_BYTE) }];

const missingBits = ({ at, value, record }: PlaceQuestion): ProgressStep[] => {
  const bits = record.merged(at) & ~value;
  return bits === 0 ? [] : [{ kind: 'or', at, value: bits }];
};

const missingLatest = ({ at, value, record }: PlaceQuestion): ProgressStep[] => {
  const latest = record.latest(at) ?? value;
  return latest === value ? [] : setTo(at, latest);
};

const missingAt = (merge: Merge, question: PlaceQuestion): ProgressStep[] => {
  const { at, value, record, tally } = question;
  switch (merge) {
    case 'either': return missingBits(question);
    case 'highest': return record.merged(at) > tally.reached(at) ? setTo(at, record.merged(at)) : [];
    case 'steps': return record.total(at) === tally.reached(at) ? [] : setTo(at, record.total(at));
    case 'change': return addSteps(at, record.total(at) - value);
    case 'latest': return missingLatest(question);
    case 'own': return [];
  }
};

const findMissing = (block: Uint8Array, record: ProgressRecord, tally: ProgressTally, places: readonly SharedPlace[]): ProgressStep[] =>
  places.flatMap(({ at, merge }) => {
    const value = sharedValue(block, at);
    return value === null ? [] : missingAt(merge, { at, value, record, tally });
  });

export { findMissing };
