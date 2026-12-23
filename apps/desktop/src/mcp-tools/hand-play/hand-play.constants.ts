/* @layer renderer-app @kind constants */
const SCREEN_PX = 512;
const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const ARRIVE_PX = 2;
const PX_PER_HOLD_FRAME = 2;
const MAX_HOLD_FRAMES = 8;
const STALL_LIMIT = 6;
const WALK_FRAME_LIMIT = 3600;
const FACE_FRAMES = 1;
const SETTLE_FRAMES = 4;

const EXIT_CHUNK_FRAMES = 4;
const EXIT_FRAME_LIMIT = 600;
const EXIT_STALL_FRAMES = 60;
const EXIT_PASS_TILES = 3;
const DARK_WORLD_BIT = 0x40;
const SCREEN_INDEX_MASK = 0x3f;

const KILL_SETTLE_FRAMES = 60;
const FULL_ARMOR_PCT = 100;

const WAIT_CHUNK_FRAMES = 2;
const WAIT_FRAME_LIMIT = 600;
const MAX_WAIT_FRAMES = 3600;
const ITEM_POSE_RAM = 0x2da;

const NO_FLOOD = 'the reachability flood gave nothing for this screen: turn on Developer Tools and its navigation data '
  + 'for the profile, and wait for normal play (rotp_wait_until play)';
const NO_COMBAT_CHEATS = 'the combat cheats are off: turn on cheats and the combat category for the profile, then call again';
const CORE_STOPPED = 'the core stopped taking frame steps: check that a game is loaded and the app window is alive';
const PLACE_HINT = 'pass place:true to set the position on this same screen';

const DIRECTION_OPTIONS = [
  { value: 'up', label: 'up' },
  { value: 'down', label: 'down' },
  { value: 'left', label: 'left' },
  { value: 'right', label: 'right' },
] as const;

export {
  ARRIVE_PX, CORE_STOPPED, DARK_WORLD_BIT, DIRECTION_OPTIONS, EXIT_CHUNK_FRAMES, EXIT_FRAME_LIMIT, EXIT_PASS_TILES,
  EXIT_STALL_FRAMES, FACE_FRAMES, FULL_ARMOR_PCT, HITBOX_TOP_PX, ITEM_POSE_RAM, KILL_SETTLE_FRAMES, MAX_HOLD_FRAMES,
  MAX_WAIT_FRAMES, NO_COMBAT_CHEATS, NO_FLOOD, PLACE_HINT, PX_PER_HOLD_FRAME, SCREEN_INDEX_MASK, SCREEN_PX,
  SETTLE_FRAMES, STALL_LIMIT, TILE_PX, WAIT_CHUNK_FRAMES, WAIT_FRAME_LIMIT, WALK_FRAME_LIMIT,
};
