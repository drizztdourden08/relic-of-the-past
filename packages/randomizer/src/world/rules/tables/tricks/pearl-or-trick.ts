/* @layer shared-game @kind logic */
import { BOTTLE_ITEMS } from '../../../item-groups';
import { ITEM } from '../../../item-ids';
import { all, any, countGroup, has, option, region, seedIs } from '../../rule-node-build';
import { seedKey } from '../../seeded-price';
import type { RuleNode } from '../../rule-node.type';

const PEARLLESS_LINK: RuleNode = all(
  option('tricks.surf-state', true), region('region-034'), has(ITEM.magicMirror), has(ITEM.flippers),
  has(ITEM.bugCatchingNet), countGroup(BOTTLE_ITEMS, 1),
  seedIs(seedKey.bunny('can-die'), true), seedIs(seedKey.bunny('lands-by-bird'), false),
);

const pearlOrTrick = (node: RuleNode): RuleNode => {
  if (node.op === 'has' && node.item === ITEM.moonPearl) return any(node, PEARLLESS_LINK);
  if (node.op === 'all' || node.op === 'any') return { op: node.op, of: node.of.map(pearlOrTrick) };
  if (node.op === 'if') return { op: 'if', cond: node.cond, then: pearlOrTrick(node.then), else: pearlOrTrick(node.else) };
  return node;
};

export { pearlOrTrick };
