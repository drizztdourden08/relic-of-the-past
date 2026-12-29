/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { bigKeyNode } from '../derived-nodes/big-key-node';
import { compileRule } from '../rule-eval';
import type { Rule } from '../../world.type';

const hasBigKey = (item: ItemId): Rule => compileRule(bigKeyNode(item));

export { hasBigKey };
