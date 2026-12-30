/* @layer bridge-wasm @kind constants */
const MINUTE = 60_000;
const COVER_SLOT = 12 * MINUTE;
const COVER_HOLDS = 0.4;
const COVER_DICE = 31;
const SHOWER_DICE = 32;
const COVER_SPREAD: readonly (readonly [dice: number, cover: number])[] = [
  [0, 0], [0.05, 0], [0.14, 1.6], [0.28, 2.6], [0.55, 4], [0.84, 5.6], [0.94, 8], [0.98, 10], [1, 10],
];
const BEFORE_SHOWER = 2.5 * MINUTE;
const AFTER_SHOWER = 3 * MINUTE;
const SHOWER_COVER = { least: 8, more: 1.6, storm: 10 } as const;
const STORMY_BOLTS = 0.3;
const FULL_CHANGE_MS = 12_000;
const MOST_COVER = 10;

export {
  AFTER_SHOWER, BEFORE_SHOWER, COVER_DICE, COVER_HOLDS, COVER_SLOT, COVER_SPREAD, FULL_CHANGE_MS, MOST_COVER, SHOWER_COVER, SHOWER_DICE, STORMY_BOLTS,
};
