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
  { id: 'minigames', label: msg('randomizer-rotp:group.minigames') },
  { id: 'tricks', label: msg('randomizer-rotp:group.tricks') },
  { id: 'enemies', label: msg('randomizer-rotp:group.enemies') },
  { id: 'session', label: msg('randomizer-rotp:group.session') },
  { id: 'other', label: msg('randomizer-rotp:group.other') },
];

export { OPTION_GROUPS };
