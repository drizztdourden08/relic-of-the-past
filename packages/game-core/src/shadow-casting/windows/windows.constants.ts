/* @layer bridge-wasm @kind constants */
const SPREAD_PX = 30;
const SHEET_CHANNELS = 4;
const CORE_RINGS = [{ reach: 1, share: 0.55 }, { reach: 2, share: 0.6 }] as const;
const HALO_RINGS = [{ reach: 5, share: 0.6 }, { reach: 13, share: 0.4 }] as const;
const WARM = '#ffb257';
const SKY = '#a8c4ff';
const HOT = 0.3;
const FULL_PIXELS = 45;
const LEAST_SHARE = 0.5;
const NOON = 12;
const DAY = 24;
const SWITCH_HOURS = 0.07;
const HOUSE = { on: 18.1, onSpread: 1.7, late: 22.4, lateSpread: 1.5, lateShare: 0.18, off: 5, offSpread: 1.3 } as const;
const STEADY = { on: 18.4, off: 5.2, change: 1 } as const;
const NIBBLE = 4;
const HEX = 16;
const CHANNEL_MASK = 31;
const COLOR_SHIFTS = [0, 5, 10] as const;
const HASH = { start: 0x811c9dc5, prime: 0x01000193, range: 0x100000000 } as const;

export {
  CHANNEL_MASK, COLOR_SHIFTS, CORE_RINGS, DAY, FULL_PIXELS, HALO_RINGS, HASH, HEX, HOT, HOUSE, LEAST_SHARE, NIBBLE, NOON, SHEET_CHANNELS, SKY, SPREAD_PX, STEADY, SWITCH_HOURS, WARM,
};
