/* @layer shared-game @kind logic */
import { DUNGEON_DANGERS, PALACE_DANGERS } from '../tables/dungeon-dangers';
import { FLYING_RULES } from '../flying-rules';
import { PALACE_RULES } from '../tables/four-sword-palace';
import { trickRulesOf } from '../tables/tricks';
import { RULE_TABLES } from './register.constants';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const ruleTablesOf = ({ options }: World): readonly (readonly RuleEntry[])[] => [
  ...RULE_TABLES,
  ...(options.fourSwordPalace === true ? [PALACE_RULES] : []),
  ...(options.tricks === undefined ? [] : [trickRulesOf(options.tricks)]),
  ...(options.flying === undefined ? [] : [FLYING_RULES]),
  DUNGEON_DANGERS,
  ...(options.fourSwordPalace === true ? [PALACE_DANGERS] : []),
];

export { ruleTablesOf };
