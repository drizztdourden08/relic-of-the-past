/* @layer shared-game @kind logic */
import { DUNGEON_DANGERS, PALACE_DANGERS } from '../tables/dungeon-dangers';
import { FLYING_RULES } from '../flying-rules';
import { KEY_ORDER_RULES } from '../key-order-rules';
import { PALACE_RULES } from '../tables/four-sword-palace';
import { goalRulesOf } from '../goal-rules';
import { gateEventRulesOf } from '../story-gate-rules';
import { trickRulesOf } from '../tables/tricks';
import { mazeRulesOf } from '../maze-rules';
import { weathervaneRulesOf } from '../weathervane-rules';
import { RULE_TABLES } from './register.constants';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const ruleTablesOf = (world: World): readonly (readonly RuleEntry[])[] => [
  ...RULE_TABLES,
  KEY_ORDER_RULES,
  weathervaneRulesOf(world),
  ...(world.options.fourSwordPalace === true ? [PALACE_RULES] : []),
  ...(world.options.tricks === undefined ? [] : [trickRulesOf(world.options.tricks)]),
  mazeRulesOf(world),
  ...(world.options.flying === undefined ? [] : [FLYING_RULES]),
  DUNGEON_DANGERS,
  goalRulesOf(world),
  gateEventRulesOf(world),
  ...(world.options.fourSwordPalace === true ? [PALACE_DANGERS] : []),
];

export { ruleTablesOf };
