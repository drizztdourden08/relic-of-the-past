/* @layer bridge-wasm @kind constants */
const REACH_PX = 110;
const SLANT = 1.25;
const SLOWEST = 0.12;
const FASTEST = 4;
const LANDING = { reach: 34, perPx: 0.16, most: 3, lift: 0.4 } as const;
const BODY = { share: 0.85, more: 2.5, perSpeed: 1.3, nearest: 0.55, nose: 1.35, light: 0.75, perWeight: 0.25 } as const;
const OVERHEAD = { free: 8, soft: 160 } as const;
const WAKE = { from: 0.3, width: 0.95, widens: 0.26, length: 14, perSpeed: 15, pull: 1.02, curl: 0.62, inward: 0.55, lift: 0.058 } as const;
const CURL = { along: 0.21, perPicture: 0.33, quickest: 2, otherSide: 2.1 } as const;
const PUFF = { base: 0.55, swing: 0.45, along: 0.3 } as const;
const BLADE = { further: 5, highest: 22, slack: 0.12, base: 0.5, near: 0.7 } as const;
const BLADE_WAY = { out: 1.3, turn: 0.75, outDown: 1.05, turnDown: 0.62 } as const;
const STORM = { pictures: 22, reach: 84, ring: 94, start: 14, perPicture: 7, fade: 6.5, across: 8.5, down: 6.8, early: 7, lift: 0.62, late: 0.2, power: 0.8 } as const;
const STILL = 0.1;

export { BLADE, BLADE_WAY, BODY, CURL, FASTEST, LANDING, OVERHEAD, PUFF, REACH_PX, SLANT, SLOWEST, STILL, STORM, WAKE };
