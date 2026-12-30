/* @layer shared-game @kind logic */
import { compileRule } from '../rule-eval';
import { seedIs, when } from '../rule-node-build';
import { fightKey } from './fight-keys';
import type { Rule } from '../../world.type';
import type { RuleNode } from '../rule-node.type';
import type { FightSide } from './fight-rules.type';

const byStrength = (side: FightSide, usual: RuleNode, tough: RuleNode): Rule =>
  compileRule(when(seedIs(fightKey.isTough(side), true), tough, usual));

export { byStrength };
