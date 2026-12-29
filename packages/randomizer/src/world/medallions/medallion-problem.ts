/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../setting-pattern';
import { MEDALLION_PLACES } from './medallion-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { MedallionCommon, MedallionPlaceSetting } from './medallion-block.type';

const medallionProblem = (setting: BlockSetting): Text | null => {
  const drawn = MEDALLION_PLACES
    .map(({ id }) => settingOfPlace(setting, id) as MedallionPlaceSetting)
    .filter(({ way }) => way === 'by-seed');
  if (drawn.some((place) => place.drawn.length === 0)) return msg('randomizer-world:block.medallions.problem.none');
  const { same } = setting.common as { [K in keyof MedallionCommon]: unknown };
  const pool = new Set(drawn.flatMap((place) => place.drawn));
  return same === false && drawn.length > 1 && pool.size < 2 ? msg('randomizer-world:block.medallions.problem.same') : null;
};

export { medallionProblem };
