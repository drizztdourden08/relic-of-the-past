/* @layer bridge-wasm @kind data */
const FLATNESS = 0.42;
const SECTORS = 12;
const STAND = [
  { grow: 0, gaps: 0b000001000010, front: 'foam', back: 'light' },
  { grow: 1, gaps: 0b010000100001, front: 'foam', back: 'light' },
  { grow: 2, gaps: 0b110100110100, front: 'light', back: 'light' },
] as const;
const STAND_MS = 230;
const WALK = [
  { grow: 0, gaps: 0b000100000010, side: -1 },
  { grow: 1, gaps: 0b001000100001, side: -1 },
  { grow: 0, gaps: 0b010000000100, side: 1 },
  { grow: 1, gaps: 0b100001000010, side: 1 },
] as const;
const WALK_MS = 105;
const WALK_DROPS = [[1, -1, 'white'], [2, -2, 'foam'], [1, -3, 'foam'], [3, 0, 'light'], [2, 1, 'foam']] as const;
const SWIM_MS = 120;
const SWIM_PHASES = 3;
const FALL = [
  { grow: 0, gaps: 0b000000000000, crown: 3, drops: 0 },
  { grow: 1, gaps: 0b000000000000, crown: 7, drops: 9 },
  { grow: 3, gaps: 0b001000001000, crown: 5, drops: 13 },
  { grow: 5, gaps: 0b010010010001, crown: 1, drops: 8 },
  { grow: 7, gaps: 0b101001010010, crown: 0, drops: 0 },
  { grow: 9, gaps: 0b110110101101, crown: 0, drops: 0 },
] as const;
const FALL_MS = 75;
const OUT = [
  { grow: 0, gaps: 0b000100000100, crown: 2, drops: 5 },
  { grow: 2, gaps: 0b010010010010, crown: 0, drops: 3 },
  { grow: 4, gaps: 0b101010101010, crown: 0, drops: 0 },
] as const;
const OUT_MS = 90;
const RISE = [
  { grow: 0, gaps: 0b000000000000, crown: 3, drops: 4 },
  { grow: 1, gaps: 0b000100000100, crown: 5, drops: 8 },
  { grow: 2, gaps: 0b010010001001, crown: 3, drops: 10 },
  { grow: 4, gaps: 0b101001010010, crown: 0, drops: 5 },
  { grow: 5, gaps: 0b110110101101, crown: 0, drops: 0 },
] as const;
const RISE_MS = 80;
const CROWNS = { fall: { looks: FALL, ms: FALL_MS }, out: { looks: OUT, ms: OUT_MS }, rise: { looks: RISE, ms: RISE_MS } } as const;
const DRIP_COLUMNS = [-0.55, 0.3, -1, 0.75, -0.15, 1] as const;
const CROWN = [-1, -0.62, -0.2, 0.24, 0.66, 1] as const;

export {
  CROWN, CROWNS, DRIP_COLUMNS, FLATNESS, SECTORS, STAND, STAND_MS, SWIM_MS, SWIM_PHASES, WALK, WALK_DROPS, WALK_MS,
};
