/* @layer shared-game @kind constants */
import { BOTTLE_ITEMS } from '../../../item-groups';
import { ITEM } from '../../../item-ids';
import { all, countGroup, has, option, region, seedIs } from '../../rule-node-build';
import { seedKey } from '../../seeded-price';
import type { RuleNode } from '../../rule-node.type';

const PEARLLESS_LINK: RuleNode = all(
  option('tricks.surf-state', true), region('region-034'), has(ITEM.magicMirror), has(ITEM.flippers),
  has(ITEM.bugCatchingNet), countGroup(BOTTLE_ITEMS, 1),
  seedIs(seedKey.bunny('can-die'), true), seedIs(seedKey.bunny('lands-by-bird'), false),
);

export { PEARLLESS_LINK };
