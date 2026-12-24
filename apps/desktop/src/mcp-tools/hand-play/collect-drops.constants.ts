/* @layer renderer-app @kind constants */
import type { WalkStop } from './hand-play.type';

const ENDING_STOPS: readonly WalkStop[] = ['screen-changed', 'dialogue', 'menu', 'not-in-play', 'time-limit', 'core-stopped'];

const PICKUP_WAIT_FRAMES = 120;
// A heart from the top of a tree or a tall enemy takes about 300 frames to land.
const FALL_WAIT_FRAMES = 420;
const DROP_TRIES = 3;
const DROP_MOVED_PX = 8;
const WATCH_SLACK_PX = 8;
const BARRIER_STEP_PX = 8;

const LIES: Readonly<Record<string, string>> = {
  'wall': 'it lies in a wall or behind one',
  'pit': 'it lies over a pit',
  'ledge': 'it lies on a ledge',
  'deep-water': 'it lies in deep water and Link has no Flippers',
  'trigger-tile': 'it lies on a stair or warp tile',
  'out-of-bounds': 'it lies at the edge of the loaded area',
};

const BARRIERS: Readonly<Record<string, string>> = {
  'wall': 'a wall',
  'pit': 'a pit',
  'ledge': 'a ledge',
  'deep-water': 'deep water',
  'trigger-tile': 'a stair or warp tile',
  'out-of-bounds': 'the edge of the loaded area',
};

const NO_ROUTE = 'no walking route leads to it';
const GONE = 'it was gone before Link touched it: most drops fade after about 8 seconds, and the game removes a drop far '
  + 'from Link';
const OTHER_FLOOR = 'it lies on the other floor of the room';
const NOT_TAKEN = 'Link touched it and the game did not give it to him';
const STILL_IN_AIR = 'it is still in the air, too high for Link to touch';
const FLED = 'it moved away from the spot Link walked to';
const NO_HOME = 'the place Link stands on is not one he can be set back to';
const NO_PLACE_SPOT = 'the game refuses Link at every spot from which he touches it';

export {
  BARRIER_STEP_PX, BARRIERS, DROP_MOVED_PX, DROP_TRIES, ENDING_STOPS, FALL_WAIT_FRAMES, FLED, GONE, LIES, NO_HOME,
  NO_PLACE_SPOT, NO_ROUTE, NOT_TAKEN, OTHER_FLOOR, PICKUP_WAIT_FRAMES, STILL_IN_AIR, WATCH_SLACK_PX,
};
