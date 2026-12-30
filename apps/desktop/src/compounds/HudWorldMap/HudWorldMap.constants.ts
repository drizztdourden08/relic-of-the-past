/* @layer renderer-hud @kind constants */
const EASE_MS = 140;

const SMALLEST_STEP = 0.001;

const PIN_EDGE = '#141018';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const WATER_STRENGTH = 1;

const APART_TURNS = 8;

const APART = 2.1;

const DOT = '#ffffff';

const NEXT_DOT = '#ffd76a';

const SHADOW = 'rgba(12, 14, 30, 0.45)';

const WHOLE_SIGHT = 298;

const SIGN_SIZE = 2.25;

const GROWTH = 0.65;

const MOST_GROWTH = 2;

const GLOW = 'rgba(255, 240, 175, 0.95)';

const GLOW_EDGE = 'rgba(255, 236, 150, 0)';

const GLOW_MS = 1100;

const GLOW_REACH = 1.75;

const GLOW_CORE = 0.55;

const NAME_SIZE = 0.95;

const NAME_LIFT = 1.9;

const SOFT_SIZE = 0.62;

const SOFT_NAME = 'rgba(250, 248, 240, 0.86)';

const SOFT_EDGE = 0.5;

const FAR_NAMES = 10;

const SMALL_FROM = 1.5;

const NAMES_GROW = 1.6;

const FADE_SPEED = 6;

const LABEL_LINES: readonly number[] = [0, 1.4, -1.4, 2.6, -2.6];

const LABEL_ROOM = 0.6;

const SIGN_ROOM = 1;

export {
  APART, APART_TURNS, DOT, EASE_MS, FADE_SPEED, FAR_NAMES, GLOW, GLOW_CORE, GLOW_EDGE, GLOW_MS, GLOW_REACH, GROWTH,
  LABEL_LINES, LABEL_ROOM, MOST_GROWTH, NAME_LIFT, NAME_SIZE, NAMES_GROW, NEXT_DOT, PIN_EDGE, REDUCED_MOTION, SHADOW,
  SIGN_ROOM, SIGN_SIZE, SMALL_FROM, SMALLEST_STEP, SOFT_EDGE, SOFT_NAME, SOFT_SIZE, WATER_STRENGTH, WHOLE_SIGHT,
};
