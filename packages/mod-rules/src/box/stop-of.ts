/* @layer packages @kind logic */
import { RuleError } from '../engine/rule-error';
import { STEPS_PER_FRAME } from './box-limits.constants';
import type { RuleAnswer } from './rules-box.type';

const stopOf = (error: unknown, stepsLeft: number): RuleAnswer => {
  if (stepsLeft < 0) return { ok: false, why: 'steps', text: `The rules took more than ${STEPS_PER_FRAME} steps in one frame.`, line: null };
  return { ok: false, why: 'fault', text: error instanceof Error ? error.message : String(error), line: error instanceof RuleError ? error.line : null };
};

export { stopOf };
