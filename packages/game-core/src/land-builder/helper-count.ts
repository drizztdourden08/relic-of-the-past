/* @layer bridge-wasm @kind logic */
import { CORES_PER_WORKER, MOST_WORKERS } from './land-builder.constants';

const helperCount = (): number => Math.min(MOST_WORKERS, Math.max(1, Math.floor((globalThis.navigator?.hardwareConcurrency ?? 1) / CORES_PER_WORKER))) - 1;

export { helperCount };
