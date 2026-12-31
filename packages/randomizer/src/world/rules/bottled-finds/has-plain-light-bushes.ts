/* @layer shared-game @kind logic */
import type { World } from '../../world.type';

const hasPlainLightBushes = ({ options }: World): boolean =>
  options.bushes === undefined || (options.bushes.light.way === 'original' && options.bushes.light.ambush === 0);

export { hasPlainLightBushes };
