/* @layer bridge-wasm @kind logic */
import { NOTHING_ACQUIRED } from './acquired-items.constants';
import { acquiredState } from './acquired-state';

const acquiredNow = (fileNumber: number): readonly string[] => acquiredState.record?.[fileNumber] ?? NOTHING_ACQUIRED;

export { acquiredNow };
