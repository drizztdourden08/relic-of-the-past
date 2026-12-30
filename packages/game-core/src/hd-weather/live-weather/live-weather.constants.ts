/* @layer bridge-wasm @kind constants */
const FADE_PER_MS = 1 / 700;
const LONGEST_STEP_MS = 100;
const DARK_WORLD_BIT = 0x40;
const LINK_MIDDLE = { x: 8, y: 14 } as const;
const LAMP_FLICKER = { least: 0.9, share: 0.1, perMs: 1 / 90 } as const;

export { DARK_WORLD_BIT, FADE_PER_MS, LAMP_FLICKER, LINK_MIDDLE, LONGEST_STEP_MS };
