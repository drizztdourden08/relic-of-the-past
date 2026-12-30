/* @layer bridge-wasm @kind constants */
const BODY_LIMIT = 16;
const WHIRL_LIMIT = 4;
const PUSH_LIMIT = 24;
const PUSH_PER_SPEED = 0.34;
const FASTEST = 4;
const FALL_PUSH = 1.5;
const OUT_PUSH = 0.9;
const STOP_PUSH = 0.9;
const BLAST_PUSH = 3;
const BLAST_GROWTH_PX = 7;
const PARTS = 4;
const LINK = 16;
const OTHER_PLAYER = 17;
const SPRITE = 0;
const FOLLOWER = 1;
const THROWN = 5;
const SPLASH_ID = 0x15;
const SPLASH_SHARE = 0.55;
const STROKE_WHITE = 0xf1;
const STROKE_VIOLET = 0xff;
const WHIRL_ID = 0xba;
const FLAT_IDS: ReadonlySet<number> = new Set([0x55, 0x6c, 0xba]);
const STANDING_KINDS: ReadonlySet<number> = new Set([SPRITE, FOLLOWER, THROWN, LINK, OTHER_PLAYER]);
const TONES = { dark: 1, light: 2, foam: 3, white: 4 } as const;
const FRONT = 8;
const STRIPPED = 16;
const SPLASH_ROW = 0xa;
const SPLASH_COLORS: ReadonlySet<number> = new Set([1, 2, 6, 7]);
const BLUE_BODY_SHARE = 0.7;
const SPRITE_LAYER = 6;
const LOW_PX = 2;
const OVAL_REACH = 8;
const WALKERS: ReadonlySet<number> = new Set([FOLLOWER, LINK, OTHER_PLAYER]);
const WADING_PX = 5;
const SWIMMING_PX = 8;
const ABOVE_WATER_PX = 15;
const AROUND = [[0, 0], [0, -12], [-14, -6], [14, -6], [0, 8]] as const;
const LEAST_PX = 2;
const SMALL_WADING_PX = 3;
const DROP_PX = 7;
const SLOW = 0.18;
const FORGET_MS = 400;
const MOVE_MS = 34;
const WHIRL_RADIUS = 13;
const RISING_RADIUS = 9;

export {
  ABOVE_WATER_PX, AROUND, LEAST_PX, BLAST_GROWTH_PX, BLAST_PUSH, BLUE_BODY_SHARE, BODY_LIMIT, DROP_PX, FALL_PUSH, FASTEST, FLAT_IDS, FORGET_MS, FRONT, LINK, LOW_PX,
  MOVE_MS, OUT_PUSH, OVAL_REACH, PARTS, PUSH_LIMIT, PUSH_PER_SPEED, RISING_RADIUS, SLOW, SMALL_WADING_PX, SPLASH_COLORS, SPLASH_ID,
  SPLASH_SHARE, STROKE_VIOLET, STROKE_WHITE, SPLASH_ROW, SPRITE, SPRITE_LAYER, STANDING_KINDS, STOP_PUSH, STRIPPED, SWIMMING_PX, THROWN,
  TONES, WADING_PX, WALKERS, WHIRL_ID, WHIRL_LIMIT, WHIRL_RADIUS,
};
