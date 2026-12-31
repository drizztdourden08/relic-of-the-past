/* @layer bridge-wasm @kind constants */
const MOST_SPARKS = 220;
const PER_PX = { swing: 0.85, spin: 0.95 } as const;
const LASTS_MS = { least: 70, spread: 260, spin: 1.35 } as const;
const HELD_MS = 260;
const LEAST_MOVE = 2.5;
const FARTHEST_MOVE = 60;
const JITTER = 2;
const DRIFT = { along: 26, out: 14, rise: 7 } as const;
const STAR_SHARE = 0.1;
const PALE_SHARE = 0.4;
const CALM_SHARE = 0.45;
const FRAME_MS = 1000 / 60;

export { CALM_SHARE, DRIFT, FARTHEST_MOVE, FRAME_MS, HELD_MS, JITTER, LASTS_MS, LEAST_MOVE, MOST_SPARKS, PALE_SHARE, PER_PX, STAR_SHARE };
