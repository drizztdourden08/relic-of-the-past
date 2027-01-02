/* @layer bridge-wasm @kind constants */
const MOST_BODIES = 15000;
const PLACE_PARTS = 4;
const SPEED_PARTS = 3;
const MAKE = { mass: 0, grip: 1, phase: 2, tumble: 3 } as const;
const LOOK = { tone: 0, drawing: 1, afloat: 2, resting: 3 } as const;
const MASS = { least: 0.75, more: 0.6 } as const;
const GRIP = { least: 0.6, more: 0.8 } as const;
const GRAVITY = 0.055;
const FRICTION = 0.8;
const WATER_FRICTION = 0.97;
const AFLOAT = { across: 0.0055, down: 0.0035, turn: 0.021, perGrip: 0.012, slow: 0.63, air: 0.35, shore: -0.25 } as const;
const LOW_AIR = 0.55;
const LOW_PX = 1;
const STILL_SPEED = 0.035;
const WAKE_AT = { square: 0.085, least: 0.55, more: 1.5 } as const;
const DRAG = { flying: 0.115, lying: 0.075, most: 0.55, always: 0.012 } as const;
const FLUTTER = { across: 0.016, down: 0.006, turn: 0.05, perGrip: 0.05, slow: 0.7 } as const;
const FALL_DRAG = { sinking: 0.36, rising: 0.1 } as const;
const HOP = { perSquare: 0.006, share: 0.25, least: 0.9, most: 1.5, base: 1.2, more: 1.4 } as const;
const BOUNCE = { wall: -0.22, floor: -0.22, from: -0.55 } as const;
const WALL_STEP = 0.35;
const FACE_SLIDE = { base: 0.05, across: 0.0012, down: 0.0008 } as const;
const KICK = { kept: 0.4, least: 0.7, more: 0.7, up: 0.45, upMore: 0.75 } as const;
const TUMBLE = { flying: 0.3, lying: 0.16, from: 0.06 } as const;
const STILL_WIND = { x: 0, y: 0, wave: 0 } as const;
const STREAM = { from: 5, lift: 0.012 } as const;
const BLOWING = 0.2;
const SEEN_MARGIN = 48;
const FALLING = {
  crown: 0.0042, shrub: 0.0012, petals: 2.2, calm: 0.45, perPeak: 0.4, perWave: 5, reach: 40, below: 60, spread: 0.8, flat: 0.45, up: 4,
  crownFrom: 26, crownMore: 16, shrubFrom: 14, shrubMore: 5,
} as const;
const EDGE_VIEW = 2;
const LEFT_OUT = 0.61803;

export {
  AFLOAT, BLOWING, BOUNCE, DRAG, EDGE_VIEW, FACE_SLIDE, FALL_DRAG, FALLING, FLUTTER, FRICTION, GRAVITY, GRIP, HOP, KICK, LEFT_OUT, LOOK, LOW_AIR, LOW_PX, MAKE, MASS, MOST_BODIES, PLACE_PARTS,
  SEEN_MARGIN, SPEED_PARTS, STILL_SPEED, STILL_WIND, STREAM, TUMBLE, WAKE_AT, WALL_STEP, WATER_FRICTION,
};
