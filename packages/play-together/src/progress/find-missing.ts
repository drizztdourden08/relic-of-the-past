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

const MISSING: Readonly<Record<Merge, (question: PlaceQuestion) => ProgressStep[]>> = {
  either: missingBits,
  highest: ({ at, record, tally }) => (record.merged(at) > tally.reached(at) ? setTo(at, record.merged(at)) : []),
  steps: ({ at, record, tally }) => (record.total(at) === tally.reached(at) ? [] : setTo(at, record.total(at))),
  change: ({ at, value, record }) => addSteps(at, record.total(at) - value),
  latest: missingLatest,
  own: () => [],
};

const findMissing = (block: Uint8Array, record: ProgressRecord, tally: ProgressTally, places: readonly SharedPlace[]): ProgressStep[] =>
  places.flatMap(({ at, merge }) => {
    const value = sharedValue(block, at);
    return value === null ? [] : MISSING[merge]({ at, value, record, tally });
  });

export { findMissing };
