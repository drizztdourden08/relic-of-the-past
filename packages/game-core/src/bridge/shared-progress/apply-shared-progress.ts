/* @layer bridge-wasm @kind logic */
import { callWhenRunning, pushBytes } from '../wasm-call';
import { STEP_BYTES, STEP_CODE } from './shared-progress.constants';
import type { SharedProgressStep } from './shared-progress.type';

const wasmApplySharedProgress = (steps: readonly SharedProgressStep[]): boolean => {
  const bytes = new Uint8Array(steps.length * STEP_BYTES);
  steps.forEach(({ kind, at, value }, i) => bytes.set([STEP_CODE[kind], value & 0xff, at & 0xff, at >> 8], i * STEP_BYTES));
  return callWhenRunning(false, (mod) => pushBytes(mod, 'WasmApplySharedProgress', bytes));
};

export { wasmApplySharedProgress };
