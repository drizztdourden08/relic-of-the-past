/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { areTellersOriginal } from './are-tellers-original';
import { TELLER_COMMON, TELLER_FIELDS } from './teller-fields.constants';
import { TELLER_PLACES } from './teller-places.constants';
import { TELLER_PRESETS } from './teller-presets.constants';
import { tellerPreview } from './teller-preview';
import { tellerProblem } from './teller-problem';
import type { SettingBlock } from '../setting-pattern';
import type { TellerCommon, TellerFields } from './teller.type';

const TELLER_BLOCK: SettingBlock<TellerFields, TellerCommon> = {
  key: 'tellers',
  label: msg('randomizer-world:block.tellers'),
  help: msg('randomizer-world:block.tellers.help'),
  group: 'shops',
  places: TELLER_PLACES,
  fields: TELLER_FIELDS,
  common: TELLER_COMMON,
  commonIdle: areTellersOriginal,
  presets: TELLER_PRESETS,
  preview: tellerPreview,
  problem: tellerProblem,
};

export { TELLER_BLOCK };
