/* @layer bridge-wasm @kind constants */
const CALM_UNTIL = 2.5;
const STRONG_FROM = 9;
const CROWN_PX = { calm: 16, perStep: 4.3 } as const;
const SKY_PX = { calm: 3.3, perStep: 2 } as const;
const LONGEST_STEP_MS = 100;

export { CALM_UNTIL, CROWN_PX, LONGEST_STEP_MS, SKY_PX, STRONG_FROM };
