/* @layer shared-run @kind constants */
import type { RunIndex } from './run-index.type';

const EMPTY_RUN_INDEX: RunIndex = { slots: {}, runs: [] };
const MAX_KEPT_RUNS = 200;

export { EMPTY_RUN_INDEX, MAX_KEPT_RUNS };
