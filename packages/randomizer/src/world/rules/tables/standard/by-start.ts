/* @layer shared-game @kind logic */
import { allOf, anyOf } from '../../combinators';
import { IS_OPEN, IS_STANDARD } from './by-start.constants';
import type { Rule } from '../../../world.type';

const byStart = (standard: Rule, open?: Rule): Rule =>
  anyOf(allOf(IS_STANDARD, standard), open === undefined ? IS_OPEN : allOf(IS_OPEN, open));

export { byStart };
