/* @layer shared-game @kind logic */
import { fourSwordPalaceOf } from '../four-sword-palace';
import { settingOfValues } from '../setting-pattern';
import { GBA_BLOCK } from './gba-block.constants';
import { GBA_SWITCHES } from './gba.constants';
import { isGbaTechnique } from './is-gba-technique';
import { riddlesOfSeed } from './riddles-of-seed';
import type { PartialOptionValues } from '../options.type';
import type { GbaCommon, SeedGba } from './gba.type';
import type { ValuesOfFields } from '../setting-pattern';

const techniqueOf = ({ technique, riddles }: ValuesOfFields<GbaCommon>): Pick<SeedGba, 'technique'> =>
  (!isGbaTechnique(technique) || (technique === 'riddles' && !riddles) ? {} : { technique });

const gbaOfSeed = (seed: string, values: PartialOptionValues): SeedGba | undefined => {
  const { common } = settingOfValues(GBA_BLOCK, values);
  const technique = techniqueOf(common);
  const hasPalace = fourSwordPalaceOf(values);
  const switches = GBA_SWITCHES.filter(([key]) => common[key] && (key !== 'palace_heroes' || hasPalace)).map(([, name]) => [name, true] as const);
  const gba: SeedGba = {
    ...technique,
    ...(common.riddles ? { riddles: riddlesOfSeed(seed, common.riddle_items, technique.technique === 'riddles') } : {}),
    ...Object.fromEntries(switches),
  };
  return Object.keys(gba).length === 0 ? undefined : gba;
};

export { gbaOfSeed };
