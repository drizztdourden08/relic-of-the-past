/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { POT_BLOCK } from './pot-block.constants';
import { POT_PLACES, SEED_SPAN } from './pot-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { PotRules, PotSetting, SeedPots } from './pots.type';

const rulesOf = ({ way, contents, keys, switches }: PotSetting): PotRules | null => {
  if (way !== 'moved' && way !== 'custom') return null;
  return { way, contents, moves: [...(keys ? ['key'] as const : []), ...(switches ? ['switch'] as const : [])] };
};

const potsOfSeed = (seed: string, values: PartialOptionValues): SeedPots | undefined => {
  const setting = settingOfValues(POT_BLOCK, values);
  const places = POT_PLACES.flatMap(({ id }) => {
    const rules = rulesOf(settingOfPlace(setting, id));
    return rules === null ? [] : [[id, rules] as const];
  });
  if (places.length === 0) return undefined;
  return { seed: createRng(`${seed}:pots`).int(SEED_SPAN), places: Object.fromEntries(places) };
};

export { potsOfSeed };
