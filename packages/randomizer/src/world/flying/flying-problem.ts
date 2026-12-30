/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_LEVEL } from './flying-places.constants';
import { reachesMire } from './reaches-mire';
import type { BlockSetting } from '../setting-pattern';
import type { FlyingSetting } from './flying.type';

const flyingProblem = ({ common }: BlockSetting): Text | null => {
  const { level, light, dark, been } = common as FlyingSetting;
  if (level === ORIGINAL_LEVEL) return null;
  if (dark.length === 0) return msg('randomizer-world:block.flying.problem');
  const placesOf = (ticked: readonly string[], onlyBeen: boolean): Parameters<typeof reachesMire>[0]['light'] =>
    ({ landings: ticked.map(Number), onlyBeen });
  return reachesMire({ light: placesOf(light, been === 'both'), dark: placesOf(dark, been !== 'any') })
    ? null : msg('randomizer-world:block.flying.problem.mire');
};

export { flyingProblem };
