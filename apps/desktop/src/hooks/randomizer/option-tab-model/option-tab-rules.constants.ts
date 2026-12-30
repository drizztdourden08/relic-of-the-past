/* @layer renderer-hooks @kind constants */
import { familyOfOptionKey } from '@rotp/randomizer';
import type { OptionDef } from '@rotp/randomizer';
import { CAPACITY_BLOCK_KEYS, POND_KEYS } from './option-tab-keys.constants';
import type { OptionTabId, OptionTabRule } from './option-tab-model.type';

const OPTION_TAB_RULES: readonly OptionTabRule[] = [
  { tab: 'capacity', matches: (option) => familyOfOptionKey(option.key) !== undefined || CAPACITY_BLOCK_KEYS.has(option.key) },
  { tab: 'pond', matches: (option) => POND_KEYS.has(option.key) },
];

const GROUP_TAB: Readonly<Partial<Record<OptionDef['group'], OptionTabId>>> = {
  'dungeon-items': 'dungeon',
  goal: 'goal',
  items: 'items',
  shops: 'shops',
  enemies: 'enemies',
  minigames: 'minigames',
  tricks: 'tricks',
};

export { GROUP_TAB, OPTION_TAB_RULES };
