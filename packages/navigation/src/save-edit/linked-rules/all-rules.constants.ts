/* @layer bridge-wasm @kind constants */
import { agahnimRule } from './agahnim-rule';
import { capacityRule } from './capacity-rule';
import { dungeonPrizeRule } from './dungeon-prize-rule';
import { followerRule } from './follower-rule';
import { healthRule } from './health-rule';
import { introRule } from './intro-rule';
import type { LinkedRule } from './linked-rule.type';
import { loadFaultRule } from './load-fault-rule';
import { masterSwordRule } from './master-sword-rule';
import { oldManRule } from './old-man-rule';

const ALL_RULES: readonly LinkedRule[] = [
  loadFaultRule, agahnimRule, masterSwordRule, dungeonPrizeRule, healthRule, capacityRule, followerRule, oldManRule, introRule,
];

export { ALL_RULES };
