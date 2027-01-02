/* @layer bridge-wasm @kind constants */
const FRAMES = { least: 120, most: 300, start: 80, perPx: 0.055 } as const;
const EASE_SHARE = 0.22;
const FULL_SPEED = 1 / (1 - EASE_SHARE);
const RISE_FRAMES = 44;
const SCALE_REACH = 14;
const CLOUD_FRAMES = 18;
const CATCH_UP = 1.5;

export { CATCH_UP, CLOUD_FRAMES, EASE_SHARE, FRAMES, FULL_SPEED, RISE_FRAMES, SCALE_REACH };
