/* @layer renderer-hud @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { BottlePhase, NameGrid } from './PauseMenuView.type';

const MENU_H = 224;

const BOTTLE_ITEM_SLOT = 15;

const FLUTE_ITEM = 13;
const SHOVEL_ITEM = 16;
const FLUTE_SLOT = 12;
const SHOVEL_VALUE = 1;
const FLUTE_VALUE = 2;
const FIRST_BOTTLE_ITEM = 21;
const BOTTLE_COUNT = 4;

const APART_ORDER: readonly number[] = [
  1, 2, 3, 4, 5, 21, 6, 7, 8, 9, 10, 22, 11, 12, 13, 14, 15, 23, 16, 17, 18, 19, 20, 24,
];

const BOTTLE_PHASE_CLASS: Record<BottlePhase, string> = {
  hidden: '',
  visible: '',
  expanding: ' pause-menu__bottle--expanding',
  collapsing: ' pause-menu__bottle--collapsing',
};

const SLOT_RECORD_IDS = [
  'item-012', 'item-013', 'item-011', 'item-041', 'item-042',
  'item-008', 'item-009', 'item-016', 'item-017', 'item-018',
  'item-019', 'item-010', 'item-020', 'item-034', 'item-030',
  'item-023', 'item-022', 'item-025', 'item-026', 'item-027',
];

const AMPERSAND_COLS = 2;

const PAUSE_NAMES_GROUP = 'pause-names';
const ABILITY_SLOT_PREFIX = 'ability-';
const LABEL_SLOT_PREFIX = 'label-';

const NAME_PANEL_GRID: NameGrid = { maxCols: 8, maxLines: 2 };

const ENGLISH = 'en';
const TIER_NAME_RECORDS: Readonly<Record<string, string>> = { 'item-012-2': 'item-060' };
const TRAILING_NOTE = /\s*[(\uff08][^)\uff09]*[)\uff09]\s*$/;

const TOOL_NAME_MESSAGES: Readonly<Record<string, MessageKey>> = {
  'item-013-1': 'game-labels:inv.name.boomerang',
};

const PLAIN_BOTTLE = 2;
const PLAIN_BOTTLE_RECORD = 'item-023';
const BOTTLE_MESSAGES: Readonly<Record<number, MessageKey>> = {
  3: 'views-cheats:bottle.contents.red-potion',
  4: 'views-cheats:bottle.contents.green-potion',
  5: 'views-cheats:bottle.contents.blue-potion',
  6: 'views-cheats:bottle.contents.fairy',
  7: 'views-cheats:bottle.contents.bee',
  8: 'views-cheats:bottle.contents.good-bee',
};

// eslint-disable-next-line local/no-em-dash
const SEPARATORS = new Set(['-', '‐', '‑', '‒', '–', '—', '_', '/', '\\', '·']);

const SPECIAL_FOLDS: Record<string, string> = {
  'Æ': 'AE', 'æ': 'AE', 'Œ': 'OE', 'œ': 'OE',
  'Ø': 'O', 'ø': 'O', 'Đ': 'D', 'đ': 'D',
  'Ð': 'D', 'ð': 'D', 'Þ': 'TH', 'þ': 'TH',
  'Ł': 'L', 'ł': 'L', 'Ŋ': 'N', 'ŋ': 'N',
  'ı': 'I', 'İ': 'I', 'Ħ': 'H', 'ħ': 'H',
};

export {
  ABILITY_SLOT_PREFIX, AMPERSAND_COLS, APART_ORDER, BOTTLE_COUNT, BOTTLE_ITEM_SLOT, BOTTLE_MESSAGES, BOTTLE_PHASE_CLASS, ENGLISH,
  FIRST_BOTTLE_ITEM, FLUTE_ITEM, FLUTE_SLOT, FLUTE_VALUE,
  LABEL_SLOT_PREFIX, MENU_H, NAME_PANEL_GRID, PAUSE_NAMES_GROUP, PLAIN_BOTTLE, PLAIN_BOTTLE_RECORD,
  SEPARATORS, SHOVEL_ITEM, SHOVEL_VALUE, SLOT_RECORD_IDS, SPECIAL_FOLDS, TIER_NAME_RECORDS, TOOL_NAME_MESSAGES, TRAILING_NOTE,
};
