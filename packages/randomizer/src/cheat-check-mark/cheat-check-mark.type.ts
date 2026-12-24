/* @layer bridge-wasm @kind types */
type WritablePlan = { write: () => void };

type MarkRefusal = 'no-detection' | 'not-a-chest' | 'counter' | 'no-key' | 'no-mask' | 'mismatch';

type RefusedPlan = { reason: MarkRefusal; refusal: string };

type MarkPlan = WritablePlan | RefusedPlan;

export type { MarkPlan, MarkRefusal, RefusedPlan, WritablePlan };
