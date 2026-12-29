/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../setting-pattern';
import { TELLER_PLACES } from './teller-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { TellerSetting } from './teller.type';

const tellerProblem = (setting: BlockSetting): Text | null => {
  const isEmpty = TELLER_PLACES
    .map(({ id }) => settingOfPlace(setting, id) as TellerSetting)
    .some(({ sells, pays, shows }) => sells.some((help) => help !== 'reading')
      && (pays.length === 0 || (pays.includes('item') && shows.length === 0)));
  return isEmpty ? msg('randomizer-world:block.tellers.problem.pay') : null;
};

export { tellerProblem };
