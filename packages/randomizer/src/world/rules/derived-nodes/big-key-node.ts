/* @layer shared-game @kind logic */
import { BIG_SKELETON_KEY } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { any, countGroup, has, seedRef } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import type { RuleNode } from '../rule-node.type';

const bigKeyNode = (key: ItemId): RuleNode => any(countGroup([key], seedRef(seedKey.keysNeeded(key, 1))), has(BIG_SKELETON_KEY));

export { bigKeyNode };
