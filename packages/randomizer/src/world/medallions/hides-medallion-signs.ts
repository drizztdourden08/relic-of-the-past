/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { MEDALLION_BLOCK } from './medallion-block.constants';
import type { PartialOptionValues } from '../options.type';

const hidesMedallionSigns = (values: PartialOptionValues): boolean =>
  settingOfValues(MEDALLION_BLOCK, values).common.sign === 'hidden';

export { hidesMedallionSigns };
