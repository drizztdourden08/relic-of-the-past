/* @layer bridge-wasm @kind constants */
import type { ShowerChance, ShowerState, Sky } from './showers.type';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const SLOTS: Readonly<Record<Exclude<ShowerChance, 'off'>, { length: number; share: number }>> = {
  rare: { length: 30 * MINUTE, share: 0.6 },
  normal: { length: 18 * MINUTE, share: 0.72 },
  often: { length: 10.2 * MINUTE, share: 0.85 },
};
const STORM_SHARE = 0.07;
const LONG_SHARE = 0.22;
const SHORT = { least: 1.4 * MINUTE, more: 1.8 * MINUTE, level: 0.6, dryMs: 2.5 * MINUTE, poolMs: 4 * MINUTE, boltShare: 0 } as const;
const LONG = { least: 4 * MINUTE, more: 2.5 * MINUTE, level: 0.8, dryMs: 4 * MINUTE, poolMs: 7 * MINUTE, boltShare: 0.04 } as const;
const STORM = { least: 5 * MINUTE, more: 3 * MINUTE, level: 1, dryMs: 6 * MINUTE, poolMs: 11 * MINUTE, boltShare: 0.42 } as const;
const ROOM_TO_START = 2 * MINUTE;
const LEVEL_MORE = 0.25;
const SLOTS_BACK = 2;
const GLOOM = { before: 45 * SECOND, after: 12 * SECOND, clears: 25 * SECOND, cleared: 35 * SECOND } as const;
const RAIN = { grows: 35 * SECOND, thins: 40 * SECOND } as const;
const WET = { from: 4 * SECOND, full: 70 * SECOND } as const;
const POOLS = { from: 15 * SECOND, full: 100 * SECOND } as const;
const DRY_WAIT = 0.2;
const BOLT_CELL = 9 * SECOND;
const BOLT_MARGIN = 45 * SECOND;
const BOLT_ROUNDS = 100_000;
const BOLT_SPREAD = 0.5;
const FULL_CHANGE_MS = 3 * SECOND;
const STORY_RAIN_ENDS = 2;
const FIRST_SPECIAL_AREA = 0x80;
const LEAF_AREAS: ReadonlySet<number> = new Set([0x00, 0x40]);
const PEAK_AREAS: ReadonlySet<number> = new Set([0x03, 0x05, 0x07, 0x43, 0x45, 0x47]);
const DESERT_AREAS: ReadonlySet<number> = new Set([0x30, 0x3a]);
const DESERT_SHARE = 0.08;
const UNDER_SKY: Sky = { gloom: 1, rain: 1, wet: 1, pools: 1 };
const UNDER_LEAVES: Sky = { gloom: 0.5, rain: 0.1, wet: 0, pools: 0 };
const NO_SKY: Sky = { gloom: 0, rain: 0, wet: 0, pools: 0 };
const NO_SHOWER: ShowerState = { ...NO_SKY, bolt: null, isKnown: false };

export {
  BOLT_CELL, BOLT_MARGIN, BOLT_ROUNDS, BOLT_SPREAD, DESERT_AREAS, DESERT_SHARE, DRY_WAIT, FIRST_SPECIAL_AREA, FULL_CHANGE_MS, GLOOM, LEAF_AREAS, LEVEL_MORE,
  LONG, LONG_SHARE, NO_SHOWER, NO_SKY, PEAK_AREAS, POOLS, RAIN, ROOM_TO_START, SHORT, SLOTS, SLOTS_BACK, STORM, STORM_SHARE, STORY_RAIN_ENDS, UNDER_LEAVES, UNDER_SKY, WET,
};
