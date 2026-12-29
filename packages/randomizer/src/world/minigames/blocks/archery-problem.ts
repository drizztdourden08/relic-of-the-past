/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { BlockSetting } from '../../setting-pattern';
import { archeryGoalOf } from '../archery/archery-goal-of';
import { MOST_GOALS } from '../minigame-games.constants';
import type { ArcherySetting } from './block-fields.type';
import { blockText } from './block-text';
import { priceProblem } from './price-problem';

const archeryProblem = (setting: BlockSetting): Text | null => {
  const { way, goals, shots } = setting.places['archery'] as ArcherySetting;
  if (way === 'original') return priceProblem(setting);
  if (goals.length > MOST_GOALS) return blockText('problem.goals');
  const needed = Math.max(0, ...goals.map(archeryGoalOf).map(({ hits, inARow }) => hits + inARow));
  return needed > shots ? blockText('problem.shots') : priceProblem(setting);
};

export { archeryProblem };
