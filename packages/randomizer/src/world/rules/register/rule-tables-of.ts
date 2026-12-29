/* @layer shared-game @kind logic */
import { PALACE_RULES } from '../tables/four-sword-palace';
import { goalRulesOf } from '../goal-rules';
import { RULE_TABLES } from './register.constants';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const ruleTablesOf = (world: World): readonly (readonly RuleEntry[])[] =>
  [...RULE_TABLES, ...(world.options.fourSwordPalace === true ? [PALACE_RULES] : []), goalRulesOf(world)];

export { ruleTablesOf };
