/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';

const LAYER_USER = 'paths';

const LANDING_NAMES = [
  'randomizer-world:block.flying.light.1', 'randomizer-world:block.flying.light.2',
  'randomizer-world:block.flying.light.3', 'randomizer-world:block.flying.light.4',
  'randomizer-world:block.flying.light.5', 'randomizer-world:block.flying.light.6',
  'randomizer-world:block.flying.light.7', 'randomizer-world:block.flying.light.8',
  'randomizer-world:block.flying.dark.1', 'randomizer-world:block.flying.dark.2',
  'randomizer-world:block.flying.dark.3', 'randomizer-world:block.flying.dark.4',
  'randomizer-world:block.flying.dark.5', 'randomizer-world:block.flying.dark.6',
  'randomizer-world:block.flying.dark.7', 'randomizer-world:block.flying.dark.8',
] as const satisfies readonly MessageKey[];

export { LANDING_NAMES, LAYER_USER };
