/* @layer bridge-wasm @kind constants */
import type { DungeonPlanMode } from './write-plan.type';

const BYTE_MASK = 0xff;
const BYTE_BITS = 8;
const WORD_WIDTH = 2;
const BIT_INDEX_MASK = 7;
const BIT_INDEX_SHIFT = 3;

const BLOCK_ROOM_COUNT = 0x140;
const OVERWORLD_AREA_COUNT = 0x80;

const FLAG_BUFFERS: readonly number[] = [1, 2, 9, 10, 11, 16, 17, 18, 21, 22, 25];

const STAGE_BUFFERS: readonly number[] = [0, 20];

const BED_STATE_BUFFER = 12;

const BIG_KEYS_OFFSET = 0x366;
const HELD_BOMB_CAPACITY = 10;
const MUSHROOM_IN_SLOT = 1;
const POWDER_IN_SLOT = 2;

const PENDANT_FIELD_BY_PALACE: Readonly<Record<number, string>> = { 4: 'pendant.courage', 6: 'pendant.power', 20: 'pendant.wisdom' };

const PALACE_STEP = 2;

const PART_PALACE: Readonly<Record<number, number>> = { 0: 2 };

const DUNGEON_PARTS = [['bigKey', 'big-key'], ['map', 'map'], ['compass', 'compass']] as const;

const CRYSTAL_FIELD_PREFIX = 'crystal.';

const AP_FIELD_PREFIX = 'hook.ap-';

const DUNGEON_LABEL_KEY: Record<DungeonPlanMode, string> = {
  complete: 'save-studio-dungeons:change.complete',
  reset: 'save-studio-dungeons:change.reset',
};

export {
  AP_FIELD_PREFIX, BED_STATE_BUFFER, BIG_KEYS_OFFSET, BIT_INDEX_MASK, BIT_INDEX_SHIFT, BLOCK_ROOM_COUNT, BYTE_BITS, BYTE_MASK,
  CRYSTAL_FIELD_PREFIX, DUNGEON_LABEL_KEY, DUNGEON_PARTS, FLAG_BUFFERS, HELD_BOMB_CAPACITY, MUSHROOM_IN_SLOT, OVERWORLD_AREA_COUNT,
  PALACE_STEP, PART_PALACE, PENDANT_FIELD_BY_PALACE, POWDER_IN_SLOT, STAGE_BUFFERS, WORD_WIDTH,
};
