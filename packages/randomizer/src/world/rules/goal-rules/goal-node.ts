/* @layer shared-game @kind logic */
import { SAGE_REGION } from '../../goal/goal-events.constants';
import { FALSE, TRUE, all, any, region, seedIs, when } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import { CONDITION_NODES } from './goal-node.constants';
import { GOAL_SUBSETS } from './goal-subsets.constants';
import type { RuleNode } from '../rule-node.type';

const goalNode = (): RuleNode => all(
  any(...GOAL_SUBSETS.map((subset) => when(
    seedIs(seedKey.goalWins(subset), true), all(...subset.map((condition) => CONDITION_NODES[condition]())), FALSE,
  ))),
  when(seedIs(seedKey.goalAtSage, true), region(SAGE_REGION), TRUE),
);

export { goalNode };
