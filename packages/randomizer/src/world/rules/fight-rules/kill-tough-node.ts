/* @layer shared-game @kind logic */
import { ITEM } from '../../item-ids';
import { all, any, has, helper } from '../rule-node-build';
import { FOE_USUAL } from './fight-rules.constants';
import { limitedNode } from './limited-node';
import type { RuleNode } from '../rule-node.type';

const killToughNode = (enemies: number): RuleNode => any(
  helper('hasMeleeWeapon'),
  all(any(has(ITEM.caneOfSomaria), has(ITEM.fireRod), has(ITEM.caneOfByrna)), limitedNode.magic('foes', enemies * FOE_USUAL.magic)),
  limitedNode.arrows('foes', enemies * FOE_USUAL.arrows),
  limitedNode.bombs('foes', enemies * FOE_USUAL.bombs),
);

export { killToughNode };
