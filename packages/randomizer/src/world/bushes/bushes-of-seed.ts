/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { BUSH_BLOCK } from './bush-block.constants';
import { DARK_WORLD, LIGHT_WORLD, SEED_SPAN } from './bush-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { BushRules, BushSetting, SeedBushes } from './bushes.type';

const rulesOf = ({ way, contents, enemies }: BushSetting): BushRules =>
  ({ way: way === 'moved' || way === 'custom' ? way : 'original', contents, enemies });

const bushesOfSeed = (seed: string, values: PartialOptionValues): SeedBushes | undefined => {
  const setting = settingOfValues(BUSH_BLOCK, values);
  const light = rulesOf(settingOfPlace(setting, LIGHT_WORLD));
  const dark = rulesOf(settingOfPlace(setting, DARK_WORLD));
  if (light.way === 'original' && dark.way === 'original') return undefined;
  return { seed: createRng(`${seed}:bushes`).int(SEED_SPAN), light, dark };
};

export { bushesOfSeed };
