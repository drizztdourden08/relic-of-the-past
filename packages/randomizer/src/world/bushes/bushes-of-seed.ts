/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfPlace, settingOfValues } from '../setting-pattern';
import { BUSH_BLOCK } from './bush-block.constants';
import { DARK_WORLD, LIGHT_WORLD, SEED_SPAN } from './bush-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { BushRules, BushSetting, SeedBushes } from './bushes.type';

const rulesOf = (seed: string, { way, contents, ambush, enemies }: BushSetting): BushRules => ({
  way: way === 'moved' || way === 'custom' ? way : 'original',
  contents,
  ambush: way === 'custom' ? 0 : drawRange(createRng(seed), ambush),
  enemies,
});

const isOriginal = ({ way, ambush }: BushRules): boolean => way === 'original' && ambush === 0;

const bushesOfSeed = (seed: string, values: PartialOptionValues): SeedBushes | undefined => {
  const setting = settingOfValues(BUSH_BLOCK, values);
  const light = rulesOf(`${seed}:bushes:${LIGHT_WORLD}`, settingOfPlace(setting, LIGHT_WORLD));
  const dark = rulesOf(`${seed}:bushes:${DARK_WORLD}`, settingOfPlace(setting, DARK_WORLD));
  if (isOriginal(light) && isOriginal(dark)) return undefined;
  return { seed: createRng(`${seed}:bushes`).int(SEED_SPAN), light, dark };
};

export { bushesOfSeed };
