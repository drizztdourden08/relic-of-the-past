/* @layer bridge-wasm @kind constants */
const SPRITE_CAST = 0;
const TRAP_SIZE: ReadonlyMap<number, number> = new Map([[0x7d, 32], [0x8a, 16]]);
const LARGE_TRAP = 32;
const TILE_LAYERS = 2;
const PLATE_INKS: ReadonlySet<number> = new Set([9, 10]);
const FIRST_SPRITE_INK = 128;
const INKS_PER_ROW = 16;
const OWNER_BYTES = 2;
const OWNER = { ground: 1, asDrawn: 4, sprite: 6 } as const;
const LEAST_WAY_PX = 1;
const LONGEST_WAY_PX = 24;
const WALL_AHEAD_PX = 5;
const FRAME_MS = 1000 / 60;
const FORGET_MS = 500;
const STOPPED_MS = 30;
const SPARK = { count: 9, lives: 17, livesLeast: 8, spread: 1.45, speed: 2.1, speedLeast: 0.9, drag: 0.86, late: 3, aside: 0.3, hot: 0.35, warm: 0.7 } as const;
const SPARK_INKS = { hot: 0xc9, warm: 0xce, cool: 0xcf } as const;
const DICE_SPAN = 1 << 24;
const SPARK_ROWS = 20;
const SHADE_REACH = 5;
const SPARK_REACH = 26;

export {
  DICE_SPAN, FIRST_SPRITE_INK, FORGET_MS, FRAME_MS, INKS_PER_ROW, LARGE_TRAP, LEAST_WAY_PX, LONGEST_WAY_PX, OWNER, OWNER_BYTES, PLATE_INKS, SHADE_REACH, SPARK, SPARK_INKS, SPARK_REACH, SPARK_ROWS, SPRITE_CAST, STOPPED_MS, TILE_LAYERS,
  TRAP_SIZE, WALL_AHEAD_PX,
};
