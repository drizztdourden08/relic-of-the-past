/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { OptionGroup } from '../options.type';

const OPTION_GROUPS: readonly OptionGroup[] = [
  { id: 'scope', label: msg('randomizer-rotp:group.scope') },
  { id: 'world', label: msg('randomizer-rotp:group.world') },
  { id: 'goal', label: msg('randomizer-rotp:group.goal') },
  { id: 'dungeon-items', label: msg('randomizer-rotp:group.dungeonItems') },
  { id: 'items', label: msg('randomizer-rotp:group.items') },
  { id: 'shops', label: msg('randomizer-rotp:group.shops') },
  { id: 'enemies', label: msg('randomizer-rotp:group.enemies') },
  { id: 'timers', label: msg('randomizer-rotp:group.timers') },
  { id: 'session', label: msg('randomizer-rotp:group.session') },
  { id: 'other', label: msg('randomizer-rotp:group.other') },
];

const MEDALLION_OPTION_KEYS: readonly string[] = ['misery_mire_medallion', 'turtle_rock_medallion'];

export { MEDALLION_OPTION_KEYS, OPTION_GROUPS };
