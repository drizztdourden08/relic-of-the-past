/* @layer shared-game @kind logic */
import { seedIs } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import type { RuleNode } from '../rule-node.type';

const landsInLight = (landing: number): RuleNode => seedIs(seedKey.flying(`light-${landing}`), true);

export { landsInLight };
