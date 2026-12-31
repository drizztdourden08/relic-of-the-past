/* @layer bridge-wasm @kind constants */
import { FULL_TURN } from '../snow-field';
import type { Swing } from '../snow-field';

const DICE_START = 31;
const FRAMES = 60;
const FIRST_AMOUNT = 0.05;
const LIFT = { soft: 2.2, least: 0.75, wander: 0.5, hollow: 0.3 } as const;
const LAY = { least: 2, spread: 1.25, flat: 0.7, most: 3 } as const;
const PUFF = { spread: 0.3, flat: 0.6, turn: 0.3, ringLeast: 0.7, ringMore: 0.5, start: 2.5, least: 0.6, more: 0.8, upLeast: 0.35, upMore: 0.95, radius: 1.5, radiusMore: 1.3, turns: 100, hot: 0.035, round: 6.283 } as const;
const ASIDE = { slow: 0.05, half: 0.5, least: 0.35, more: 0.65, many: 4, fast: 0.034, walk: 0.017, flat: 0.72 } as const;
const ROLL = { hops: 5, bareFrom: 0.3, bareTo: 1.2, likes: 1.4, bare: 0.92, open: 0.5, z: 0.3, up: 0.1, upMore: 0.08, push: 9, age: 16 } as const;
const SHELTER = { calm: 0.02, steps: [4, 9, 14], high: 5, perStep: 0.3 } as const;
const PUSH = { speed: 0.3, reach: 9, flat: 1.4, high: 22, share: 0.035 } as const;
const BANG = { halfWidth: 34, halfDepth: 26, share: 1, many: 150, ring: 2.6, up: 1.5, wide: 10 } as const;
const BLADE = { down: 7, wide: 1.1, deep: 0.85, share: 0.55, reach: 0.8, flat: 0.75, many: 6, across: 1.5, downward: 1.1, up: 0.7, spread: 0.3, wander: 2 } as const;
const LANDING = { wide: 1.7, deep: 2, share: 0.85, many: 34, ring: 1.15, up: 0.8, start: 0.8 } as const;
const STEP = { slow: 0.15, fast: 2.6, wide: 4.5, deep: 3, mostShare: 0.8, every: 3, behind: 1.5 } as const;
const PACE = {
  fast: { wide: 0.75, deep: 0.7, share: 0.16, many: 9, carry: 0.22, up: 1.7, spread: 0.8, start: 6 },
  walk: { wide: 0.45, deep: 0.4, share: 0.1, many: 2, carry: 0.12, up: 0.38, spread: 0.26, start: 4 },
} as const;
const WIND = { looks: 70, least: 0.42, from: 0.38, chance: 0.9, halfWidth: 3.2, halfDepth: 2.2, mostShare: 0.5, share: 0.22, leastMass: 0.3, many: 2, wide: 3, deep: 2, z: 0.6, along: 0.5, up: 0.12, upMore: 0.16, radius: 1.8, age: 4, hot: 0.02 } as const;
const FLOAT = {
  swirl: 0.012, swirlSpeed: 2.1, swirlPlace: 0.11, swirlDown: 0.5, lowZ: 9, lowShare: 0.55, highShare: 0.9, shelterZ: 8, shelterEvery: 6, shelterShare: 0.15, asideFrames: 70, lateAside: 0.25,
  pull: 0.05, pullDown: 0.055, look: 2, wallZ: 10, wallKeeps: 0.2, wallFall: 0.02, drag: 0.95, fall: 0.0125, fastest: -0.17, mostRadius: 6.2, grows: 0.034, youngGrows: 0.07, young: 14, leastAge: 16, restZ: 0.2,
} as const;
const CLOUD = {
  fade: 4, thickest: 1.5, least: 0.35, perMass: 0.42, dense: 7, core: 3, lowZ: 3, lowLeast: 0.35, lowMore: 0.217, edge: 1.7, shadow: 0.6, seen: 0.1, over: 1, rise: 2, front: 2, wander: 0.16,
  steps: [0.17, 0.42, 0.85], shares: [0, 92, 150, 200], shadowFrom: 0.25, shadowBlue: 12, shadowShare: 34, lookUp: 2, litFrom: 0.16, lit: 1.2, darkFrom: 0.22, dark: 0.84,
} as const;
const CLOUD_COLOR = { day: [104, 97, 100], night: [66, 59, 78] } as const;

const WHOLE: Swing = { angle: 0, arc: FULL_TURN };

export { ASIDE, BANG, BLADE, CLOUD, CLOUD_COLOR, DICE_START, FIRST_AMOUNT, FLOAT, FRAMES, LANDING, LAY, LIFT, PACE, PUFF, PUSH, ROLL, SHELTER, STEP, WHOLE, WIND };
