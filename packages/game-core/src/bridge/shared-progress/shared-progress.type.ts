/* @layer bridge-wasm @kind types */
import type { STEP_CODE } from './shared-progress.constants';

interface SharedProgressStep {
  kind: keyof typeof STEP_CODE;
  at: number;
  value: number;
}

export type { SharedProgressStep };
