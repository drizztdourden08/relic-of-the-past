/* @layer bridge-wasm @kind constants */
const BODY_LIMIT = 16;
const WHIRL_LIMIT = 4;
const PUSH_LIMIT = 24;
const WAKE_LIMIT = 16;
const WAKE_PER_SPEED = 0.088;
const WAKE_SHARE = 0.62;
const LEAST_WAKE = 3.6;
const FOOT_PUSHES = 5;
const FOOT_PUSH = 0.34;
const FOOT_RADIUS = 4;
const FOOT_MS = 50;
const GOLDEN = 0.618;
const RIVER_ZORA = 0x55;
const ZORA_WIDTH = 6;
const RUN_OFF_MS = 950;
const DRIP_MS = 55;
const FASTEST = 4;
const STOP_PUSH = 0.35;
const BLAST_PUSH = 3;
const SPLASH_PUSHES = { fall: 1.5, out: 0.9, rise: 0.8 } as const;
const BLAST_GROWTH_PX = 7;
const PARTS = 4;
const LINK = 16;
const OTHER_PLAYER = 17;
const SPRITE = 0;
const FOLLOWER = 1;
const THROWN = 5;
const SPLASH_ID = 0x15;
const CARRIED_ID = 0xec;
const SAME_SPLASH_MS = 200;
const SAME_SPLASH_PX = 16;
const SPLASH_SHARE = 0.55;
const RISE_SHARE = 0.9;
const STROKE_WHITE = 0xf1;
const STROKE_VIOLET = 0xff;
const WHIRL_ID = 0xba;
const GIFT_ID = 0xc0;
const GIFT_WIDTH = 20;
const FLAT_IDS: ReadonlySet<number> = new Set([0x0c, 0x55, 0x6c, 0xba]);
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
  CARRIED_ID, SAME_SPLASH_MS, SAME_SPLASH_PX, DRIP_MS, SPLASH_PUSHES, LEAST_WAKE, RISE_SHARE, WAKE_SHARE, FOOT_MS, FOOT_PUSH, FOOT_PUSHES, FOOT_RADIUS, GOLDEN, RIVER_ZORA, RUN_OFF_MS, WAKE_LIMIT, WAKE_PER_SPEED, ZORA_WIDTH,
  ABOVE_WATER_PX, AROUND, LEAST_PX, BLAST_GROWTH_PX, BLAST_PUSH, BLUE_BODY_SHARE, BODY_LIMIT, DROP_PX, FASTEST, FLAT_IDS, FORGET_MS, FRONT, GIFT_ID, GIFT_WIDTH, LINK, LOW_PX,
  MOVE_MS, OVAL_REACH, PARTS, PUSH_LIMIT, RISING_RADIUS, SLOW, SMALL_WADING_PX, SPLASH_COLORS, SPLASH_ID,
  SPLASH_SHARE, STROKE_VIOLET, STROKE_WHITE, SPLASH_ROW, SPRITE, SPRITE_LAYER, STANDING_KINDS, STOP_PUSH, STRIPPED, SWIMMING_PX, THROWN,
  TONES, WADING_PX, WALKERS, WHIRL_ID, WHIRL_LIMIT, WHIRL_RADIUS,
};
