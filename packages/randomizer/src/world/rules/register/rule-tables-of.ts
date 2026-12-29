/* @layer shared-game @kind logic */
import { FLYING_RULES } from '../flying-rules';
import { PALACE_RULES } from '../tables/four-sword-palace';
import { RULE_TABLES } from './register.constants';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const ruleTablesOf = ({ options: { fourSwordPalace, flying } }: World): readonly (readonly RuleEntry[])[] => [
  ...RULE_TABLES,
  ...(fourSwordPalace === true ? [PALACE_RULES] : []),
  ...(flying === undefined ? [] : [FLYING_RULES]),
];

export { ruleTablesOf };
