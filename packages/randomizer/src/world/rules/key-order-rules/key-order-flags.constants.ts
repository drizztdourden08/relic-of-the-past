/* @layer shared-game @kind constants */
import { compileRule } from '../rule-eval';
import { seedIs } from '../rule-node-build';
import { seedKey } from '../seeded-price';

const MAY_STAY_SHUT = compileRule(seedIs(seedKey.keyOrder('may-stay-shut'), true));

const BIG_DOORS_WAIT = compileRule(seedIs(seedKey.keyOrder('big-doors-wait'), true));

export { BIG_DOORS_WAIT, MAY_STAY_SHUT };
