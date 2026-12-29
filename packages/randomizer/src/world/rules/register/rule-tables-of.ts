/* @layer shared-game @kind logic */
import { PALACE_DANGERS } from '../tables/dungeon-dangers';
import { PALACE_RULES } from '../tables/four-sword-palace';
import { RULE_TABLES } from './register.constants';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const ruleTablesOf = (world: World): readonly (readonly RuleEntry[])[] =>
  (world.options.fourSwordPalace === true ? [...RULE_TABLES, PALACE_RULES, PALACE_DANGERS] : RULE_TABLES);

export { ruleTablesOf };
