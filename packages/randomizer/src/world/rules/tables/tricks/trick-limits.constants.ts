/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { allOf, anyOf, canReach, exitRule, hasBigKey, hasItem } from '../../combinators';
import type { TrickLimit } from './trick-way.type';

const BY_THE_STAIRS = allOf(canReach('region-177'), exitRule('Tower of Hera Big Key Door'));

const BIG_CHEST_FROM_THE_MIRE = allOf(
  canReach('region-205'), hasItem(ITEM.pegasusBoots), hasBigKey(ITEM.bigKeyMiseryMire),
);

const TRICK_LIMITS: readonly TrickLimit[] = [
  {
    trick: 'hera-clips', target: 'check-139', mode: 'set',
    rule: anyOf(allOf(BY_THE_STAIRS, hasBigKey(ITEM.bigKeyTowerOfHera)), BIG_CHEST_FROM_THE_MIRE),
  },
  { trick: 'hera-clips', target: 'check-140', mode: 'add', rule: BY_THE_STAIRS },
  { trick: 'hera-clips', target: 'check-141', mode: 'add', rule: BY_THE_STAIRS },
];

export { TRICK_LIMITS };
