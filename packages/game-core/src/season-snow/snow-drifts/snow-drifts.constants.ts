/* @layer bridge-wasm @kind constants */
import { FULL_TURN } from '../snow-field';
import type { Swing } from '../snow-field';

const DICE_START = 99;
const SLANT = 1.35;
const SETTLE = { steep: 1.45, highest: 9, spill: 0.2, rounds: 2, flow: 0.24, blend: 0.05, freshSteep: 2.6, freshLoose: 0.25, cleared: -1, least: 0.05, moved: 0.1, blendFrom: 0.15, blendTo: 0.05, fill: 0.4, mostFill: 0.5 } as const;
const PUT = { tries: 12, half: 0.5, fills: 0.9 } as const;
const PLOUGH = { slow: 0.05, nose: 1.25, noseThrow: 0.12, tail: 0.35, noseShare: 0.6, sharp: 0.7, rim: 2, high: 0.3, mostHigh: 1.2, least: 0.002, middle: 0.6, crumb: 0.035, crumbLeast: 3, crumbMore: 4, beside: 0.5, spread: 1.6, ahead: 0.5, aheadMore: 0.7, touch: 14 } as const;
const RING = { edge: 4, least: 0.3, hollow: 0.45, start: 1.04, touch: 10 } as const;
const PRINT = { leastSnow: 0.4, soft: 0.12, least: 0.25, moved: 0.16, beside: 1.35, most: 0.97, touch: 4 } as const;
const SOLE = { small: 0.5, smallApart: 1.5, smallWide: 1.7, smallDeep: 1.3, smallPress: 0.95, apart: 2.8, apartWeight: 0.6, size: 0.72, sizeWeight: 0.3, mostSize: 1.7, wide: 2.35, long: 0.9, deep: 2.3, press: 1.15, squash: 0.62, upright: 0.5 } as const;
const STRIDE = { small: 5, fast: 13, plain: 7.5, weight: 1.3, slant: 1.15 } as const;
const FAST = 2.6;
const MOVES = 0.12;
const LOST_PX = 40;
const FIRST_AMOUNT = 0.15;
const SPRAY = { many: 5, back: 2, side: 5, sideDown: 4, ahead: 0.5, aside: 0.8, aheadDown: 0.4, asideDown: 0.55, up: 1.2, spread: 0.6 } as const;
const SOFT_STEP = { chance: 0.9, many: 2, more: 2, up: 0.62, spread: 0.34, back: 0.22 } as const;
const POWDER = { wide: 6, deep: 3, start: 1, more: 2, upLeast: 0.5, upMore: 0.8, big: 0.7, life: 60, flat: 0.6, fall: 0.085, drag: 0.97 } as const;
const BANG = { halfWidth: 24, halfDepth: 18, share: 1, throws: 0.7, powder: 90, up: 2.4, spread: 2.4, reach: 46, rounds: 14 } as const;
const BLADE = { down: 6, reach: 0.95, flat: 0.75, share: 0.2, throws: 0.55, powder: 3, ahead: 0.7, aheadDown: 0.5, up: 0.8, arcSpread: 0.6, settle: 34 } as const;
const LANDING = { high: 6, hopWide: 1.05, plainWide: 0.8, hopDeep: 1.25, plainDeep: 0.9, share: 0.82, throws: 0.5, hopPrintWide: 0.95, plainPrintWide: 0.7, hopPrintDeep: 1.1, plainPrintDeep: 0.8, print: 0.8, hopPowder: 14, plainPowder: 8, up: 1.1, spread: 1.1, settle: 26 } as const;
const FIRST_PRINT = { wide: 0.8, deep: 0.7, press: 0.8 } as const;
const WAY = { settle: 24, flat: 0.8, slideWide: 0.8, slideShare: 0.6, slideThrow: 0.4, smallWide: 2.2, smallShare: 0.07, wide: 4.8, wideWeight: 1.6, fastWider: 1, fastShare: 0.78, share: 0.4, shareWeight: 0.09, fastThrow: 5, throwWeight: 0.5, mostWeight: 2.2, foot: 1.5 } as const;
const LOOSE = { looks: 90, wind: 0.55, chanceFrom: 0.5, chance: 0.8, strong: 1.1, strongest: 2.5, leastPile: 0.5, share: 0.3, surface: 0.15, mostShare: 0.5, least: 0.05, start: 0.6, startMore: 1.5, along: 0.6, up: 0.25, upMore: 0.2, life: 200, pull: 0.08, carried: 0.9, fall: 0.012, before: 9, touch: 14 } as const;

const WHOLE: Swing = { angle: 0, arc: FULL_TURN };

export {
  BANG, BLADE, DICE_START, FAST, FIRST_AMOUNT, FIRST_PRINT, LANDING, LOOSE, LOST_PX, MOVES, PLOUGH, POWDER, PRINT, PUT, RING, SETTLE, SLANT, SOFT_STEP, SOLE, SPRAY,
  STRIDE, WAY, WHOLE,
};
