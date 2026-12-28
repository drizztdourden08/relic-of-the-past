/* @layer bridge-wasm @kind logic */
import type { CollectedChecksState } from './collected-checks-state.type';

const collectedChecksState: CollectedChecksState = { collected: new Set(), inSave: new Set(), settled: null };

export { collectedChecksState };
