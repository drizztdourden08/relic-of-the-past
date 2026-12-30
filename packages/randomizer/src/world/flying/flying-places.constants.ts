/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { SettingChoice } from '../setting-pattern';

const LANDINGS = ['1', '2', '3', '4', '5', '6', '7', '8'] as const;

const LIGHT_LANDINGS: readonly SettingChoice[] =
  LANDINGS.map((value) => ({ value, label: msg(`randomizer-world:block.flying.light.${value}`) }));

const DARK_LANDINGS: readonly SettingChoice[] =
  LANDINGS.map((value) => ({ value, label: msg(`randomizer-world:block.flying.dark.${value}`) }));

const ORIGINAL_LEVEL = 'original';

const BOTH_LEVEL = 'both';

const MIRE_LANDING = 6;

const MOUNTAIN_LANDING = 1;

export { BOTH_LEVEL, DARK_LANDINGS, LANDINGS, LIGHT_LANDINGS, MIRE_LANDING, MOUNTAIN_LANDING, ORIGINAL_LEVEL };
