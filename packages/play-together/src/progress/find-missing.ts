/* @layer shared-together @kind logic */
import { EMPTY_BOTTLE, HIGHEST_TIER, MAX_STEP, PLACE } from './progress.constants';
import type { ProgressRecord, ProgressStep, ShareChoices } from './progress.type';
import { sharedPlaces } from './shared-places';
import { sharedValue } from './shared-value';

const tierStep = (at: number, tier: number): ProgressStep => ({ kind: 'set', at, value: at === PLACE.bow ? tier * 2 : tier });

const changeSteps = (at: number, gap: number): ProgressStep[] => {
  if (at === PLACE.bottles) return Array.from({ length: Math.max(gap, 0) }, () => ({ kind: 'bottle', at, value: EMPTY_BOTTLE }));
  const value = Math.sign(gap) * Math.min(Math.abs(gap), MAX_STEP);
  return [{ kind: at === PLACE.heartPieces ? 'hearts' : 'add', at, value }];
};

const findMissing = (block: Uint8Array, record: ProgressRecord, choices: ShareChoices): ProgressStep[] =>
  sharedPlaces(choices).flatMap(({ at, merge }): ProgressStep[] => {
    const value = sharedValue(block, at);
    if (value === null) return [];
    if (merge === 'either') {
      const bits = record.merged(at) & ~value;
      return bits === 0 ? [] : [{ kind: 'or', at, value: bits }];
    }
    if (merge === 'highest') return record.merged(at) > value ? [tierStep(at, record.merged(at))] : [];
    const top = HIGHEST_TIER[at];
    const total = Math.min(record.total(at), top ?? Infinity);
    if (total === value) return [];
    return top === undefined ? changeSteps(at, total - value) : [tierStep(at, total)];
  });

export { findMissing };
