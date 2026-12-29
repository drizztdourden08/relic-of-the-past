/* @layer shared-game @kind logic */
import { SKELETON_KEY } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { KEY_RING_BY_SMALL_KEY } from '../../small-keys';
import { any, countGroup, has, helper, seedRef } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import type { RuleNode } from '../rule-node.type';

const smallKeysNode = (key: ItemId, count: number): RuleNode => {
  const ring = KEY_RING_BY_SMALL_KEY.get(key);
  return any(
    countGroup([key], seedRef(seedKey.keysNeeded(key, count))),
    ...(ring === undefined ? [] : [has(ring)]),
    has(SKELETON_KEY),
    helper('canBuyKeys'),
  );
};

export { smallKeysNode };
