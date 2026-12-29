/* @layer shared-game @kind constants */
import { compileRule } from '../../rule-eval';
import { option } from '../../rule-node-build';
import type { Rule } from '../../../world.type';

const IS_OPEN: Rule = compileRule(option('start.open', true));

const IS_STANDARD: Rule = compileRule(option('start.open', false));

export { IS_OPEN, IS_STANDARD };
