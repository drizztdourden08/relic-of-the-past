/* @layer renderer-app @kind constants */
import type { WalkStop } from './hand-play.type';

const ENTRANCE_RAM = 0x10e;
const SCREEN_PX = 512;
const SCREEN_TILES = 64;
const QUARTER_COLUMNS = 7;
const QUARTER_ROW_SHIFT = 3;
const SPECIAL_AREAS_FROM = 0x80;
const LARGE_AREA_PX = 768;
const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const ARRIVE_PX = 2;
const STEER_PX = 1;
const STEER_STALLS = 2;
const PX_PER_HOLD_FRAME = 2;
const MAX_HOLD_FRAMES = 8;
const STALL_LIMIT = 6;
const WALK_FRAME_BASE = 240;
const WALK_FRAMES_PER_TILE = 24;
const FACE_FRAMES = 1;
const SETTLE_FRAMES = 4;
const PLACE_SETTLE_FRAMES = 12;
const PLACE_STOPS: readonly WalkStop[] = ['nearest', 'no-path', 'blocked', 'frame-limit'];

const EDGE_ORIGIN = 'ow-border';
const HOLE_ORIGIN = 'fall-hole';
const HOLE_REACH_TILES = 3;
const SQUARE = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
const EXIT_NEAR_PX = 24;
const LANE_SLACK_PX = 1;
const EXIT_FAR_PX = 56;
const STAND_FIRST = 'nothing was done, Link does not stand before this exit: call rotp_stand_at_exit with the same id first';
const EXIT_CHUNK_FRAMES = 4;
const EXIT_FRAME_LIMIT = 600;
const EXIT_STALL_FRAMES = 60;
const EXIT_PASS_TILES = 3;
const STEP_OUT_COST = 12;

const UNTOUCHABLE = 'nothing hurts it as it is now (closed, hidden, armoured or a trap): go near or wait until it moves, then call again';
const BIG_ROCK = 'a big rock';
const THROW_FIRST = 'Link holds a big rock over his head and cannot walk with it, so throw it first with rotp_action throw';
const KILL_ROUNDS = 3;
const KILL_ROUND_FRAMES = 20;
const FULL_ARMOR_PCT = 100;

const WAIT_CHUNK_FRAMES = 2;
const WAIT_FRAME_LIMIT = 600;
const MAX_WAIT_FRAMES = 3600;
const ITEM_POSE_RAM = 0x2da;
const EFFECT_TYPES_RAM = 0xc4a;
const EFFECT_SLOTS = 10;
const ITEM_RECEIPT_EFFECT = 0x22;

const NO_FLOOD = 'the reachability flood gave nothing for this screen: wait for normal play (rotp_wait_until play), then '
  + 'call again';
const NO_NAVIGATION_DATA = 'navigation data is off: turn on "Navigation data reads" under Developer Tools for the '
  + 'profile, then call again';
const NO_COMBAT_CHEATS = 'the combat cheats are off: turn on cheats and the combat category for the profile, then call again';
const CORE_STOPPED = 'the core stopped taking frame steps: check that a game is loaded and the app window is alive';
const PLACE_HINT = 'pass place:true to set the position on this same screen';
const NO_PLACE_HINT = 'read rotp_game_state for what is on screen, then go on from there';
const PLACE_STARTED_CHANGE = 'the position was set, then the game started a screen change from it';
const STAND_SCENE_NOTE = 'the game ran a short scene at the stand tile (a big door opening, for example) and Link is '
  + 'still on this screen: go on with rotp_go_through_exit';
const STAND_STILL_LOADING = 'the game started a screen change on the way to the stand tile and it has not ended yet: '
  + 'call rotp_wait_until with transition-done, then read rotp_game_state';
const NO_STAND_TILE = 'no way on foot leads to this exit from where Link stands: another part of the place, a jump, a fall or a '
  + 'different door is the way there';

const CROSSED: readonly string[] = ['changed', 'passed'];
const ALREADY_ACROSS = 'Link is on the other side of this edge already';

const DIRECTION_OPTIONS = [
  { value: 'up', label: 'up' },
  { value: 'down', label: 'down' },
  { value: 'left', label: 'left' },
  { value: 'right', label: 'right' },
] as const;

export {
  ALREADY_ACROSS, ARRIVE_PX, CORE_STOPPED, CROSSED, DIRECTION_OPTIONS, EDGE_ORIGIN, EFFECT_SLOTS, EFFECT_TYPES_RAM, ENTRANCE_RAM, EXIT_CHUNK_FRAMES, EXIT_FAR_PX, EXIT_FRAME_LIMIT, EXIT_NEAR_PX,
  EXIT_PASS_TILES, EXIT_STALL_FRAMES, FACE_FRAMES, FULL_ARMOR_PCT, HITBOX_TOP_PX, HOLE_ORIGIN, HOLE_REACH_TILES, ITEM_POSE_RAM, ITEM_RECEIPT_EFFECT,
  KILL_ROUND_FRAMES, KILL_ROUNDS, LANE_SLACK_PX, LARGE_AREA_PX, MAX_HOLD_FRAMES, MAX_WAIT_FRAMES, NO_COMBAT_CHEATS, NO_FLOOD, NO_NAVIGATION_DATA, NO_PLACE_HINT,
  NO_STAND_TILE, PLACE_HINT, PLACE_SETTLE_FRAMES, PLACE_STARTED_CHANGE, PLACE_STOPS, PX_PER_HOLD_FRAME,
  QUARTER_COLUMNS, QUARTER_ROW_SHIFT, SCREEN_PX, SCREEN_TILES, SETTLE_FRAMES, SPECIAL_AREAS_FROM, SQUARE, STALL_LIMIT, STAND_FIRST, STAND_SCENE_NOTE,
  STAND_STILL_LOADING, STEER_PX, STEER_STALLS, STEP_OUT_COST, TILE_PX, BIG_ROCK, THROW_FIRST, UNTOUCHABLE, WAIT_CHUNK_FRAMES, WAIT_FRAME_LIMIT, WALK_FRAMES_PER_TILE, WALK_FRAME_BASE,
};
