/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';
import type { DungeonItemFamily } from './dungeon-item.type';

const DUNGEON_ITEM_CHOICES: readonly SettingChoice[] = [
  { value: 'map', label: msg('randomizer-world:block.dungeon-item.map') },
  { value: 'compass', label: msg('randomizer-world:block.dungeon-item.compass') },
  { value: 'small-key', label: msg('randomizer-world:block.dungeon-item.small-key') },
  { value: 'big-key', label: msg('randomizer-world:block.dungeon-item.big-key') },
];

const FAMILY_BY_CHOICE: Readonly<Partial<Record<string, DungeonItemFamily>>> = {
  'map': 'map', 'compass': 'compass', 'small-key': 'smallKey', 'big-key': 'bigKey',
};

export { DUNGEON_ITEM_CHOICES, FAMILY_BY_CHOICE };
