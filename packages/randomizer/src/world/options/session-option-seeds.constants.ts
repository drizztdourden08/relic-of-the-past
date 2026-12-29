/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { toggleSeed } from './toggle-seed';
import type { OptionSeed } from '../options.type';

const SESSION_OPTION_SEEDS: readonly OptionSeed[] = [
  toggleSeed({ key: 'death_link', displayName: msg('randomizer-world:option.death_link'), group: 'session' }, false),
];

export { SESSION_OPTION_SEEDS };
