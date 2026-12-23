/* @layer renderer-hud @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { PauseLabelKey } from '@rotp/languages';
import type { PauseAbilityId } from '../../compounds/PauseAbilitiesPanel';
import type { BottlePhase, NameGrid } from './PauseMenuView.type';

const MENU_H = 224;

const BOTTLE_ITEM_SLOT = 15;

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

const HEADING_MESSAGES = {
  item: 'views-game-layer:pause.header.item',
  equipment: 'views-game-layer:pause.header.equipment',
  'dungeon-item': 'views-game-layer:pause.header.dungeonItem',
  crystals: 'views-game-layer:pause.header.crystals',
  pendants: 'views-game-layer:pause.header.pendants',
  do: 'views-game-layer:pause.header.do',
} as const satisfies Record<PauseLabelKey, MessageKey>;

const ABILITY_MESSAGES = {
  lift: 'views-game-layer:pause.ability.lift',
  read: 'views-game-layer:pause.ability.read',
  talk: 'views-game-layer:pause.ability.talk',
  pull: 'views-game-layer:pause.ability.pull',
  run: 'views-game-layer:pause.ability.run',
  swim: 'views-game-layer:pause.ability.swim',
} as const satisfies Record<PauseAbilityId, MessageKey>;

const NAME_PANEL_GRID: NameGrid = { maxCols: 8, maxLines: 2 };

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
  ABILITY_MESSAGES, ABILITY_SLOT_PREFIX, AMPERSAND_COLS, BOTTLE_ITEM_SLOT, BOTTLE_PHASE_CLASS, HEADING_MESSAGES,
  LABEL_SLOT_PREFIX, MENU_H, NAME_PANEL_GRID, PAUSE_NAMES_GROUP, SEPARATORS, SLOT_RECORD_IDS, SPECIAL_FOLDS,
};
