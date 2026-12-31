/* @layer bridge-wasm @kind constants */
const SMOOTHING_ROUNDS = 240;
const MIN_DEPTH = 1;
const WALL_DROP = 2.5;
const SLOPE_BLUR_PX = 5;
const STEEPEST_ROOF = 0.05;
const MARK_CHANNELS = 4;
const SURFACE_CHANNELS = 4;
const LEAST_RAMP = 48;
const LONGEST_RAMP = 240;
const RAMP_SHARE = 3;
const PLAN_CHANNELS = 4;
const FULL_MARK = 255;
const SKY_LEVEL = 0;
const SKY_RIM = 2;
const SHALLOW_LEVEL = -5;
const OUTLINE_PX = 2;
const OBJECTS_A_STEP = 200;
const CHANNEL_BITS = 5;
const CHANNEL_MOST = 31;
const LEAF_TINT = 0.45;
const PLAIN_TINT = 0.12;
const VIVID_TINT = 0.35;
const TINT_CHANNELS = 4;
const OVERLAP_PX = 3;

const NO_CROWN = 30;
const SLANT = Math.SQRT1_2;
const LONGEST_RIM = 24;
const RIM_TILT = 0.7;
const WALL_ROWS = 3;
const WALL_REACH = 1.3;
const REACH_ROWS = 2;
const DECK_FROM = -4;
const DECK_TO = 1;
const BEND_ROWS = 4;
const FLAT_TOP = { normalX: 0, normalY: 0 } as const;
const RIM_BELOW = 0.01;
const FEWEST_GAPS = 0.06;
const OUTLINE_SHARE = 0.8;
const PANE_SHARE = 0.8;
const CLIFF_LOOK = 30;
const LOWEST_CLIFF = 3;
const WIDEST_FACE = 220;
const FACE_NORMAL = 0.97;
const FOOT_SIDEWAYS = 2;
const THICK_GROUND = 6;
const EASE_CELLS = 3;
const LEAF_SEAM_PX = 4;
const BROW_ENTRIES: ReadonlySet<number> = new Set([39, 71]);
const SHORE_ENTRIES: ReadonlySet<number> = new Set([114, 115, 116, 118]);
const ABYSS_ENTRIES: ReadonlySet<number> = new Set([49, 57]);
const ABYSS_PX = 48;
const ROCK: ReadonlySet<number> = new Set([0x22, 0x23, 0x24, 0x27]);
const WALL_INK: ReadonlySet<number> = new Set([33, 34, 49, 50, 65, 66]);
const RUBBLE = { ink: new Set([122, 123, 124, 125]), hole: 121, below: 8, deep: 5 } as const;
const WALL_INK_PX = 9;
const CANOPY_GAP_PX = 14;
const SKY_SHARE = 0.04;
const BROW_PX = 12;
const LIP_FADE_PX = 7;
const SHORTEST_LIP = 3;
const LIP_CELLS = 5;
const SHORE_CELLS = 2;
const SOLID_ATTRIBUTES: ReadonlySet<number> = new Set([1, 2, 3]);
const SIDE_LOOK = 3;
const PIXELS_A_STEP = 90000;
const SLOPE_ROUNDING = 14;
const SLOPE_ENDS = 5;
const COMMON_GROUND = 0.01;
const RARE_GROUND = 0.001;
const NEVER_ON_FACES = 0.0005;
const TILE_WAYS: readonly (readonly [across: number, down: number])[] = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, -1], [-1, 1]];

const DOOR_LAMP = { before: 3, farthest: 9, lean: 0.35, height: 10 } as const;
const CAVE_NOTCH = { width: 2, height: 3 } as const;
const NIBBLE = 4;
const HEX = 16;

const FULLEST_ROUND = 0.98;
const GROUNDED_RISE = 1.6;
const FEET_BELOW = [1, 0.7, 0.3] as const;
const FEET_ACROSS = [1, 0.35] as const;
const FEET_SPREAD = FEET_BELOW.flatMap((below, down) =>
  FEET_ACROSS.flatMap((share, aside) => [-aside, aside].map((across) => ({ across, down: down + 1, mark: Math.round(below * share * FULL_MARK) }))));
const LARGEST_FOOTED = { cols: 6, rows: 8 } as const;
const FEET_MARKS = 96;
const FOOT_ROWS = 1;

const FALL_ATTRIBUTE = 0x02;
const WIDEST_FALL = 5;
const LOWEST_FALL = 4;
const FALL_DROP = 24;
const BRIM_ROWS = 6;
const NO_ENTRY = 255;

export {
  ROCK,
  BRIM_ROWS, NO_ENTRY, FALL_ATTRIBUTE, FALL_DROP, LOWEST_FALL, WIDEST_FALL,
  FEET_MARKS, FEET_SPREAD, FOOT_ROWS, FULLEST_ROUND, GROUNDED_RISE, LARGEST_FOOTED,
  CANOPY_GAP_PX, DOOR_LAMP, CAVE_NOTCH, NEVER_ON_FACES, RARE_GROUND, SKY_SHARE, RUBBLE, WALL_INK, WALL_INK_PX,
  ABYSS_ENTRIES, ABYSS_PX, BROW_ENTRIES, BROW_PX, LIP_CELLS, LIP_FADE_PX, SHORTEST_LIP, SHORE_ENTRIES, SHORE_CELLS, SOLID_ATTRIBUTES,
  CHANNEL_BITS, CHANNEL_MOST, CLIFF_LOOK, COMMON_GROUND, EASE_CELLS, FACE_NORMAL, FEWEST_GAPS, FOOT_SIDEWAYS, LEAF_SEAM_PX, LEAF_TINT, LOWEST_CLIFF, NO_CROWN, OUTLINE_SHARE,
  PANE_SHARE, PIXELS_A_STEP, PLAIN_TINT, TILE_WAYS, TINT_CHANNELS, VIVID_TINT, WIDEST_FACE,
  BEND_ROWS, FLAT_TOP, DECK_FROM, DECK_TO, RIM_BELOW, FULL_MARK, LONGEST_RIM, RIM_TILT, REACH_ROWS, SLANT, WALL_REACH, WALL_ROWS, HEX, LEAST_RAMP, LONGEST_RAMP, MARK_CHANNELS, MIN_DEPTH, NIBBLE, OBJECTS_A_STEP, OUTLINE_PX, OVERLAP_PX, PLAN_CHANNELS, RAMP_SHARE, SHALLOW_LEVEL, SIDE_LOOK, SKY_LEVEL, SKY_RIM, SLOPE_BLUR_PX, SLOPE_ENDS, SLOPE_ROUNDING,
  SMOOTHING_ROUNDS, THICK_GROUND, STEEPEST_ROOF, SURFACE_CHANNELS, WALL_DROP,
};
