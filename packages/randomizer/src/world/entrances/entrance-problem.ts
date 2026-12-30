/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { entranceGroupsOf } from './entrance-groups-of';
import type { BlockSetting } from '../setting-pattern';
import type { EntranceSetting } from './entrances.type';

const entranceProblem = ({ common }: BlockSetting): Text | null => {
  const setting = common as EntranceSetting;
  if (setting.dungeons === 'original' || entranceGroupsOf(setting).some((group) => group.length > 1)) return null;
  return msg('randomizer-world:block.entrances.problem.none');
};

export { entranceProblem };
