/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { TRICK_LOGIC_GROUPS } from './trick-groups.constants';
import { tricksOfSetting } from './tricks-of-setting';
import type { BlockSetting } from '../setting-pattern';

const trickProblem = (setting: BlockSetting): Text | null => {
  const hasGroup = TRICK_LOGIC_GROUPS.some(({ id }) => setting.common[id] === true);
  return hasGroup && tricksOfSetting(setting).length === 0 ? msg('randomizer-world:block.tricks.problem.none') : null;
};

export { trickProblem };
