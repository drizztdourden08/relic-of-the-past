/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { GBA_BLOCK } from './gba-block.constants';
import { gbaSwitchesOn } from './gba-switches-on';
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
  const gba: SeedGba = {
    ...technique,
    ...(common.riddles ? { riddles: riddlesOfSeed(seed, common.riddle_items, technique.technique === 'riddles') } : {}),
    ...Object.fromEntries(gbaSwitchesOn(values).map((name) => [name, true])),
  };
  return Object.keys(gba).length === 0 ? undefined : gba;
};

export { gbaOfSeed };
