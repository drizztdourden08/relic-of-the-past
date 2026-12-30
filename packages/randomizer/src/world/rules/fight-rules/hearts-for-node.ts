/* @layer shared-game @kind logic */
import { STARTING_HEARTS } from '../../difficulty/difficulty';
import { TRUE, helper, seedIs, seedRef, when } from '../rule-node-build';
import { fightKey } from './fight-keys';
import type { RuleNode } from '../rule-node.type';
import type { HeartPlace } from './fight-rules.type';

const heartsForNode = (place: HeartPlace): RuleNode => {
  const asked = fightKey.hearts(place);
  return when(seedIs(asked, STARTING_HEARTS), TRUE, helper('hasHearts', seedRef(asked)));
};

export { heartsForNode };
