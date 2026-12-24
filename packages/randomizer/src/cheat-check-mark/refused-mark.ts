/* @layer bridge-wasm @kind logic */
import type { MarkRefusal, RefusedPlan } from './cheat-check-mark.type';
import { MARK_REFUSAL_TEXT } from './mark-refusal.constants';

const refusedMark = (reason: MarkRefusal): RefusedPlan => ({ reason, refusal: MARK_REFUSAL_TEXT[reason] });

export { refusedMark };
