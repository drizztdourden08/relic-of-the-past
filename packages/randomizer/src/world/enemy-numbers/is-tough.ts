/* @layer shared-game @kind logic */
import { ORIGINAL_PERCENT } from './enemy-groups.constants';
import type { EnemyNumbers } from './enemy-numbers.type';

const isTough = (numbers: EnemyNumbers | undefined): boolean =>
  numbers !== undefined && Math.max(numbers.health.small, numbers.health.soldiers) > ORIGINAL_PERCENT;

export { isTough };
