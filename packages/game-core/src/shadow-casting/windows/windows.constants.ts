/* @layer bridge-wasm @kind constants */
const SPREAD_PX = 30;
const SHEET_CHANNELS = 4;
const CORE_RINGS = [{ reach: 1, share: 0.55 }, { reach: 2, share: 0.6 }] as const;
const HALO_RINGS = [{ reach: 5, share: 0.6 }, { reach: 13, share: 0.4 }] as const;
const DOOR_INSIDE = { back: 0.26, room: 0.9, roomFull: 0.75, floor: 0.35, floorFrom: 0.55, floorSoft: 0.3, frame: 0.24, narrow: 0.24, pale: '#fff0c0', palest: 0.12, amber: [1, 0.86, 0.7] } as const;
const DOOR_WAY = { share: 1.8, fade: 1.2, softSide: 2.5 } as const;
const DOOR_STEP = { share: 0.7, fade: 1.6, softSide: 7, wider: 6, length: 16 } as const;
const DOOR_BLOOM = { rings: [{ reach: 3, share: 0.3 }, { reach: 7, share: 0.35 }], lintel: 0.55 } as const;
const DOOR_LIGHT_FROM = 7;
const DOOR_MARGIN = 20;
const DOOR_LAMP_SHARE = 0.9;
const DARK_HOLE = 6;
const WIDE_HOLE = { core: 5, least: 100 } as const;
const THIN_HOLE = { core: 3, least: 36 } as const;
const HOLE_BOX = { x: -12, y: -2, width: 40, height: 46 } as const;
const WIDE_HOLE_BOX = { x: -16, y: -2, width: 64, height: 58 } as const;
const WARM = '#ffb257';
const SKY = '#a8c4ff';
const HOT = 0.3;
const FULL_PIXELS = 45;
const LEAST_SHARE = 0.5;
const NOON = 12;
const DAY = 24;
const SWITCH_HOURS = 0.07;
const HOUSE = { on: 17.5, onSpread: 0.9, late: 22.4, lateSpread: 1.5, lateShare: 0.18, off: 5, offSpread: 1.3 } as const;
const STEADY = { on: 17.4, off: 5.2, change: 1 } as const;
const NIBBLE = 4;
const HEX = 16;
const CHANNEL_MASK = 31;
const FULL_CHANNEL = 255;
const COLOR_SHIFTS = [0, 5, 10] as const;
const HASH = { start: 0x811c9dc5, prime: 0x01000193, range: 0x100000000 } as const;

export {
  DARK_HOLE, DOOR_BLOOM, DOOR_INSIDE, DOOR_LAMP_SHARE, DOOR_LIGHT_FROM, DOOR_MARGIN, DOOR_STEP, DOOR_WAY, HOLE_BOX, THIN_HOLE, WIDE_HOLE, WIDE_HOLE_BOX,
  CHANNEL_MASK, FULL_CHANNEL, COLOR_SHIFTS, CORE_RINGS, DAY, FULL_PIXELS, HALO_RINGS, HASH, HEX, HOT, HOUSE, LEAST_SHARE, NIBBLE, NOON, SHEET_CHANNELS, SKY, SPREAD_PX, STEADY, SWITCH_HOURS, WARM,
};
