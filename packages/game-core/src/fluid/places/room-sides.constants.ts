/* @layer bridge-wasm @kind constants */
const SIDE_WORDS = 6;
const WHOLE_SHARE = 256;
const SPARE_COPIES = 5;
const SIDE_STATE = { none: 0, wanted: 1, shown: 2, near: 3, held: 4 } as const;

const SIDE_STEPS: readonly (readonly [number, number])[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export { SIDE_STATE, SIDE_STEPS, SIDE_WORDS, SPARE_COPIES, WHOLE_SHARE };
