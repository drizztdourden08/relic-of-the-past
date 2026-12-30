/* @layer shared-game @kind logic */
import { allOf } from '../../combinators';
import { byStrength, heartsForNode } from '../../fight-rules';
import { compileRule } from '../../rule-eval';
import type { Rule } from '../../../world.type';
import type { RuleNode } from '../../rule-node.type';

const fightRuleOf = (usual: Rule, tough: RuleNode = usual.node): Rule =>
  allOf(compileRule(heartsForNode('bosses')), byStrength('bosses', usual.node, tough));

export { fightRuleOf };
