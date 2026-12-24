/* @layer renderer-components @kind constants */
import { ALL_SAVE_FIELDS } from '@rotp/game-core';
import type { SaveField } from '@rotp/game-core';

const WORLD_TAB_ID = 'world';
const WORLD_TAB_ORDER = 6;

const FOLLOWER_ID = 'world.follower';
const DARK_WORLD_ID = 'world.dark';
const START_POINT_ID = 'progress.start-point';
const MAP_ICONS_ID = 'progress.map-icons';
const SAVES_AND_DEATHS_ID = 'counter.saves-and-deaths';
const FINAL_DEATHS_ID = 'counter.final-deaths';

const WORLD_FIELD_IDS: ReadonlySet<string> = new Set([
  FOLLOWER_ID, DARK_WORLD_ID, START_POINT_ID, MAP_ICONS_ID, SAVES_AND_DEATHS_ID, FINAL_DEATHS_ID,
]);

const DEATHS_ID_PATTERN = /^dungeon\.\d+\.deaths$/;
const DEATH_FIELDS: readonly SaveField[] = ALL_SAVE_FIELDS.filter(({ id }) => DEATHS_ID_PATTERN.test(id));

const LEDGER_PREFIX = 'hook.event-ledger.';

const BYTE_BITS = 8;
const WORD_MAX = 0xffff;

const NOT_FINISHED = 0xffff;

export {
  BYTE_BITS, DARK_WORLD_ID, DEATHS_ID_PATTERN, DEATH_FIELDS, FINAL_DEATHS_ID, FOLLOWER_ID, LEDGER_PREFIX, MAP_ICONS_ID,
  NOT_FINISHED, SAVES_AND_DEATHS_ID, START_POINT_ID, WORLD_FIELD_IDS, WORLD_TAB_ID, WORLD_TAB_ORDER, WORD_MAX,
};
