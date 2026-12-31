/* @layer bridge-wasm @kind constants */
import type { Facing, FrontRefusal, RefusalReason } from './dev-tools.type';

const TELEPORT_CODE = {
  ok: 0,
  gateClosed: -1,
  noGame: -2,
  dialogOrMenu: -3,
  transition: -4,
  badArgument: -5,
  invalidPosition: -6,
  loadTimedOut: -7,
  linkDead: -8,
} as const;

const TELEPORT_ADVICE: Readonly<Record<number, string>> = {
  [TELEPORT_CODE.ok]: 'done',
  [TELEPORT_CODE.gateClosed]: 'developer tools are off for this core: turn Developer Tools on for the profile, or set the developer-tools gate word in a headless core',
  [TELEPORT_CODE.noGame]: 'no game is in play: load a save first (title, file select and the ending have no room to move in)',
  [TELEPORT_CODE.dialogOrMenu]: 'a dialogue, the item menu or the map is open: close it with rotp_press (A or Start), then call again',
  [TELEPORT_CODE.transition]: 'a load or a scroll is under way: pass wait (frames, such as 300) to rotp_teleport, or run frames with rotp_press, then call again',
  [TELEPORT_CODE.badArgument]: 'the screen, room, entrance or facing is out of range: check the screen id, or name an entrance of the same building',
  [TELEPORT_CODE.invalidPosition]: 'Link cannot stand there: use the suggested position, or pass force to place him anyway',
  [TELEPORT_CODE.loadTimedOut]: 'the loader did not reach normal play: read rotp_game_state, then run more frames or reload the save',
  [TELEPORT_CODE.linkDead]: 'Link has no health: set health with rotp_status_set, or reload the save',
};

const TELEPORT_FLAG = {
  force: 0x01,
  reload: 0x02,
  keepSprites: 0x04,
  worldLight: 0x10,
  worldDark: 0x20,
  layerUpper: 0x40,
  layerLower: 0x80,
} as const;

const RESULT_BYTES = 40;
const NO_SUGGESTION = 0xffff;
const KEEP = -1;

const FACINGS: readonly Facing[] = ['up', 'down', 'left', 'right'];

const REFUSAL_REASONS: ReadonlyArray<RefusalReason | null> = [
  null, 'out-of-bounds', 'wall', 'pit', 'deep-water', 'ledge', 'trigger-tile',
  'chest-hidden', 'chest-opened', 'chest-blocked',
];

const FRONT_REFUSALS: Readonly<Record<FrontRefusal, string>> = {
  'chest-hidden': 'is still hidden: clear the room first (defeat its enemies or solve its puzzle), then call again',
  'chest-opened': 'is already opened in this save: nothing is left to open',
  'chest-blocked': 'has no free spot under it from which A reaches it: stand beside it with x and y, or clear what blocks the floor',
};

const NO_SUCH_CHEST = 'is not among the chests of the loaded room: check the screen of the check, or teleport with x and y';

const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const WAIT_FRAMES_DEFAULT = 600;
const NAVIGATION_GATE_WORD = 3;

const MEMORY_SPACE_INDEX = { ram: 0, save: 1 } as const;
const MEMORY_SPACE_SIZE = { ram: 0x20000, save: 0x500 } as const;
const MEMORY_RANGE_CAP = 0x1000;

const MEMORY_ADVICE: Readonly<Record<number, string>> = {
  [-1]: 'developer tools are off for this core: turn Developer Tools on for the profile',
  [-2]: 'the address range leaves the space: ram is 0x00000-0x1FFFF, save is 0x000-0x4FF',
  [-3]: 'width is 1 or 2 bytes, and a range holds at most 4096 bytes',
};

const NEAR_NAME_LIMIT = 8;
const NEAR_EDIT_DISTANCE = 2;
const NEAR_EDIT_WORD_SPAN = 4;
const NEAR_EDIT_WEIGHT = 0.5;

const PAGE_SHIFT = 8;

const FACING_MASK = 3;
const LOWER_LAYER_BIT = 4;

const PALACE_INDEX_RAM = 0x40c;
const MESSAGE_INDEX_RAM = 0x1cf0;
const MENU_MODULE = 14;
const TEXT_SUBMODULE = 2;
const BIRD_MAP_SUBMODULE = 10;
const BIRD_PICK_RAM = 0x1af0;
const BIRD_WORLD_RAM = 0x1af1;
const DARK_LANDING = 8;
const LANDINGS_OF_A_WORLD = 8;
const DARK_WORLD_RAM = 0xf3ca;
const BIRD_PICK_STATE = 5;
const MAP_STATE_RAM = 0x200;

const UNKNOWN_ADVICE = 'unknown code: read rotp_game_state';

const RAW_FORM = /^(overworld|room):(0x[0-9a-f]+|\d+)(?::(\d+))?$/i;

const SPAWN_SETTLE_FRAMES = 2;
const BELOW_SPAWN_PX = 2 * TILE_PX;

const SECRET_BYTES = 3;
const FLOOR_CELLS = 0x1000;
const SECRET_SPAN = 64;
const OWN_SWORD = -1;
const WHIRLPOOL_SPRITE = 0xba;

export {
  BELOW_SPAWN_PX, BIRD_MAP_SUBMODULE, BIRD_PICK_RAM, BIRD_PICK_STATE, BIRD_WORLD_RAM, DARK_LANDING, DARK_WORLD_RAM, FACING_MASK, FACINGS, FLOOR_CELLS, FRONT_REFUSALS,
  HITBOX_TOP_PX, KEEP, LANDINGS_OF_A_WORLD, LOWER_LAYER_BIT, MAP_STATE_RAM, MEMORY_ADVICE, MEMORY_RANGE_CAP, MEMORY_SPACE_INDEX,
  MEMORY_SPACE_SIZE, MENU_MODULE, MESSAGE_INDEX_RAM, NAVIGATION_GATE_WORD, NEAR_EDIT_DISTANCE, NEAR_EDIT_WEIGHT,
  NEAR_EDIT_WORD_SPAN, NEAR_NAME_LIMIT, NO_SUCH_CHEST, NO_SUGGESTION, OWN_SWORD, PAGE_SHIFT, PALACE_INDEX_RAM, RAW_FORM,
  REFUSAL_REASONS, RESULT_BYTES, SECRET_BYTES, SECRET_SPAN, SPAWN_SETTLE_FRAMES, TELEPORT_ADVICE, TELEPORT_CODE,
  TELEPORT_FLAG, TEXT_SUBMODULE, TILE_PX, UNKNOWN_ADVICE, WAIT_FRAMES_DEFAULT,
  WHIRLPOOL_SPRITE,
};
