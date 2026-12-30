/* @layer shared-game @kind logic */
import { ITEM } from '../../../item-ids';
import { any } from '../../rule-node-build';
import { PEARLLESS_LINK } from './pearl-or-trick.constants';
import type { RuleNode } from '../../rule-node.type';

const pearlOrTrick = (node: RuleNode): RuleNode => {
  if (node.op === 'has' && node.item === ITEM.moonPearl) return any(node, PEARLLESS_LINK);
  if (node.op === 'all' || node.op === 'any') return { op: node.op, of: node.of.map(pearlOrTrick) };
  if (node.op === 'if') return { op: 'if', cond: node.cond, then: pearlOrTrick(node.then), else: pearlOrTrick(node.else) };
  return node;
};

export { pearlOrTrick };
