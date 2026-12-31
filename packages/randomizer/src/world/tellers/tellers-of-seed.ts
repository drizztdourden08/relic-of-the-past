/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { blockedContentsOfValues } from '../potion-price';
import { blockedCurrenciesOfValues } from '../shops/shop-price-currency-rule';
import { settingOfPlace, settingOfValues } from '../setting-pattern';
import { offersOfTeller } from './offers-of-teller';
import { sellsOnlyReadings } from './sells-only-readings';
import { TELLER_BLOCK } from './teller-block.constants';
import { MAJOR_ITEMS } from './teller-choices.constants';
import { TELLER_AREA, TELLER_PLACES } from './teller-places.constants';
import type { PartialOptionValues } from '../options.type';
import type { SeedTellers, Teller, TellerChoice } from './teller.type';

const isChoice = (value: string): value is TellerChoice => value === 'next' || value === 'nearest' || value === 'by-seed';

const tellersOfSeed = (seed: string, values: PartialOptionValues): SeedTellers | undefined => {
  const setting = settingOfValues(TELLER_BLOCK, values);
  const refused = { pays: new Set(blockedCurrenciesOfValues(values)), bottles: new Set(blockedContentsOfValues(values)) };
  const tellers = TELLER_PLACES.flatMap(({ id }): Teller[] => {
    const [place, area] = [settingOfPlace(setting, id), TELLER_AREA[id]];
    if (area === undefined || sellsOnlyReadings(place)) return [];
    return [{ id, area, offers: offersOfTeller(createRng(`${seed}:teller:${id}`), place, refused), heals: place.heals }];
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
