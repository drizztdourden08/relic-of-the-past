/* @layer renderer-hud @kind constants */
const CLEAR_ROOMS = [4, 1] as const;

const LEVEL_STEP = 2;

const LEVEL_TRIES = 70;

const GRAZE = 1;

const EXIT_SHIFTS = [0.6, 0] as const;

const LANE_FROM = 0.2;

const LANE_SPAN = 0.6;

const STRAIGHT = 0.5;

const DPAD_SPOTS = ['DPAD_UP', 'DPAD_DOWN', 'DPAD_LEFT', 'DPAD_RIGHT'] as const;

export { CLEAR_ROOMS, DPAD_SPOTS, EXIT_SHIFTS, GRAZE, LANE_FROM, LANE_SPAN, LEVEL_STEP, LEVEL_TRIES, STRAIGHT };
