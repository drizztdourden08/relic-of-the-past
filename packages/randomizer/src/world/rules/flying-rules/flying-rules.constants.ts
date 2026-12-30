/* @layer shared-game @kind constants */
import { LANDINGS, OUTDOOR_REGIONS, flyingExit } from '../../flying';
import { ITEM } from '../../item-ids';
import { compileRule } from '../rule-eval';
import { any, has, seedIs } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import { canCallTheBird } from './can-call-the-bird';
import type { RuleEntry } from '../rule-entry.type';

const HAS_PEARL = has(ITEM.moonPearl);

const FLYING_RULES: readonly RuleEntry[] = [
  {
    kind: 'exit', target: flyingExit.cross, mode: 'set',
    rule: canCallTheBird(seedIs(seedKey.flying('crosses'), true), any(seedIs(seedKey.flying('needs-pearl'), false), HAS_PEARL)),
  },
  ...OUTDOOR_REGIONS.map((region): RuleEntry => ({
    kind: 'exit', target: flyingExit.call(region), mode: 'set',
    rule: canCallTheBird(seedIs(seedKey.flying('comes'), true), any(seedIs(seedKey.flying('rabbit-calls'), true), HAS_PEARL)),
  })),
  ...LANDINGS.map((landing): RuleEntry => ({
    kind: 'exit', target: flyingExit.land(Number(landing)), mode: 'set', rule: compileRule(seedIs(seedKey.flying(`dark-${landing}`), true)),
  })),
];

export { FLYING_RULES };
