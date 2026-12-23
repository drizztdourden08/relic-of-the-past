/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const ITEMS_SCALE = 2;

/** The one grid cell that holds a count: a click never steps it and its list keeps the count. */
const BOMBS_SLOT = 3;

const BYTE_MAX = 0xff;

const NONE_KEY: MessageKey = 'views-cheats:tier.none';

const BOTTLE_TITLE_KEY: MessageKey = 'views-cheats:bottle.slotTitle';

const GRID_SLOT_COUNT = 20;

const BOTTLE_FIELD_IDS: readonly string[] = ['item.bottle.1', 'item.bottle.2', 'item.bottle.3', 'item.bottle.4'];

const BOTTLE_INDEX_ID = 'item.bottle-index';

const BOMBS_ID = 'item.bombs';

const ARROWS_ID = 'counter.arrows';

const RUPEES_ID = 'counter.rupees';

const RUPEES_SHOWN_ID = 'counter.rupees-shown';

const HEALTH_ID = 'counter.health';

const HEALTH_CAPACITY_ID = 'counter.health-capacity';

const MAGIC_ID = 'counter.magic';

const MAGIC_USE_ID = 'counter.magic-use';

const HEART_PIECES_ID = 'counter.heart-pieces';

const BOMB_UPGRADES_ID = 'counter.bomb-upgrades';

const ARROW_UPGRADES_ID = 'counter.arrow-upgrades';

const ABILITY_FLAGS_ID = 'ability.lift';

const PENDANT_ID = 'pendant.courage';

const CRYSTAL_ID = 'crystal.1';

/** The counters this tab edits; the tab owns their warnings. */
const TAB_COUNTER_IDS: ReadonlySet<string> = new Set([
  RUPEES_ID, RUPEES_SHOWN_ID, HEALTH_ID, HEALTH_CAPACITY_ID, MAGIC_ID, MAGIC_USE_ID, HEART_PIECES_ID, ARROWS_ID,
]);

const TAB_GROUPS: ReadonlySet<string> = new Set(['inventory', 'equipment']);

const TAB_FLAG_PREFIXES: readonly string[] = ['pendant.', 'crystal.'];

/** What the game lets Link carry at each upgrade level, 0 to 7, in a file with the vanilla ladders. */
const BOMB_CAPACITY: readonly number[] = [10, 15, 20, 25, 30, 35, 40, 50];

const ARROW_CAPACITY: readonly number[] = [30, 35, 40, 45, 50, 55, 60, 70];

/** The wallet every file accepts; a larger one needs the larger wallet feature. */
const SAFE_RUPEES = 999;

const FULL_MAGIC = 0x80;

/** One heart is eight units of health; the game counts in halves. */
const HEART_UNITS = 8;

const HALF_HEART = 0.5;

const HEART_PIECES_PER_HEART = 4;

const EMPTY_BOTTLE = 2;

/** A sword byte of 0xff means the sword is with the smiths; Fill everything stops below it. */
const SPECIAL_VALUE = 0xff;

const FILL_KEY: MessageKey = 'save-studio-items:change.fill';

const CLEAR_KEY: MessageKey = 'save-studio-items:change.clear';

const MAX_KEY: MessageKey = 'save-studio-items:change.max';

export {
  ABILITY_FLAGS_ID, ARROWS_ID, ARROW_CAPACITY, ARROW_UPGRADES_ID, BOMBS_ID, BOMBS_SLOT, BOMB_CAPACITY, BOMB_UPGRADES_ID, BOTTLE_FIELD_IDS,
  BOTTLE_INDEX_ID, BOTTLE_TITLE_KEY, BYTE_MAX, CLEAR_KEY, CRYSTAL_ID, EMPTY_BOTTLE, FILL_KEY, FULL_MAGIC, GRID_SLOT_COUNT, HALF_HEART, HEALTH_CAPACITY_ID, HEALTH_ID,
  HEART_PIECES_ID, HEART_PIECES_PER_HEART, HEART_UNITS, ITEMS_SCALE, MAGIC_ID, MAGIC_USE_ID, MAX_KEY, NONE_KEY, PENDANT_ID, RUPEES_ID,
  RUPEES_SHOWN_ID, SAFE_RUPEES, SPECIAL_VALUE, TAB_COUNTER_IDS, TAB_FLAG_PREFIXES, TAB_GROUPS,
};
