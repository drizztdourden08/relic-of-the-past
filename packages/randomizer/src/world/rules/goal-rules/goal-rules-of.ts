/* @layer shared-game @kind logic */
import { GOAL_REACHED, PRIZE_BOSSES } from '../../goal/goal-events.constants';
import { canCollect } from '../combinators';
import { compileRule } from '../rule-eval';
import { goalNode } from './goal-node';
import type { World } from '../../world.type';
import type { RuleEntry } from '../rule-entry.type';

const goalRulesOf = ({ options }: World): readonly RuleEntry[] => (options.goal === undefined ? [] : [
  ...PRIZE_BOSSES.map(({ event, prize }): RuleEntry => ({ kind: 'event', target: event, mode: 'set', rule: canCollect(prize) })),
  { kind: 'event', target: GOAL_REACHED, mode: 'set', rule: compileRule(goalNode()) },
]);

export { goalRulesOf };
