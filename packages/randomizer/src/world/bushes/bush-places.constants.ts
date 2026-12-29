/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingPlace } from '../setting-pattern';

const LIGHT_WORLD = 'light-world';

const DARK_WORLD = 'dark-world';

const BUSH_PLACES: readonly SettingPlace[] = [
  { id: LIGHT_WORLD, label: msg('randomizer-world:block.bushes.light-world') },
  { id: DARK_WORLD, label: msg('randomizer-world:block.bushes.dark-world') },
];

const SEED_SPAN = 0x7fffffff;

export { BUSH_PLACES, DARK_WORLD, LIGHT_WORLD, SEED_SPAN };
