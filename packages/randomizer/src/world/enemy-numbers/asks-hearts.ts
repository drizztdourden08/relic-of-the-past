/* @layer shared-game @kind logic */
import { STARTING_HEARTS } from '../difficulty/difficulty';
import type { EnemyNumbers } from './enemy-numbers.type';

const asksHearts = (numbers: EnemyNumbers | undefined): boolean =>
  numbers !== undefined && Object.values(numbers.hearts).some((hearts) => hearts > STARTING_HEARTS);

export { asksHearts };
