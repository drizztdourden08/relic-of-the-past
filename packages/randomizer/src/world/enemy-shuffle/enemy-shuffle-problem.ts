/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { areEnemiesOriginal } from './are-enemies-original';
import { ENEMY_KINDS } from './enemy-kinds.constants';
import type { BlockSetting } from '../setting-pattern';
import type { EnemyShuffleCommon, EnemyShuffleFields } from './enemy-shuffle.type';

const enemyShuffleProblem = (setting: BlockSetting): Text | null => {
  if (areEnemiesOriginal(setting)) return null;
  const { kinds, often } = (setting as BlockSetting<EnemyShuffleFields, EnemyShuffleCommon>).common;
  const canAppear = ENEMY_KINDS.some(({ id, group }) => kinds.includes(id) && (often[group] ?? 0) > 0);
  return canAppear ? null : msg('randomizer-world:block.enemies.problem.none');
};

export { enemyShuffleProblem };
