/* @layer bridge-wasm @kind constants */
const BESIDE = 384;
const ABOVE = 160;
const DRAWN = { width: 256 + 2 * BESIDE, height: 224 + 2 * ABOVE } as const;

const MOST_SCREENS = { full: 128, small: 12 } as const;

export { ABOVE, BESIDE, DRAWN, MOST_SCREENS };
