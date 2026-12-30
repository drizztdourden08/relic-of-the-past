/* @layer bridge-wasm @kind data */
const JET_HALF = 10;
const SIDE_LIFT = 9;
const MIDDLE_LIFT = 4;
const JET_DROP = 2;
const BORN_PER_PX = 6.4;
const LONGEST_STEP_S = 0.05;
const PULL = 95;
const LOW_HOP = [1, 6] as const;
const HIGH_HOP = [6, 15] as const;
const FAR_SHARE = 0.06;
const FAR_SPEED = [10, 34] as const;
const REST_S = [0.08, 0.42] as const;
const WHITE_SHARE = 0.16;
const LANDING_PUSH = 0.2;
const LANDING_RADIUS = 2.4;
const MOST_LANDINGS = 6;
const MOST_FLECKS = 1400;

export {
  BORN_PER_PX, FAR_SHARE, FAR_SPEED, HIGH_HOP, JET_DROP, JET_HALF, LANDING_PUSH, LANDING_RADIUS, LONGEST_STEP_S, LOW_HOP, MIDDLE_LIFT, MOST_FLECKS,
  MOST_LANDINGS, PULL, REST_S, SIDE_LIFT, WHITE_SHARE,
};
