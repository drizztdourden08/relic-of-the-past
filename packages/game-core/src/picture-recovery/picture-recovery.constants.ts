/* @layer bridge-wasm @kind constants */
const ATTEMPT_DELAYS_MS: readonly number[] = [50, 200, 500, 1000, 2000];
const BURST_WINDOW_MS = 10_000;
const BURST_LIMIT = 12;
const CONTEXT_LOST_EVENT = 'webglcontextlost';

export { ATTEMPT_DELAYS_MS, BURST_LIMIT, BURST_WINDOW_MS, CONTEXT_LOST_EVENT };
