/* @layer shared-together @kind logic */
import { MAX_STEP } from './progress.constants';
import type { ProgressStep } from './progress.type';

const addSteps = (at: number, gap: number): ProgressStep[] =>
  Array.from({ length: Math.ceil(Math.abs(gap) / MAX_STEP) }, (_, i) =>
    ({ kind: 'add', at, value: Math.sign(gap) * Math.min(MAX_STEP, Math.abs(gap) - i * MAX_STEP) }));

export { addSteps };
