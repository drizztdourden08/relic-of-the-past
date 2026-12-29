/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { SettingRange } from '../setting-field.type';

const drawRange = (rng: Rng, [from, to]: SettingRange, step = 1): number =>
  from + step * rng.int(Math.floor((to - from) / step) + 1);

export { drawRange };
