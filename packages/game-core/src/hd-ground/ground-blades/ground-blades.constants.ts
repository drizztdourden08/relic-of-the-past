/* @layer bridge-wasm @kind constants */
const SPRITE_CAST = 0;
const TRAP_SIZE: ReadonlyMap<number, number> = new Map([[0x7d, 32], [0x8a, 16]]);
const LARGE_TRAP = 32;
const TILE_LAYERS = 2;
const MOST_GROUND_OWNER = 2;
const SPIN = { pxPerStep: 7, kickFrames: 9, kickPerFrame: 0.6, mostFrames: 4 } as const;
const JOLT_FRAMES = 2.5;
const TIP_PX = { stuck: 1, bounced: 4 } as const;
const OWNER_BYTES = 2;
const OWNER = { floor: 1, asDrawn: 4, sprite: 6 } as const;
const LEAST_WAY_PX = 1;
const LONGEST_WAY_PX = 24;
const WALL_AHEAD_PX = 5;
const SOLID_THINGS: ReadonlySet<number> = new Set([0x04, 0x26, 0x44, ...Array.from({ length: 16 }, (_, at) => 0x70 + at)]);
const FRAME_MS = 1000 / 60;
const FORGET_MS = 500;
const STOPPED_MS = 30;
const LEAST_RUN_PX = 6;
const SPARK = { count: 9, lives: 17, livesLeast: 8, least: 0.75, spread: 1.5, clear: 0.86, speed: 2.1, speedLeast: 0.9, drag: 0.86, late: 3, aside: 0.3, hot: 0.35, warm: 0.7 } as const;
const SPARK_INKS = { hot: 0xc9, warm: 0xce, cool: 0xcf } as const;
const DICE_SPAN = 1 << 24;
const SPARK_ROWS = 20;
const SHADE_REACH = 5;
const SPARK_REACH = 26;

export {
  DICE_SPAN, FORGET_MS, FRAME_MS, JOLT_FRAMES, LARGE_TRAP, LEAST_RUN_PX, LEAST_WAY_PX, LONGEST_WAY_PX, MOST_GROUND_OWNER, OWNER, OWNER_BYTES, SHADE_REACH, SOLID_THINGS, SPARK, SPARK_INKS, SPARK_REACH, SPARK_ROWS, SPIN, SPRITE_CAST, STOPPED_MS, TILE_LAYERS, TIP_PX,
  TRAP_SIZE, WALL_AHEAD_PX,
};
