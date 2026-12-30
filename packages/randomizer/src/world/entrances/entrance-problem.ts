/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { caveGroupsOf } from './cave-groups-of';
import { dungeonGroupsOf } from './dungeon-groups-of';
import { passageGroupsOf } from './passage-groups-of';
import { shopGroupsOf } from './shop-groups-of';
import type { BlockSetting } from '../setting-pattern';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const isStuck = (groups: EntranceGroups): boolean => groups.length > 0 && groups.every((group) => group.length < 2);

const entranceProblem = ({ common }: BlockSetting): Text | null => {
  const setting = common as EntranceSetting;
  if (![dungeonGroupsOf(setting), caveGroupsOf(setting), shopGroupsOf(setting), passageGroupsOf(setting)].some(isStuck)) return null;
  return msg('randomizer-world:block.entrances.problem.none');
};

export { entranceProblem };
