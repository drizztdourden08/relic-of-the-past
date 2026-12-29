/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { smallKeysNode } from '../derived-nodes/small-keys-node';
import { compileRule } from '../rule-eval';
import type { Rule } from '../../world.type';

const hasKeys = (item: ItemId, count = 1): Rule => compileRule(smallKeysNode(item, count));

export { hasKeys };
