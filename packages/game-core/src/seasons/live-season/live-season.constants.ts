/* @layer bridge-wasm @kind constants */
const LOOK_EVERY_PICTURES = 6;
const ENTRY_BYTES = 2;
const STEP_MS = 1000 / 60;
const LEAF_COST = { mostTicks: 3, slack: 0.2, mostMs: 2.5, fewest: 0.2, less: 0.97, more: 1.002 } as const;

export { ENTRY_BYTES, LEAF_COST, LOOK_EVERY_PICTURES, STEP_MS };
