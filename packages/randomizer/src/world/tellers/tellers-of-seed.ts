/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { offersOfTeller } from './offers-of-teller';
import { TELLER_BLOCK } from './teller-block.constants';
import { MAJOR_ITEMS } from './teller-choices.constants';
import { TELLER_AREA, TELLER_PLACES } from './teller-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { SeedTellers, Teller, TellerChoice, TellerSetting } from './teller.type';

const isChoice = (value: string): value is TellerChoice => value === 'next' || value === 'nearest' || value === 'by-seed';

const isOriginal = ({ sells }: TellerSetting): boolean => sells.every((help) => help === 'reading');

const tellersOfSeed = (seed: string, values: PartialOptionValues): SeedTellers | undefined => {
  const setting = settingOfValues(TELLER_BLOCK, values);
  const tellers = TELLER_PLACES.flatMap(({ id }): Teller[] => {
    const [place, area] = [settingOfPlace(setting, id), TELLER_AREA[id]];
    if (area === undefined || isOriginal(place)) return [];
    return [{ id, area, offers: offersOfTeller(createRng(`${seed}:teller:${id}`), place), heals: place.heals }];
  });
  if (tellers.length === 0) return undefined;
  const { choice, tells, major, majorItems, stays } = setting.common;
  return {
    tellers,
    choice: isChoice(choice) ? choice : 'next',
    tellsMinor: tells === 'any',
    ...(major === 'custom' ? { majorItems: majorItems.flatMap((item) => MAJOR_ITEMS[item] ?? []) } : {}),
    stays: stays === 'minutes' ? 'minutes' : 'taken',
  };
};

export { tellersOfSeed };
