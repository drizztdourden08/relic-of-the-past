/* @layer bridge-wasm @kind constants */
const PASS_LABEL = '[ShadowCasting]';
const QUAD_STRIP: readonly number[] = [-1, -1, 1, -1, -1, 1, 1, 1];
const FIELD_STEP_MS = 1000 / 60;
const MOST_FIELD_STEPS = 3;

export { FIELD_STEP_MS, MOST_FIELD_STEPS, PASS_LABEL, QUAD_STRIP };
