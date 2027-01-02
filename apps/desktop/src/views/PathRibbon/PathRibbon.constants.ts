/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { PathStep } from '@app/stores/path-guide-store';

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
  'record-places:location-030.name',
] as const satisfies readonly MessageKey[];

const STEP_NAMES = {
  whirlpool: 'record-sprites:target-whirlpool.name',
  warp: 'hud:schema.map.sign.warp',
  hole: 'hud:schema.map.sign.hole',
  hookshot: 'record-items:item-011.name',
  mirror: 'record-items:item-027.name',
  'small-key': 'record-items:item-037.name',
  'big-key': 'record-items:item-051.name',
} as const satisfies Readonly<Record<PathStep, MessageKey>>;

export { LANDING_NAMES, LAYER_USER, STEP_NAMES };
