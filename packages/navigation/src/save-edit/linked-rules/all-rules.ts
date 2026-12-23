/* @layer bridge-wasm @kind constants */
import { agahnimRule } from './agahnim.rule';
import { dungeonPrizeRule } from './dungeon-prize.rule';
import { healthRule } from './health.rule';
import type { LinkedRule } from './linked-rule.type';
import { masterSwordRule } from './master-sword.rule';

/** The rules the studio adds to game-core's own two (abilities and bottles), which stay wired where they were. */
const ALL_RULES: readonly LinkedRule[] = [agahnimRule, masterSwordRule, dungeonPrizeRule, healthRule];

export { ALL_RULES };
