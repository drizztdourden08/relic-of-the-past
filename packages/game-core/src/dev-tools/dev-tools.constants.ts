/* @layer bridge-wasm @kind constants */
import type { Facing, RefusalReason } from './dev-tools.type';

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
];

const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const WAIT_FRAMES_DEFAULT = 600;

const MEMORY_SPACE_INDEX = { ram: 0, save: 1 } as const;
const MEMORY_SPACE_SIZE = { ram: 0x20000, save: 0x500 } as const;
const MEMORY_RANGE_CAP = 0x1000;

const MEMORY_ADVICE: Readonly<Record<number, string>> = {
  [-1]: 'developer tools are off for this core: turn Developer Tools on for the profile',
  [-2]: 'the address range leaves the space: ram is 0x00000-0x1FFFF, save is 0x000-0x4FF',
  [-3]: 'width is 1 or 2 bytes, and a range holds at most 4096 bytes',
};

const SPECIAL_SCREEN_MIN = 0x80;
const SPECIAL_ROOM_OF_SCREEN: Readonly<Record<number, number>> = { 0x80: 0x180, 0x81: 0x182 };
const SPECIAL_ROOMS: readonly number[] = [0x180, 0x181, 0x182, 0x189];

const NEAR_NAME_LIMIT = 8;

export {
  FACINGS, HITBOX_TOP_PX, KEEP, MEMORY_ADVICE, MEMORY_RANGE_CAP, MEMORY_SPACE_INDEX, MEMORY_SPACE_SIZE,
  NEAR_NAME_LIMIT, NO_SUGGESTION, REFUSAL_REASONS, RESULT_BYTES, SPECIAL_ROOMS, SPECIAL_ROOM_OF_SCREEN,
  SPECIAL_SCREEN_MIN, TELEPORT_ADVICE, TELEPORT_CODE, TELEPORT_FLAG, TILE_PX, WAIT_FRAMES_DEFAULT,
};
