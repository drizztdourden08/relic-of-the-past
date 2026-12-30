/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { WAY } from '../setting-blocks/setting-words.constants';
import type { SettingChoice } from '../setting-pattern';

const SCOPE_WAYS: readonly SettingChoice[] = [
  { value: 'all', label: msg('randomizer-world:block.scope.way.all') },
  WAY.bySeed,
  { value: 'chosen', label: msg('randomizer-world:block.scope.way.chosen') },
  WAY.original,
];

export { SCOPE_WAYS };
