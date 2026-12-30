/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { THIEF_BLOCK } from './thief-block.constants';
import type { PartialOptionValues } from '../options.type';
import type { SettingRange } from '../setting-pattern';
import type { SeedThieves } from './thieves.type';

const thievesOfSeed = (seed: string, values: PartialOptionValues): SeedThieves | undefined => {
  const { beatable, health, takes, rupees, bombs, arrows } = settingOfValues(THIEF_BLOCK, values).common;
  if (!beatable && !takes) return undefined;
  const drawn = (part: string, range: SettingRange): number => drawRange(createRng(`${seed}:thieves:${part}`), range);
  return {
    ...(beatable ? { health: drawn('health', health) } : {}),
    ...(takes ? { takes: { rupees: drawn('rupees', rupees), bombs: drawn('bombs', bombs), arrows: drawn('arrows', arrows) } } : {}),
  };
};

export { thievesOfSeed };
