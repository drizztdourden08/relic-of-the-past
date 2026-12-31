/* @layer shared-game @kind logic */
import { fourSwordPalaceOf } from '../four-sword-palace';
import { GBA_KEY } from './gba-keys.constants';
import { GBA_SWITCHES } from './gba.constants';
import { isGbaBuilt } from './is-gba-built';
import type { PartialOptionValues } from '../options.type';
import type { SeedGba } from './gba.type';

const gbaSwitchesOn = (values: PartialOptionValues): readonly (keyof SeedGba)[] => GBA_SWITCHES
  .filter(([key, , entry]) => values[`${GBA_KEY}_${key}`] === true && isGbaBuilt(entry))
  .filter(([key]) => key !== 'palace_heroes' || fourSwordPalaceOf(values))
  .map(([, name]) => name);

export { gbaSwitchesOn };
