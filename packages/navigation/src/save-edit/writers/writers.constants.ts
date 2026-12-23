/* @layer bridge-wasm @kind constants */
import type { DungeonPlanMode } from './write-plan.type';

const BYTE_MASK = 0xff;
const BYTE_BITS = 8;
const WORD_WIDTH = 2;
const BIT_INDEX_MASK = 7;
const BIT_INDEX_SHIFT = 3;

/** The rooms the save block holds a word for; a higher id sits in the second bank, outside the block. */
const BLOCK_ROOM_COUNT = 0x140;
const OVERWORLD_AREA_COUNT = 0x80;

/** Progress entries whose bits are flags: the two story flag bytes, the room word bytes and the giver bits. */
const FLAG_BUFFERS: readonly number[] = [1, 2, 9, 10, 11, 16, 17, 18, 21, 22, 25];

/** Progress entries that hold a stage the game only raises: the story step and the map icons. */
const STAGE_BUFFERS: readonly number[] = [0, 20];

const BED_STATE_BUFFER = 12;

const BIG_KEYS_OFFSET = 0x366;
const BOMBS_OFFSET = 0x343;
const SWORD_AT_SMITHS_ADDRESS = 0xf41d;
const HELD_BOMB_CAPACITY = 10;

/** The pendant each palace hands over, by the game's own table (kDungeonCrystalPendantBit). */
const PENDANT_FIELD_BY_PALACE: Readonly<Record<number, string>> = { 4: 'pendant.courage', 6: 'pendant.wisdom', 20: 'pendant.power' };

const CRYSTAL_FIELD_PREFIX = 'crystal.';

const AP_FIELD_PREFIX = 'hook.ap-';

const DUNGEON_LABEL_KEY: Record<DungeonPlanMode, string> = {
  complete: 'save-studio-dungeons:change.complete',
  reset: 'save-studio-dungeons:change.reset',
};

export {
  AP_FIELD_PREFIX, BED_STATE_BUFFER, BIG_KEYS_OFFSET, BIT_INDEX_MASK, BIT_INDEX_SHIFT, BLOCK_ROOM_COUNT, BOMBS_OFFSET, BYTE_BITS,
  BYTE_MASK, CRYSTAL_FIELD_PREFIX, DUNGEON_LABEL_KEY, FLAG_BUFFERS, HELD_BOMB_CAPACITY, OVERWORLD_AREA_COUNT, PENDANT_FIELD_BY_PALACE,
  STAGE_BUFFERS, SWORD_AT_SMITHS_ADDRESS, WORD_WIDTH,
};
