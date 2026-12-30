/* @layer shared-game @kind logic */
import { STORY_EVENT } from '../../events';
import { ITEM } from '../../item-ids';
import { compileRule } from '../rule-eval';
import { all, any, has } from '../rule-node-build';
import type { Rule } from '../../world.type';
import type { RuleNode } from '../rule-node.type';

const canCallTheBird = (...needs: readonly RuleNode[]): Rule =>
  compileRule(all(any(has(STORY_EVENT.weathervaneOpened), has(ITEM.activatedFlute)), ...needs));

export { canCallTheBird };
