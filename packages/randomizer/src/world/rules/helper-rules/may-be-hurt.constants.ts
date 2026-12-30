/* @layer shared-game @kind constants */
import { compileRule } from '../rule-eval';
import { option } from '../rule-node-build';
import type { Rule } from '../../world.type';

const mayBeHurtInCaves: Rule = compileRule(option('oneHit.caves', false));

const mayBeHurtInDungeons: Rule = compileRule(option('oneHit.dungeons', false));

export { mayBeHurtInCaves, mayBeHurtInDungeons };
