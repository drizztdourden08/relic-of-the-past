/* @layer bridge-wasm @kind constants */
const SIDE_WORDS = 6;
const WHOLE_SHARE = 256;
const SIDE_STATE = { none: 0, wanted: 1, shown: 2 } as const;

const SIDE_STEPS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export { SIDE_STATE, SIDE_STEPS, SIDE_WORDS, WHOLE_SHARE };
